# Security Remediation Report — Trace Network & Engineering Pvt Ltd

**Reference Assessment:** `VAPT-TN-2026-1204` (Version 1.0, Assessment Date: `2026-12-04`)  
**Target:** `https://tracenetwork.in/` & Express API (`https://trace-backened-code.onrender.com/api`)  
**Remediation Date:** `2026-12-07`  
**Verification Suite:** `tests/security.test.js` (`12/12` passing), Vite production build (`dist/`), ESLint on refactored core modules

---

## 1. Executive Summary & Remediation Status Matrix

All code-level and static Apache configuration vulnerabilities identified in **VAPT-TN-2026-1204** (`F1`–`F5` and observations `O-1`–`O-6`) have been analyzed against this repository and remediated. Cloud-console, DNS/TLS-termination, and live Render/database cleanup tasks that sit outside source control are explicitly documented in **Section 5**.

| ID | Finding / Observation (from `VAPT-TN-2026-1204`) | Reported Severity / CVSS | Codebase Status | Remaining External / Infra Action |
|---|---|---|---|---|
| **F1** | Unauthenticated create/removal on orphaned backend (`trace-backed-1.onrender.com`) | High (`8.6`) | **Fixed in code** (fail-closed host guard, default-deny write routes, CI route gate, CORS allow-list) | Decommission `trace-backed-1.onrender.com` on Render & audit/destroy its DB |
| **F2** | Stored XSS via `dangerouslySetInnerHTML` + `localStorage['adminToken']` | Critical → High (`9.3` → `8.7`) | **Fixed in code** (server + client DOMPurify, element-emitting `SafeRichText`, `SameSite=Strict`/HttpOnly cookies, no `localStorage` token) | Optional: serve `/admin/*` on separate origin (`admin.tracenetwork.in`) |
| **F3** | Missing transport security & security headers (cleartext HTTP, no HSTS/CSP) | Medium (`4.8`, Critical `9.6` chained) | **Fixed in `.htaccess` & `index.html`** (HTTP→HTTPS `301`, HSTS, strict CSP without `unsafe-inline` scripts, 9 headers) | Enable **TLS 1.3** in GoDaddy/CDN TLS settings & deploy `dist/.htaccess` |
| **F4** | Raw PostgreSQL error disclosure on `/api/news/:id` | Medium (`5.3`) | **Fixed in code** (`parsePositiveBigIntId`, generic `500` responses, global Express error handler) | Deploy updated backend to Render |
| **F5** | Missing server-side input validation on public contact endpoints (`/api/contact/submit` et al.) | Medium (`6.5`) | **Fixed in code** (shared `validatePublicForm`, rate limiter `5/15m`, optional Turnstile CAPTCHA, truthful responses) | Set `TURNSTILE_SECRET_KEY` / `VITE_TURNSTILE_SITE_KEY` if CAPTCHA is desired |
| **O-1** | Edge WAF not a substitute for app controls (bypassable by encoding variation) | Observation | **Implemented in code** (application-layer WAF in `middleware/waf.js` with multi-pass decoding + SQL comment stripping, paired with parameterized queries & validation) | Maintain parameterized Supabase/PostgreSQL usage |
| **O-2** | CORS unlisted origin returns `500` instead of `403` | Observation | **Fixed in code** (`server.js` returns `403` with no CORS headers) | Deploy updated backend |
| **O-3** | Leftover `PENTEST` test records (`blog 34`, `news 5`, `event 13`) | Observation | **N/A (live DB state)** | Delete test rows from production Supabase DB |
| **O-4** | Source maps, directory listing, key exposure | Observation | **Hardened** (`Options -Indexes`, `X-Content-Type-Options: nosniff`, verified zero `.map` or keys in `dist/`) | None |
| **O-5** | Orphan DB drift vs current DB | Observation | **N/A (cloud state)** | Reconcile customer leads & retire orphan DB |
| **O-6** | API host embedded as literal requiring rebuild | Observation | **Fixed in code** (runtime `/config.json` loader + `VITE_API_URL` fallback) | Update `dist/config.json` on host if API host ever changes |

---

## 2. Detailed Finding-by-Finding Remediation & Proof

### **F1 — Unauthenticated Write Protection, Fail-Closed Host Guard & CORS**

#### **What Was Reported**
- The predecessor backend (`trace-backed-1.onrender.com`) remained publicly reachable without authentication on `POST`/`DELETE` `/api/blogs`, `/api/news`, and `/api/events`, and reflected any `Origin` with `access-control-allow-credentials: true`.
- Cached frontend bundles could silently post customer data to the retired service if not blocked (`F1.6` item 4).
- Observation `O-2` noted the current backend returned `500` instead of `403` on unlisted origins.
- Observation `O-6` noted API URLs were embedded as build-time literals.

#### **What Was Implemented**
1. **Centralized Runtime API Config & Fail-Closed Guard** (`src/config/api.js`, `public/config.json`, `src/main.jsx`):
   - `RETIRED_API_HOSTS` explicitly lists `['trace-backed-1.onrender.com']` (`src/config/api.js:4-6`).
   - `assertSafeApiHost()` (`src/config/api.js:14-29`) parses the configured API hostname and throws a fatal error if it matches any retired host.
   - `loadRuntimeApiConfig()` (`src/config/api.js:48-68`) fetches `/config.json` with `{ cache: 'no-store' }` at startup (supporting runtime host changes per `O-6`) and validates the active host before mounting React (`src/main.jsx:8-43`). If a retired host is configured, startup halts and displays a visible configuration error screen rather than sending traffic to an unprotected host.
   - Consolidated scattered `_apiUrl` declarations across `src/services/api.js`, `src/pages/ViewBlog.jsx`, `src/pages/ViewEvent.jsx`, `src/pages/Blogs.jsx`, `src/pages/Events.jsx`, `src/pages/News.jsx`, `src/pages/admin/EditBlog.jsx`, `src/pages/admin/EditEvent.jsx`, and `src/pages/admin/useAdminItems.js` to use `getApiBaseUrl()` / `getApiOrigin()`.
2. **Default-Deny Authentication & CI Route Gate** (`routes/blogs.js`, `routes/events.js`, `routes/news.js`, `routes/contact.js`, `tests/security.test.js`):
   - Confirmed `requireAdmin` middleware is enforced on every `POST`, `PUT`, and `DELETE` route across `blogs`, `events`, and `news`, plus admin diagnostic endpoints (`/api/contact/test-network`, `/api/contact/verify-smtp`, and `server/routes/contact.js` `/api/contact/check-config`).
   - Added an automated CI gate in `tests/security.test.js` that inspects Express router stacks for `blogs`, `events`, and `news` and fails if any non-`GET` route omits `requireAdmin`.
3. **CORS Allow-List & Clean `403` Rejection** (`server.js:23-83`, `server/server.js:23-83`):
   - Restricted origins to `https://tracenetwork.in`, `https://www.tracenetwork.in`, `https://tracedevurl.netlify.app` (plus subdomains and `process.env.CORS_ORIGINS`), and ensured disallowed origins pass a `status: 403` error caught by the error middleware returning `403 { message: 'Origin not allowed by CORS policy.' }` with no `Access-Control-Allow-Origin` header.

#### **Proof**
- **Test Assertions (`tests/security.test.js`)**:
  - `F1: All content write routes require admin authentication (default-deny)` — **PASS** (verified `401` with no header and `401` with bogus Bearer token across all 9 write endpoints: `POST`/`PUT`/`DELETE` for `/api/blogs`, `/api/events`, `/api/news`).
  - `F1 CI gate: every write route in blogs, events, and news mounts requireAdmin` — **PASS**.
  - `F1 / O-2: CORS rejects unknown origins with 403 and no CORS headers` — **PASS** (`OPTIONS` and `GET` with `Origin: https://evil.example` returned `403` with `access-control-allow-origin: null`; `Origin: https://tracenetwork.in` returned `200` with `access-control-allow-origin: https://tracenetwork.in`).
  - `F1: Frontend API config fails closed on retired hosts and supports runtime config` — **PASS**.

---

### **F2 — Stored Cross-Site Scripting (XSS) & Admin Session Hardening**

#### **What Was Reported**
- `ViewBlog` and `ViewEvent` passed `blog.content` and `event.description` through a color-contrast DOM pass (`div.innerHTML = e`) and rendered raw HTML via `dangerouslySetInnerHTML`, allowing arbitrary script execution (e.g., `<img src="x" onerror="...">`) in the `https://tracenetwork.in` origin.
- `localStorage['adminToken']` stored the admin bearer token in the same origin as public pages.
- Additionally, code review identified `stripHtml()` helpers using `tmp.innerHTML = html` in `Blogs.jsx`, `Events.jsx`, `ViewBlog.jsx`, `ViewEvent.jsx`, and `src/pages/admin/useAdminItems.js`, plus an additional `dangerouslySetInnerHTML` in `IndustriesDetails.jsx`.

#### **What Was Implemented**
1. **Server-Side Sanitization on Write** (`utils/validation.js:28-49`, `routes/blogs.js`, `routes/events.js`, `routes/news.js`, and `server/` mirror):
   - Installed `isomorphic-dompurify` in both root `package.json` and `server/package.json`.
   - Added `sanitizeHtml()` with strict allow-lists (`ALLOWED_HTML_TAGS`, `ALLOWED_HTML_ATTRS`, `ALLOWED_URI_REGEXP: /^(?:https?:|mailto:|\/|#)/i`, `ALLOW_DATA_ATTR: false`, `FORBID_TAGS: ['script', 'style', 'iframe', 'object', 'embed', 'svg', 'math', 'form', 'input', 'textarea', 'select', 'button']`) and applied it before DB `insert`/`update` on `blogs.content` (`routes/blogs.js:128,200`) and `events.description` (`routes/events.js:110,182`).
   - Added `sanitizeSafeUrl()` (`utils/validation.js:36-46`) to block `javascript:` / `data:` URIs on `image1_url`, `hero_image_link`, `image_path`, `location_url`, and news `link`/`image_url`.
2. **Client-Side DOMPurify + Element-Emitting React Renderer (`SafeRichText`)** (`src/utils/sanitizeHtml.js`, `src/components/SafeRichText.jsx`):
   - Installed `dompurify` in `package.json`.
   - `SafeRichText` (`src/components/SafeRichText.jsx:162-171`) sanitizes untrusted HTML via `DOMPurify.sanitize(html, { ...DOMPURIFY_CONFIG, RETURN_DOM_FRAGMENT: true })`, extracts only safe inline style properties (preserving the dark-theme brightness adjustment), validates `href`/`src` with `safeHref()`, enforces `rel="noopener noreferrer"` on `target="_blank"`, and emits React elements via `React.createElement(...)`.
   - Removed **every** `dangerouslySetInnerHTML` call from `src/` (`ViewBlog.jsx:233`, `ViewEvent.jsx:236`, `IndustriesDetails.jsx:35`).
   - Replaced `tmp.innerHTML = html` in `stripHtml()` across `Blogs.jsx`, `Events.jsx`, `ViewBlog.jsx`, `ViewEvent.jsx`, and `src/pages/admin/useAdminItems.js` with `DOMParser`-based `stripHtml()` (`src/utils/sanitizeHtml.js:62-71`) so image `onerror` handlers cannot fire during plain-text extraction.
   - Sanitized `initialValue` and link URLs inside the admin WYSIWYG editors (`CreateBlog.jsx`, `EditBlog.jsx`, `CreateEvent.jsx`, `EditEvent.jsx`).
3. **Session Cookie Hardening** (`utils/adminSecurity.js:304-315`, `src/services/api.js:11-36`):
   - Verified `localStorage.removeItem('adminToken')` cleanup is active on load and `adminToken` is never written to `localStorage` or `sessionStorage`.
   - Updated `getCookieOptions()` in `utils/adminSecurity.js:307` and `server/utils/adminSecurity.js:307` to set `sameSite: 'strict'` on same-origin cookies (`httpOnly: true`, `secure: isProd || isRequestHttps(req)`), while preserving `sameSite: 'none'; secure` + `X-Requested-With: XMLHttpRequest` CSRF verification (`middleware/requireAdmin.js:35-40`) for cross-origin API calls.

#### **Proof**
- **Test Assertion (`tests/security.test.js`)**:
  - `F2: HTML sanitization strips XSS payloads and frontend has zero dangerouslySetInnerHTML` — **PASS**:
    - Confirmed `sanitizeHtml('<p>hello</p><img src="x" onerror="alert(1)"><script>alert(2)</script><a href="javascript:alert(3)">click</a>')` strips `onerror`, `<script`, and `javascript:` while preserving `<p>hello</p>`.
    - Recursively scanned every `.js` and `.jsx` file under `src/` and asserted `0` occurrences of `dangerouslySetInnerHTML` and `0` occurrences of `localStorage.setItem/getItem('adminToken')`.
- **Bundle Check**:
  - Built `dist/assets/*.js` and confirmed `dangerouslySetInnerHTML` appears only inside React's own vendor bundle (`react-vendor`), with zero occurrences in any application chunk.

---

### **F3 / O-4 — Transport Security, CSP & Apache Security Headers**

#### **What Was Reported**
- `http://tracenetwork.in/` and `http://www.tracenetwork.in/` served the full SPA in cleartext (`200 OK`, no `301`/`308` redirect to HTTPS).
- `https://tracenetwork.in/` lacked `Strict-Transport-Security`, `Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy`, `X-XSS-Protection`, and `Referrer-Policy`.
- TLS 1.3 was refused by the edge listener.

#### **What Was Implemented**
1. **Apache HTTP→HTTPS Redirect & Security Headers** (`public/.htaccess:1-51`):
   - Disabled directory listing explicitly via `Options -Indexes` (`public/.htaccess:2`).
   - Added HTTP-to-HTTPS `301` redirect (`public/.htaccess:48-50`):
     ```apache
     RewriteCond %{HTTPS} !=on
     RewriteCond %{HTTP:X-Forwarded-Proto} !https [NC]
     RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [R=301,L]
     ```
   - Configured all 9 recommended security headers under `<IfModule mod_headers.c>` (`public/.htaccess:5-15`):
     - `Strict-Transport-Security "max-age=31536000; includeSubDomains; preload"`
     - `Content-Security-Policy "default-src 'self'; script-src 'self' https://www.googletagmanager.com https://salesiq.zohopublic.in https://salesiq.zohopublic.com https://static.zohocdn.com https://challenges.cloudflare.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdnjs.cloudflare.com https://css.zohocdn.com https://static.zohocdn.com; font-src 'self' https://fonts.gstatic.com https://cdnjs.cloudflare.com https://static.zohocdn.com data:; img-src 'self' data: blob: https:; connect-src 'self' https://trace-backened-code.onrender.com https://*.supabase.co https://www.google-analytics.com https://analytics.google.com https://salesiq.zohopublic.in https://salesiq.zohopublic.com wss://salesiq.zohopublic.in wss://salesiq.zohopublic.com https://challenges.cloudflare.com; frame-src https://www.google.com https://challenges.cloudflare.com https://salesiq.zohopublic.in; object-src 'none'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests"`
     - `X-Content-Type-Options "nosniff"`
     - `X-Frame-Options "DENY"`
     - `Referrer-Policy "strict-origin-when-cross-origin"`
     - `Permissions-Policy "geolocation=(), microphone=(), camera=()"`
     - `Cross-Origin-Opener-Policy "same-origin-allow-popups"`
     - `Cross-Origin-Resource-Policy "same-site"`
     - `X-XSS-Protection "0"`
2. **Removal of Inline Scripts in `index.html`** (`index.html`, `public/assets/js/gtag-init.js`, `public/assets/js/zoho-init.js`):
   - Moved the inline Google Analytics (`gtag`) block and Zoho SalesIQ initialization block into external static JS files (`/assets/js/gtag-init.js` and `/assets/js/zoho-init.js`) and removed the inline `onload="this.media='all'"` attribute on Font Awesome so `script-src` enforces **no `'unsafe-inline'`** without breaking analytics or live chat.
3. **Express API Security Headers** (`server.js:9-21`, `server/server.js:9-21`):
   - Verified `app.disable('x-powered-by')` and response headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Content-Security-Policy`, `Strict-Transport-Security`).

#### **Proof**
- **Test Assertion (`tests/security.test.js`)**:
  - `F3: API headers, Apache .htaccess HTTPS/HSTS/CSP, and index.html no inline scripts` — **PASS**:
    - Verified Express API returns `x-powered-by: null` and all expected security headers.
    - Verified `public/.htaccess` contains `Options -Indexes`, `Strict-Transport-Security`, `Content-Security-Policy` with no `'unsafe-inline'` in `script-src`, `X-Content-Type-Options "nosniff"`, `X-Frame-Options "DENY"`, and the `R=301` HTTPS rewrite rule.
    - Verified `index.html` contains zero inline `onload=` handlers and zero inline executable `<script>` tags.
- **Build Artifacts**:
  - Verified `dist/.htaccess` and `dist/config.json` exist after `npm run build`, and `dist/` contains zero `.map` files and zero `service_role` / `JWT_SECRET` / `supabase.co` strings (`O-4`).

---

### **F4 — Raw PostgreSQL Error Disclosure & Global Error Hygiene**

#### **What Was Reported**
- `GET /api/news/:id` passed unvalidated strings (`1'`, `abc`, `1 UNION SELECT null`, `9223372036854775808`) directly to PostgreSQL `bigint` filtering and returned `500 {"error": "<raw postgres error>"}`.
- Multiple `catch` blocks across `blogs.js`, `events.js`, `news.js`, and `contact.js` returned `err.message` directly to clients, and `server.js` lacked a catch-all Express error handler.

#### **What Was Implemented**
1. **Strict `bigint` Path Parameter Validation** (`utils/validation.js:52-61`, `server/utils/validation.js:52-61`):
   - `parsePositiveBigIntId()` requires `/^\d+$/` and checks `1n <= BigInt(str) <= 9223372036854775807n` (PostgreSQL signed 64-bit `bigint` maximum).
   - Enforced `400 { message: 'Invalid id' }` before querying DB on `GET`/`PUT`/`DELETE /api/news/:id` (`routes/news.js:73-76, 132-135, 184-187`), `PUT`/`DELETE /api/blogs/:id` (`routes/blogs.js:176-179, 256-259`), and `PUT`/`DELETE /api/events/:id` (`routes/events.js:157-160, 237-240`).
   - Updated `GET /api/blogs/:id` (`routes/blogs.js:89-95`) and `GET /api/events/:id` (`routes/events.js:71-77`) so numeric strings exceeding `bigint` max fall back to `eq('slug', id)` and cleanly return `404`.
2. **Generic Error Responses & Global Error Handler**:
   - Replaced all `500` `{ error: err.message }` responses in `routes/blogs.js`, `routes/events.js`, `routes/news.js`, `routes/contact.js`, and `server/routes/*` with generic `{ message: 'Internal server error' }` (or generic contact failure messages), keeping full errors in `console.error` server logs only.
   - Added a catch-all Express error handler in `server.js:77-89` and `server/server.js:77-89` returning `403` for CORS errors, `400` for malformed JSON (`SyntaxError` / `entity.parse.failed`) and Multer upload errors, and `500 { message: 'Internal server error' }` for any other unhandled error.

#### **Proof**
- **Test Assertion (`tests/security.test.js`)**:
  - `F4: Path parameter validation and generic 500 error handling (no raw PostgreSQL leaks)` — **PASS**:
    - Tested `GET /api/news/abc`, `GET /api/news/1'`, `GET /api/news/9223372036854775808`, and `GET /api/news/0`: all returned `400 {"message":"Invalid id"}` with zero `bigint`/`syntax`/`postgres` text.
    - Tested `GET /api/news/1%20UNION%20SELECT%20null`: blocked at the application WAF (`403`) before reaching the DB/route, with zero `bigint`/`syntax`/`postgres` text.
    - Tested `GET /api/blogs/9223372036854775808` and `GET /api/events/9223372036854775808`: both returned `404`.
    - Simulated raw DB error `{ message: 'invalid input syntax for type bigint: "leak"', code: '22P02' }` on `GET /api/news/1` and `GET /api/blogs`: both returned `500 {"message":"Internal server error"}` with zero leaked error text.
    - Sent malformed JSON to `POST /api/contact/send`: returned `400 {"message":"Invalid JSON request body."}`.

---

### **F5 — Public Contact Endpoint Validation, Rate Limiting & Truthful Status**

#### **What Was Reported**
- `POST /api/contact/submit` accepted `{}` and malformed emails/phones with `200 {"success":true,"message":"Application sent successfully!"}`.
- Sibling endpoints (`/send`, `/service-request`, `/certificate-register`) only checked presence, lacking email format, phone format, field length limits, rate limiting, and CAPTCHA support.

#### **What Was Implemented**
1. **Shared Form Validation Layer** (`utils/validation.js:90-217`, `server/utils/validation.js:90-217`):
   - `validatePublicForm(kind, body)` normalizes validation for all four endpoints (`send`, `submit`, `service-request`, `certificate-register`):
     - Requires mandatory fields per endpoint and returns `400 { success: false, message, errors }`.
     - Validates email syntax (`EMAIL_REGEX`) and length (`<= 254`), strips CRLF sequences (`[\r\n]+`), validates phone syntax (`/^[0-9+()\-\s]{7,20}$/` with `7–15` digits), and enforces length limits (`name`/`fullName <= 100`, `subject`/`service`/`company <= 150`, `message`/`whyTrace <= 5000`).
     - On `/submit`, validates `name`, `email`, and `whyTrace` (and validates `phone` if provided) **before** `uploadResume(req.file)` or email dispatch runs.
2. **Rate Limiting & Optional Turnstile CAPTCHA** (`routes/contact.js:16-21`, `server/routes/contact.js:16-21`):
   - Mounted `publicFormLimiter` (`max: 5` requests per `15` minutes per IP) on all 4 public `POST` endpoints (`/send`, `/submit`, `/service-request`, `/certificate-register`), placed *before* `multer` on `/submit` so unauthenticated upload floods are blocked.
   - Integrated `verifyTurnstileToken()` on all 4 endpoints (automatically enforced when `TURNSTILE_SECRET_KEY` is configured).
   - Added truthful failure handling (`502` if both DB persistence and admin notification fail).
3. **Frontend Error Handling** (`src/pages/ContactUs.jsx:51-94`, `src/pages/Home.jsx:16-55`):
   - Updated both forms to await the `POST /api/contact/send` response and surface server validation/rate-limit errors inline instead of navigating unconditionally to `/thank-you`.

#### **Proof**
- **Test Assertion (`tests/security.test.js`)**:
  - `F5: Public contact endpoints enforce validation and rate limiting` — **PASS**:
    - `POST /api/contact/submit` with `{}`, invalid email, and `phone: "abc"` all returned `400`.
    - `POST /api/contact/send`, `/api/contact/service-request`, and `/api/contact/certificate-register` with `{}` all returned `400`.
    - 6th request from the same IP (`x-forwarded-for: 198.51.100.99`) returned `429` (`RateLimit-*` + `Retry-After` headers).

---

### **O-1 — Application-Layer WAF Middleware (Encoding-Aware Defence-in-Depth)**

#### **What Was Reported**
- Section `4.6` and Observation `O-1` noted that the Cloudflare WAF only blocked basic `OR 1=1`-style tautologies at the edge, is not an application-owned control, and is bypassable via encoding variations.

#### **What Was Implemented**
1. **Multi-Pass Normalization & Evasion Resistance** (`middleware/waf.js:9-31`, `server/middleware/waf.js:9-31`):
   - `normalizeForInspection()` performs up to 3 passes of `decodeURIComponent()` plus HTML hex/decimal entity decoding (`&#x...;`, `&#...;`), neutralizing double/triple URL-encoding and mixed hex evasion (e.g., `%55%4e%49%4f%4e`).
   - `collapseSqlEvasion()` strips inline SQL comments (`/* ... */`) and collapses whitespace before SQL rule evaluation so comment-split payloads (e.g., `1/**/UNION/**/SELECT/**/1`) cannot bypass pattern matching.
2. **Rule Set & Coverage** (`middleware/waf.js:33-147`):
   - `WAF-NULL-BYTE`: blocks raw `\0` and `%00`.
   - `WAF-PATH-TRAVERSAL`: blocks `../`, `..\`, `/etc/passwd`, `/proc/self`, `/.env`, `/.git`, `/wp-admin`, `/wp-login.php`.
   - `WAF-SQLI-TAUTOLOGY`: blocks `UNION [ALL] SELECT`, `OR 1=1`, `AND 1=1`, quoted boolean tautologies, stacked `DROP/TRUNCATE/ALTER/EXEC`, `PG_SLEEP`/`SLEEP`/`BENCHMARK`, `WAITFOR DELAY`, and `INTO OUTFILE/DUMPFILE`.
   - `WAF-CMD-INJECTION`: blocks `${jndi:...}` and shell command chaining (`; cat`, `&& curl`, etc.).
   - `WAF-XSS-ACTIVE`: blocks `<script>`, `javascript:`, `vbscript:`, `<iframe>`/`<object>`/`<embed>`, and `on*=` event handlers on query strings, paths, and non-rich-text bodies (while allowing authenticated admin `blogs.content` / `events.description` rich-text fields to pass through to `DOMPurify` without false positives).
   - `WAF-PROTO-POLLUTION`: blocks `__proto__`, `constructor`, and `prototype` keys in parsed objects.
3. **Express Integration** (`server.js:66`, `server/server.js:66`, `routes/blogs.js`, `routes/events.js`, `routes/news.js`, `routes/contact.js`):
   - Mounted `wafMiddleware` globally after `express.json()` and `express.urlencoded()`.
   - Mounted `wafInspectBody` post-`multer` on multipart routes (`/api/contact/submit`, `/api/blogs`, `/api/events`, `/api/news`).
   - Configurable via `WAF_MODE` (`block` by default returning `403 {"message":"Request blocked by application WAF policy."}`, or `log` for audit-only mode).

#### **Proof**
- **Test Assertion (`tests/security.test.js`)**:
  - `O-1: Application WAF blocks SQLi, encoding bypasses, traversal, prototype pollution, and XSS` — **PASS**:
    - Blocked with `403`: `/api/news/1%20OR%201%3D1`, `/api/news/1%20%55%4e%49%4f%4e%20%53%45%4c%45%43%54%20null` (hex-encoded), `/api/blogs/1%2F**%2FUNION%2F**%2FSELECT%2F**%2F1` (comment-split), `/api/blogs/..%2f..%2f.env`, `/api/events/1?q=%3Cscript%3Ealert(1)%3C%2Fscript%3E`, `/api/news/1%00`, `POST /api/contact/send` with `<script>alert(1)</script>`, and `POST /api/contact/send` with `{"__proto__":{"polluted":true}}`.
    - Verified zero false positives on legitimate cybersecurity contact text (`"We need VAPT, SQL injection testing, and network security audit for our union office."`).

---

### **Additional Defense-in-Depth Hardening (Post-VAPT Proactive Controls)**

1. **JWT Algorithm Pinning (`HS256`) & Strict Auth Caching** (`middleware/requireAdmin.js:44`, `routes/auth.js:116-125,232-238,422,519,555,600,608` & `server/` mirror):
   - Pinned `algorithm: 'HS256'` on all `jwt.sign(...)` calls and `{ algorithms: ['HS256'] }` on all `jwt.verify(...)` calls to eliminate algorithm-confusion / asymmetric key-confusion risk.
   - Added router-level `Cache-Control: no-store, no-cache, must-revalidate, private`, `Pragma: no-cache`, and `Expires: 0` on all `/api/auth/*` endpoints so tokens, MFA challenges, recovery codes, and audit logs are never cached.
2. **Binary Magic-Byte Validation & Safe Extension Mapping on Uploads** (`utils/validation.js:223-282`, `routes/blogs.js`, `routes/events.js`, `routes/news.js`, `routes/contact.js` & `server/` mirror):
   - Added `validateUploadedFileMagicBytes(file, kind)` inspecting actual binary signatures (`PNG`, `JPEG`, `GIF`, `WEBP`, `AVIF` for admin images; `%PDF-`, `DOC` OLE2, `DOCX` ZIP header for career resumes) rather than trusting client-supplied `Content-Type` or filename extensions.
   - Storage filenames now use the canonical extension derived from verified magic bytes instead of `file.originalname.split('.').pop()`, and spoofed files are rejected with `400`.
3. **Additional API Hardening Headers & JSON `404` Fallback** (`server.js:17-21,83-85`, `server/server.js`):
   - Added `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Resource-Policy: same-site`, `X-Permitted-Cross-Domain-Policies: none`, and `X-DNS-Prefetch-Control: off` to API responses.
   - Added a JSON `404` handler (`{ message: 'Endpoint not found.' }`) so unknown endpoints never emit Express's default HTML error page.
4. **Client Link & Certification Auth Hardening** (`index.html:144-154`, `src/utils/userAuth.js`):
   - Added `rel="noopener noreferrer"` to external `target="_blank"` social links in `index.html` to prevent reverse tabnabbing.
   - Removed legacy plaintext `passwordPlain` fallback from `loginUser()`, enforced minimum 8-character password on certification registration, and raised client-side `bcryptjs` cost factor from `8` to `10`.

#### **Proof**
- **Test Assertion (`tests/security.test.js`)**:
  - `Additional Hardening: JWT HS256 pinning, magic-byte validation, auth no-store, and JSON 404` — **PASS**:
    - `GET /api/definitely-nonexistent-route` returned `404 {"message":"Endpoint not found."}` with `X-Permitted-Cross-Domain-Policies: none` and `X-DNS-Prefetch-Control: off`.
    - `GET /api/auth/config` returned `Cache-Control` containing `no-store`.
    - `Bearer <alg=none JWT>` to `/api/auth/me` returned `401`.
    - `validateUploadedFileMagicBytes()` rejected `<script>alert(1)</script>` disguised as `image/png` (`evil.png`) and `MZ...` disguised as `application/pdf` (`cv.pdf`), while accepting genuine PNG (`89 50 4E 47...`) and PDF (`%PDF-1.7...`) headers.

5. **Dynamic Admin Onboarding, Email OTP Login, Self-Service Password Setup & Lockout Hardening** (`routes/auth.js`, `utils/mailer.js`, `src/pages/admin/AdminLogin.jsx`, `src/pages/admin/ChangePassword.jsx`, `src/pages/admin/AdminSecurity.jsx`, `src/services/api.js`, `seed-admins.js`, `add-trace-team-users.sql`, `supabase-admin-security.sql` & `server/` mirror):
   - **Zero Hardcoded Credentials or Emails**: All admin usernames, email addresses, alert recipient lists, and passwords/hashes are stored exclusively in Supabase (`admin_users`) and environment variables (`SEED_ADMIN_*`, `ADMIN_ALERT_EMAIL`, `DEFAULT_TEAM_PASSWORD`, `EMAIL_USER`). Zero default passwords, bcrypt hashes, admin usernames, or personal/team admin email addresses appear anywhere in source code, seed scripts, SQL migrations, frontend bundles, or test fixtures. Supports case-insensitive login by **username or email** (`fetchAdminByIdentifier`).
   - **Mandatory Per-User Email OTP on Login**: Admin accounts with a registered email in `admin_users` receive a 6-digit login OTP (`5m` TTL) on `POST /api/auth/login` + `POST /api/auth/verify-mfa` strictly to that user's own database email address (preserving `totp` if a user activates an authenticator app).
   - **Self-Service Password Setup & OTP-Gated Password Changes**:
     - Added **Forgot Password / Set Your Own Password** on `/admin` (`POST /api/auth/forgot-password` + `POST /api/auth/reset-password`) with anti-enumeration responses, 6-digit hashed Email OTP (`10m` TTL) sent strictly to the user's own registered email, strong-password validation (`12+` chars, mixed case, digit, special char, no username), and session revocation (`token_version` increment).
     - Upgraded `/admin/change-password` (`POST /api/auth/change-password/send-otp` + `POST /api/auth/change-password`) so authenticated password changes require verifying current password, strong new password, and a 6-digit Email OTP (`5m` TTL) sent to the logged-in user's own email.
   - **Dynamic Security Console & Alert Fan-Out (`/admin/security`)**:
     - Added `GET /api/auth/team-admins`, `POST /api/auth/team-admins/provision-defaults` (**Sync & Unlock Accounts** for active DB admins), `POST /api/auth/team-admins/reset-default` (**Unlock & Send Reset OTP** using a cryptographically random internal secret or `DEFAULT_TEAM_PASSWORD` env + `must_change_password = TRUE` + Email OTP), `PATCH /api/auth/team-admins/email`, and `PATCH /api/auth/team-admins/role` (`requireAdmin`), displaying the **Team Admin Accounts** table (Username, inline **Edit Email**, Role selector, Account Status, Security Alert status, Password Policy, 2FA mode, Last Login, and per-user **Unlock & Send Reset OTP**), plus self-service **Account & Security Alert Email** updates (`PUT /api/auth/security-email`) with duplicate-email checks so login OTPs, password OTPs, and alerts automatically reflect updated database addresses.
     - Updated `sendSecurityAlertEmail()` + `buildAlertRecipients()` + `buildTeamAlertEmailList()` + `collectAllLockoutRecipients()` + `sendViaGmailWebhook()` in `utils/mailer.js` & `routes/auth.js` so lockout alerts (and throttled repeated login attempts on locked accounts), password changes/resets, 2FA changes, and new IP logins dynamically notify all active administrators with registered database emails plus any configured `ADMIN_ALERT_EMAIL` env recipients, listed live under **Team Security Alert Recipients** in the **Security Alert Email** card.
   - **3-Attempt / > 3-Hour Brute-Force Account Lockout Policy**:
     - Configured `MAX_FAILED_ATTEMPTS = 3`, `LOCKOUT_BASE_MS = 3h 15m` (`11,700s`), and `LOCKOUT_EXTENDED_MS = 6h` (`nextAttempts >= 6`) in `routes/auth.js` / `server/routes/auth.js` (`handleFailedAttempt`, `/login`, `/verify-mfa`, `/reset-password`).
     - Added `formatLockoutDuration()` on the backend and hour-aware `formatLockTime()` (`Xh Ym Zs`) in `AdminLogin.jsx`; after **3 consecutive wrong password/OTP attempts**, login and self-service reset remain blocked (`423 Locked` + `Retry-After` + dynamic security alert email) for **3 hours 15 minutes** (until unlocked by an admin or expiry).
   - **Proof (`tests/security.test.js`)**: Verified `Dynamic Admin Accounts: no hardcoded credentials, Email OTP login, self-service reset, lockout alerts, and email management` (including source-hygiene assertions across backend/frontend/SQL/seed files) and `Defense-in-Depth II: Fetch-Metadata CSRF block, WAF external IP auto-ban, security.txt, and SQL RLS` — **PASS**.

6. **Defense-in-Depth II — Enterprise Access, Persistence, CSRF & Compliance Hardening**:
   - **Mandatory First-Login Password Rotation (`must_change_password`)** (`middleware/requireAdmin.js`, `routes/auth.js`, `src/components/ProtectedRoute.jsx`, `src/pages/admin/AdminApp.jsx`, `src/pages/admin/ChangePassword.jsx`, `add-trace-team-users.sql`, `seed-admins.js` & `server/` mirror):
     - Newly provisioned or default-reset accounts are flagged `must_change_password = TRUE`.
     - Backend `requireAdmin` enforces an allowlist (`/api/auth/me`, `/logout`, `/logout-all`, `/refresh`, `/change-password/send-otp`, `/change-password`) and returns `403 { mustChangePassword: true }` on all other admin/content endpoints until the user sets their personal strong password via Email OTP (`must_change_password` clears to `FALSE` and a fresh JWT is issued).
     - Frontend `ProtectedRoute` automatically redirects pending-change users straight to `/admin/change-password`.
   - **Role-Based Access Control (RBAC)** (`supabase-admin-security.sql`, `middleware/requireAdmin.js` `requireRole`, `routes/auth.js`, `src/pages/admin/AdminSecurity.jsx`):
     - Added `role` (`super_admin` | `admin` | `editor`) to `admin_users` and signed JWTs with progressive fallback for unmigrated schemas.
     - Restricted team provisioning, password reset-default, and role changes (`PATCH /api/auth/team-admins/role`) to `super_admin`, and audit-log/WAF telemetry access to `super_admin` / `admin` (`editor` receives `403` on management endpoints).
   - **Password Reuse Prevention, HIBP Check & Attempt-Limited OTPs** (`utils/adminSecurity.js`, `routes/auth.js`):
     - Stores up to 5 previous bcrypt password hashes in `password_history` and rejects reusing current or recent passwords on `/change-password` and `/reset-password`.
     - Added `isPasswordPwned()` using Have I Been Pwned k-anonymity SHA-1 prefix lookup (`1.5s` fail-open timeout when offline).
     - Added target-scoped `otpEmailLimiter` (`6` requests per `15m` per target account/IP) and locked/invalidated active Email OTPs after 3 failed attempts across `/change-password` and `/reset-password`.
   - **WAF Telemetry Persistence, Auto-Ban & Audit CSV Export** (`middleware/waf.js`, `routes/auth.js`, `src/pages/admin/AdminSecurity.jsx`):
     - Persists `waf_blocked` events asynchronously to `admin_audit_logs` and maintains a `200`-event telemetry feed (`GET /api/auth/waf-events`) displayed in `/admin/security`.
     - Automatically bans external attacker IPs for `30` minutes after `5` blocked attacks within `10` minutes (`isWafIpBanned`).
     - Added **Export CSV** download for security audit logs on `/admin/security`.
   - **Shared Persistent Rate Limiting & Supabase RLS Across Tables** (`middleware/rateLimiter.js`, `supabase-admin-security.sql`):
     - Added optional Supabase-backed `security_rate_limits` persistence (`persist: true` on `loginLimiter`, `mfaLimiter`, `sensitiveAuthLimiter`, `otpEmailLimiter`) so auth rate limits survive server restarts while failing safe in-memory if offline/unmigrated.
     - Enabled Row-Level Security (`ENABLE ROW LEVEL SECURITY`) across `admin_users`, `admin_audit_logs`, `security_rate_limits`, `contact_messages`, `careers`, `career_applications`, `blogs`, `events`, and `news` (with read-only public SELECT policy on published content tables and zero public write policies).
   - **Fetch-Metadata/Origin CSRF Guard, Safe `/uploads` Headers, `security.txt` & CI Security Gate** (`middleware/csrfOrigin.js`, `server.js`, `public/.well-known/security.txt`, `.github/workflows/security.yml`):
     - Blocks browser `Sec-Fetch-Site: cross-site` and untrusted `Origin` headers on state-changing requests (`POST`/`PUT`/`PATCH`/`DELETE`).
     - Hardened `/uploads` static responses with `X-Content-Type-Options: nosniff`, `Content-Security-Policy: default-src 'none'; sandbox`, and `Content-Disposition: attachment` for `.pdf`/`.doc`/`.docx`.
     - Published RFC 9116 [`public/.well-known/security.txt`](file:///E:/2026-projects/TRACE_WEBSITE_ORIGNAL-main-final-25-06-2025/public/.well-known/security.txt) and GitHub Actions CI gate [`.github/workflows/security.yml`](file:///E:/2026-projects/TRACE_WEBSITE_ORIGNAL-main-final-25-06-2025/.github/workflows/security.yml) (`npm test`, `npm audit --omit=dev --audit-level=high`, `npm run build`).

---

## 3. Verification Command Results

| Check | Command | Outcome | Notes |
|---|---|---|---|
| **Automated Security Suite** | `npm test` (`node --test tests/security.test.js`) | **12 / 12 passed** (`0` failed, `0` skipped) | Ran after final edits using in-process Express dispatch and stubbed `db.js`/`mailer.js` |
| **Production Frontend Build** | `npm run build` (`vite build`) | **Passed** | Generated `dist/` with `.htaccess`, `config.json`, and `.well-known/security.txt`; zero `.map` files |
| **ESLint (Edited Security & Auth UI Modules)** | `npx eslint src/components/ProtectedRoute.jsx src/pages/admin/AdminApp.jsx src/pages/admin/ChangePassword.jsx src/pages/admin/AdminLogin.jsx src/pages/admin/AdminSecurity.jsx src/services/api.js` | **Passed** (`0` errors) | Full-repo `npm run lint` reports pre-existing errors in legacy `build/`, `USE_CASE_TEMPLATE.jsx`, etc. |

---

## 4. Modified & Created Files Inventory

- **Frontend Security & Runtime Config**:
  - `src/config/api.js` (runtime `/config.json` + `RETIRED_API_HOSTS` fail-closed guard)
  - `src/main.jsx` (pre-boot config validation & fail-closed UI)
  - `src/services/api.js` (dynamic `getApiBaseUrl()` per request)
  - `src/utils/sanitizeHtml.js` (DOMPurify wrapper, `safeHref`, `DOMParser`-based `stripHtml`)
  - `src/components/SafeRichText.jsx` (element-emitting rich-text React renderer)
  - `src/pages/ViewBlog.jsx`, `src/pages/ViewEvent.jsx`, `src/pages/IndustriesDetails.jsx` (removed `dangerouslySetInnerHTML`)
  - `src/pages/Blogs.jsx`, `src/pages/Events.jsx`, `src/pages/News.jsx`, `src/pages/admin/useAdminItems.js` (safe `stripHtml` & centralized API origin)
  - `src/pages/admin/CreateBlog.jsx`, `src/pages/admin/EditBlog.jsx`, `src/pages/admin/CreateEvent.jsx`, `src/pages/admin/EditEvent.jsx` (sanitized WYSIWYG initial HTML & URLs)
  - `src/pages/ContactUs.jsx`, `src/pages/Home.jsx` (truthful async error handling on contact form submit)
  - `src/components/ProtectedRoute.jsx`, `src/pages/admin/AdminApp.jsx` (enforces first-login password rotation redirect to `/admin/change-password`)
  - `src/pages/admin/AdminLogin.jsx`, `src/pages/admin/ChangePassword.jsx`, `src/pages/admin/AdminSecurity.jsx`, `src/pages/admin/AdminSecurity.css` (Forgot/Set Password, Email OTP password-change verification, hour-aware lockout timer, dynamic Team Admin Accounts table with RBAC role selector, inline email editor & Unlock & Send Reset OTP, WAF telemetry viewer, Audit CSV export, and dynamic Team Security Alert Recipients)
  - `src/utils/userAuth.js` (removed plaintext password fallback, minimum password length, bcrypt cost `10`)
- **Static Host, CSP & CI Gate**:
  - `public/.htaccess` (`Options -Indexes`, HTTP→HTTPS `301`, HSTS, strict CSP, security headers)
  - `public/config.json` (runtime API host override file)
  - `public/.well-known/security.txt` (RFC 9116 vulnerability disclosure contact)
  - `public/assets/js/gtag-init.js`, `public/assets/js/zoho-init.js`, `index.html` (externalized inline JS for CSP & `rel="noopener noreferrer"` on external links)
  - `.github/workflows/security.yml` (automated `npm test`, `npm audit --omit=dev --audit-level=high`, `npm run build` CI gate)
- **Backend (`routes/`, `middleware/` & `server/` synchronized)**:
  - `middleware/waf.js` & `server/middleware/waf.js` (application-layer WAF with encoding normalization, `wafInspectBody`, DB audit logging, telemetry feed, and external IP auto-ban)
  - `middleware/csrfOrigin.js` & `server/middleware/csrfOrigin.js` (`Sec-Fetch-Site` + `Origin` state-changing CSRF guard)
  - `middleware/rateLimiter.js` & `server/middleware/rateLimiter.js` (fixed-window rate limiting with optional Supabase `security_rate_limits` persistence)
  - `middleware/requireAdmin.js` & `server/middleware/requireAdmin.js` (HS256 algorithm pinning, `must_change_password` API gate, and `requireRole` RBAC middleware)
  - `utils/validation.js` & `server/utils/validation.js` (`sanitizeHtml`, `sanitizeSafeUrl`, `parsePositiveBigIntId`, `validatePublicForm`, `validateUploadedFileMagicBytes`)
  - `utils/adminSecurity.js` & `server/utils/adminSecurity.js` (`SameSite=Strict` cookies, `isPasswordReused`, `buildUpdatedPasswordHistory`, `isPasswordPwned`)
  - `routes/auth.js` & `server/routes/auth.js` (HS256 pinning, `Cache-Control: no-store`, email/username login, mandatory team Email OTP login, `/forgot-password`, `/reset-password`, `/change-password/send-otp`, OTP-gated `/change-password`, `PUT /security-email`, `/team-admins`, `/team-admins/provision-defaults`, `/team-admins/reset-default`, `PATCH /team-admins/email`, `PATCH /team-admins/role`, `GET /waf-events`, `otpEmailLimiter`, 3-attempt / 3h 15m -> 6h lockout policy)
  - `utils/mailer.js` & `server/utils/mailer.js` (purpose-specific OTP emails, dynamic `buildAlertRecipients` fan-out via DB + optional `ADMIN_ALERT_EMAIL`, comma-joined webhook array support)
  - `add-trace-team-users.sql`, `seed-admins.js`, `supabase-admin-security.sql` & `server/` mirror (env-driven CLI seeding with zero hardcoded credentials, RBAC roles, password history, first-login flags, `security_rate_limits`, and cross-table Supabase RLS)
  - `routes/blogs.js` & `server/routes/blogs.js`
  - `routes/events.js` & `server/routes/events.js`
  - `routes/news.js` & `server/routes/news.js`
  - `routes/contact.js` & `server/routes/contact.js`
  - `server.js` & `server/server.js` (global error handler, `createCsrfOriginGuard`, hardened `/uploads` download headers)
  - `package.json` & `server/package.json` (`dompurify`, `isomorphic-dompurify`, `npm test`)
- **Automated Security Verification**:
  - `tests/security.test.js`

---

## 5. Remaining Infrastructure & Operations Checklist (Outside Source Code)

The following actions from `VAPT-TN-2026-1204` §1.5, §6, and §7.1–§7.3 require access to your Render, GoDaddy/Cloudflare, and Supabase consoles:

1. **Retire Orphan Service (`F1`, `O-5`)**: In Render, suspend/delete `trace-backed-1.onrender.com`, audit its database for any customer leads submitted since `2026-12-04`, reconcile them, and detach/destroy the orphan database.
2. **Deploy Updated Builds**:
   - Upload the newly built `dist/` folder (including `dist/.htaccess` and `dist/config.json`) to GoDaddy Apache (`tracenetwork.in`).
   - Deploy the updated Express backend to `trace-backened-code.onrender.com` with `NODE_ENV=production` and strong `JWT_SECRET` / `JWT_REFRESH_SECRET` / `MFA_ENCRYPTION_KEY`.
3. **Enable TLS 1.3 (`F3`)**: Enable TLS 1.3 (retaining TLS 1.2) in GoDaddy/cPanel or CDN/edge TLS settings for `tracenetwork.in`.
4. **Separate Admin Origin (`F2`, optional P1)**: If desired, deploy the admin panel on a dedicated origin (e.g., `admin.tracenetwork.in`) and list it in `CORS_ORIGINS`.
5. **Clean Up Leftover Test Data (`O-3`)**: Delete the `2026-11-29` `PENTEST` records (`blog id=34`, `news id=5`, `event id=13`) from the live Supabase database.
6. **Optional Public Form CAPTCHA (`F5`)**: Configure `TURNSTILE_SECRET_KEY` on Render (and `VITE_TURNSTILE_SITE_KEY` for frontend builds) to enable Cloudflare Turnstile enforcement on public forms.
7. **Live Retest (`§7.3`)**: After deployment, run the live `curl` and TLS 1.3 checks from §7.3 against `https://tracenetwork.in/` and `https://trace-backened-code.onrender.com/api` to confirm production parity.
