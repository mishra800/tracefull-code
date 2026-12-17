const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { PassThrough } = require('node:stream');

const ROOT = path.resolve(__dirname, '..');

const crypto = require('crypto');
const bcrypt = require('bcryptjs');

function makeRuntimeSecret(label) {
    return `${label}_${crypto.randomBytes(6).toString('hex')}Ax!9`;
}

const TEST_INIT_SECRET = makeRuntimeSecret('FixtureInit');
const TEST_INIT_HASH = bcrypt.hashSync(TEST_INIT_SECRET, 8);
const TEST_PRIMARY_ALERT_EMAIL = 'lead.alert@example.test';
process.env.ADMIN_ALERT_EMAIL = TEST_PRIMARY_ALERT_EMAIL;

// Stub ../utils/mailer and ../db before requiring server.js so tests run offline
const mailerPath = require.resolve('../utils/mailer');
const capturedOtps = [];
const capturedAlerts = [];
require.cache[mailerPath] = {
    id: mailerPath,
    filename: mailerPath,
    loaded: true,
    exports: {
        sendAdminOtpEmail: async (opts) => {
            capturedOtps.push(opts);
            return { ok: true };
        },
        sendSecurityAlertEmail: async (opts) => {
            capturedAlerts.push(opts);
            return { ok: true };
        },
    },
};

const dbPath = require.resolve('../db');
let simulatedDbError = null;
const inMemoryAdmins = [
    { id: 101, username: 'admin_alpha', email: 'alpha@example.test', password: TEST_INIT_HASH, is_active: true, role: 'super_admin', must_change_password: false, password_history: [], token_version: 1, failed_attempts: 0, locked_until: null, mfa_enabled: false, mfa_type: 'none', last_login_at: null, created_at: '2026-12-07T10:00:00Z', email_otp_hash: null, email_otp_expires_at: null },
    { id: 102, username: 'admin_beta', email: 'beta@example.test', password: TEST_INIT_HASH, is_active: true, role: 'super_admin', must_change_password: false, password_history: [], token_version: 1, failed_attempts: 0, locked_until: null, mfa_enabled: false, mfa_type: 'none', last_login_at: null, created_at: '2026-12-07T10:00:00Z', email_otp_hash: null, email_otp_expires_at: null },
    { id: 103, username: 'admin_gamma', email: 'gamma@example.test', password: TEST_INIT_HASH, is_active: true, role: 'super_admin', must_change_password: false, password_history: [], token_version: 1, failed_attempts: 0, locked_until: null, mfa_enabled: false, mfa_type: 'none', last_login_at: null, created_at: '2026-12-07T10:00:00Z', email_otp_hash: null, email_otp_expires_at: null },
];

function findAdminMatches(filters) {
    return inMemoryAdmins.filter((row) =>
        filters.every(({ op, col, val }) => {
            const rowVal = String(row[col] ?? '');
            if (op === 'eq') return String(row[col]) === String(val);
            if (op === 'neq') return row[col] !== val;
            if (op === 'ilike') {
                const needle = String(val).replace(/\\([%_\\])/g, '$1').toLowerCase();
                return rowVal.toLowerCase() === needle;
            }
            return true;
        })
    );
}

function makeQueryChain(table) {
    const state = { filters: [], pendingUpdate: null, selectedCols: null };
    const projectRow = (row) => {
        if (!row || !state.selectedCols || state.selectedCols === '*') return row;
        const out = {};
        for (const col of state.selectedCols) {
            if (col in row) out[col] = row[col];
        }
        return out;
    };
    const exec = () => {
        if (simulatedDbError) return { data: null, error: simulatedDbError };
        if (table === 'admin_users') {
            const matches = findAdminMatches(state.filters);
            if (state.pendingUpdate) {
                for (const m of matches) Object.assign(m, state.pendingUpdate);
                return { data: matches[0] || null, error: null };
            }
            return { data: matches.map(projectRow), error: null };
        }
        return { data: [], error: null };
    };

    const chain = {
        select(cols) {
            if (typeof cols === 'string' && cols.trim() !== '*') {
                state.selectedCols = cols.split(',').map((c) => c.trim()).filter(Boolean);
            }
            return chain;
        },
        order() { return Promise.resolve(exec()); },
        limit() { return chain; },
        eq(col, val) { state.filters.push({ op: 'eq', col, val }); return chain; },
        neq(col, val) { state.filters.push({ op: 'neq', col, val }); return chain; },
        ilike(col, val) { state.filters.push({ op: 'ilike', col, val }); return chain; },
        or() { return chain; },
        insert(row) {
            if (simulatedDbError) return Promise.resolve({ data: null, error: simulatedDbError });
            if (table === 'admin_users' && row) {
                const nextId = inMemoryAdmins.reduce((m, r) => Math.max(m, r.id || 0), 100) + 1;
                inMemoryAdmins.push({
                    id: nextId,
                    token_version: 1,
                    failed_attempts: 0,
                    locked_until: null,
                    mfa_enabled: false,
                    mfa_type: 'none',
                    last_login_at: null,
                    created_at: new Date().toISOString(),
                    ...row,
                });
            }
            return Promise.resolve({ data: null, error: null });
        },
        update(patch) { state.pendingUpdate = patch; return chain; },
        delete() { return chain; },
        maybeSingle() {
            const res = exec();
            if (res.error) return Promise.resolve(res);
            const row = Array.isArray(res.data) ? (res.data[0] || null) : res.data;
            return Promise.resolve({ data: row, error: null });
        },
        single() {
            const res = exec();
            if (res.error) return Promise.resolve(res);
            const row = Array.isArray(res.data) ? res.data[0] : res.data;
            if (!row) {
                return Promise.resolve({ data: null, error: { code: 'PGRST116', message: 'No rows found' } });
            }
            return Promise.resolve({ data: row, error: null });
        },
        then(resolve, reject) {
            return Promise.resolve(exec()).then(resolve, reject);
        },
    };
    return chain;
}

require.cache[dbPath] = {
    id: dbPath,
    filename: dbPath,
    loaded: true,
    exports: {
        from(table) {
            return makeQueryChain(table);
        },
        storage: {
            from() {
                return {
                    upload: async () => ({ error: null }),
                    getPublicUrl: (p) => ({ data: { publicUrl: `https://example.invalid/${p}` } }),
                    remove: async () => ({ error: null }),
                };
            },
        },
    },
};

const app = require('../server');
const { sanitizeHtml, parsePositiveBigIntId, validatePublicForm, validateUploadedFileMagicBytes } = require('../utils/validation');

function request(method, reqPath, { headers = {}, body } = {}) {
    return new Promise((resolve, reject) => {
        const socket = new PassThrough();
        socket.remoteAddress = '127.0.0.1';

        const req = new http.IncomingMessage(socket);
        req.method = method.toUpperCase();
        req.url = reqPath;

        const normHeaders = {};
        for (const [k, v] of Object.entries(headers)) {
            normHeaders[k.toLowerCase()] = String(v);
        }

        let payloadBuf = null;
        if (body !== undefined) {
            if (typeof body === 'string') {
                payloadBuf = Buffer.from(body, 'utf8');
            } else {
                normHeaders['content-type'] = 'application/json';
                payloadBuf = Buffer.from(JSON.stringify(body), 'utf8');
            }
            normHeaders['content-length'] = String(payloadBuf.length);
        }
        req.headers = normHeaders;

        const res = new http.ServerResponse(req);
        const chunks = [];
        res.assignSocket(socket);
        res.write = (chunk) => {
            if (chunk) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
            return true;
        };
        res.end = (chunk) => {
            if (chunk) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
            const rawText = Buffer.concat(chunks).toString('utf8');
            // Strip HTTP header preamble if ServerResponse serialized headers into socket buffer
            const bodyIdx = rawText.indexOf('\r\n\r\n');
            const text = bodyIdx !== -1 && rawText.startsWith('HTTP/')
                ? rawText.slice(bodyIdx + 4)
                : rawText;

            let json = null;
            try { json = JSON.parse(text); } catch { /* non-JSON */ }

            const rawHeaders = res.getHeaders();
            const headerMap = new Map();
            for (const [k, v] of Object.entries(rawHeaders)) {
                headerMap.set(k.toLowerCase(), Array.isArray(v) ? v.join(', ') : String(v));
            }
            resolve({
                status: res.statusCode,
                headers: { get: (name) => headerMap.get(name.toLowerCase()) ?? null },
                text,
                json,
            });
            return res;
        };

        res.on('error', reject);
        app.handle(req, res, (err) => {
            if (err) return reject(err);
            res.statusCode = 404;
            res.end(JSON.stringify({ message: 'Not found' }));
        });

        process.nextTick(() => {
            if (payloadBuf) req.push(payloadBuf);
            req.push(null);
        });
    });
}

test('F1: All content write routes require admin authentication (default-deny)', async () => {
    const writeTargets = [
        ['POST', '/api/blogs', { title: 'Test', content: '<p>Hi</p>' }],
        ['PUT', '/api/blogs/1', { title: 'Test', content: '<p>Hi</p>' }],
        ['DELETE', '/api/blogs/1'],
        ['POST', '/api/events', { title: 'Test' }],
        ['PUT', '/api/events/1', { title: 'Test' }],
        ['DELETE', '/api/events/1'],
        ['POST', '/api/news', { title: 'Test' }],
        ['PUT', '/api/news/1', { title: 'Test' }],
        ['DELETE', '/api/news/1'],
    ];

    for (const [method, url, body] of writeTargets) {
        const noAuth = await request(method, url, { body });
        assert.equal(noAuth.status, 401, `${method} ${url} without auth should return 401`);

        const bogusAuth = await request(method, url, {
            headers: { Authorization: 'Bearer bogus.invalid.token' },
            body,
        });
        assert.equal(bogusAuth.status, 401, `${method} ${url} with bogus token should return 401`);
    }
});

test('F1 CI gate: every write route in blogs, events, and news mounts requireAdmin', () => {
    const routers = [
        ['blogs', require('../routes/blogs')],
        ['events', require('../routes/events')],
        ['news', require('../routes/news')],
    ];
    for (const [name, router] of routers) {
        for (const layer of router.stack) {
            if (!layer.route) continue;
            const methods = Object.keys(layer.route.methods).filter((m) => m !== 'get');
            if (methods.length === 0) continue;
            const handlerNames = layer.route.stack.map((s) => s.name);
            assert.ok(
                handlerNames.includes('requireAdmin'),
                `Route ${methods.join(',').toUpperCase()} /api/${name}${layer.route.path} is missing requireAdmin`
            );
        }
    }
});

test('F1 / O-2: CORS rejects unknown origins with 403 and no CORS headers', async () => {
    const preflight = await request('OPTIONS', '/api/blogs', {
        headers: {
            Origin: 'https://evil.example',
            'Access-Control-Request-Method': 'POST',
        },
    });
    assert.equal(preflight.status, 403);
    assert.equal(preflight.headers.get('access-control-allow-origin'), null);

    const simple = await request('GET', '/api/health', {
        headers: { Origin: 'https://evil.example' },
    });
    assert.equal(simple.status, 403);
    assert.equal(simple.headers.get('access-control-allow-origin'), null);

    const allowed = await request('GET', '/api/health', {
        headers: { Origin: 'https://tracenetwork.in' },
    });
    assert.equal(allowed.status, 200);
    assert.equal(allowed.headers.get('access-control-allow-origin'), 'https://tracenetwork.in');
    assert.equal(allowed.headers.get('access-control-allow-credentials'), 'true');
});

test('F1: Frontend API config fails closed on retired hosts and supports runtime config', () => {
    const apiConfigSrc = fs.readFileSync(path.join(ROOT, 'src/config/api.js'), 'utf8');
    assert.match(apiConfigSrc, /trace-backed-1\.onrender\.com/);
    assert.match(apiConfigSrc, /RETIRED_API_HOSTS/);
    assert.match(apiConfigSrc, /assertSafeApiHost/);
    assert.match(apiConfigSrc, /\/config\.json/);
});

test('F2: HTML sanitization strips XSS payloads and frontend has zero dangerouslySetInnerHTML', () => {
    const blogPayload = '<p>hello</p><img src="x" onerror="alert(1)"><script>alert(2)</script><a href="javascript:alert(3)">click</a>';
    const clean = sanitizeHtml(blogPayload);
    assert.doesNotMatch(clean, /onerror/i);
    assert.doesNotMatch(clean, /<script/i);
    assert.doesNotMatch(clean, /javascript:/i);
    assert.match(clean, /<p>hello<\/p>/);

    const srcFiles = [];
    function walk(dir) {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
            const full = path.join(dir, entry.name);
            if (entry.isDirectory()) walk(full);
            else if (/\.(js|jsx)$/.test(entry.name)) srcFiles.push(full);
        }
    }
    walk(path.join(ROOT, 'src'));

    for (const file of srcFiles) {
        const content = fs.readFileSync(file, 'utf8');
        assert.equal(
            content.includes('dangerouslySetInnerHTML'),
            false,
            `dangerouslySetInnerHTML must not be used in ${path.relative(ROOT, file)}`
        );
        assert.equal(
            /localStorage\.(setItem|getItem)\(['"]adminToken['"]/.test(content),
            false,
            `adminToken must not be stored/read in localStorage in ${path.relative(ROOT, file)}`
        );
    }
});

test('F3: API headers, Apache .htaccess HTTPS/HSTS/CSP, and index.html no inline scripts', async () => {
    const res = await request('GET', '/api/health');
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('x-powered-by'), null);
    assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(res.headers.get('x-frame-options'), 'DENY');
    assert.ok(res.headers.get('referrer-policy'));
    assert.ok(res.headers.get('permissions-policy'));
    assert.ok(res.headers.get('content-security-policy'));

    const htaccess = fs.readFileSync(path.join(ROOT, 'public/.htaccess'), 'utf8');
    assert.match(htaccess, /Options\s+-Indexes/);
    assert.match(htaccess, /Strict-Transport-Security/);
    assert.match(htaccess, /Content-Security-Policy/);
    assert.match(htaccess, /X-Content-Type-Options\s+"nosniff"/);
    assert.match(htaccess, /X-Frame-Options\s+"DENY"/);
    assert.match(htaccess, /RewriteRule \^ https:\/\/%\{HTTP_HOST\}%\{REQUEST_URI\} \[R=301,L\]/);
    // Ensure script-src does not allow unsafe-inline
    const cspLine = htaccess.split('\n').find((l) => l.includes('Content-Security-Policy')) || '';
    const scriptSrcMatch = cspLine.match(/script-src[^;]+/);
    assert.ok(scriptSrcMatch, 'CSP must define script-src');
    assert.equal(scriptSrcMatch[0].includes('unsafe-inline'), false, 'CSP script-src must not allow unsafe-inline');

    const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
    assert.equal(/onload=/i.test(indexHtml), false, 'index.html must not contain inline onload handlers');
    // Only JSON-LD scripts may be inline; executable <script> tags must use src=
    const scriptTags = indexHtml.match(/<script\b[^>]*>/gi) || [];
    for (const tag of scriptTags) {
        if (/type=["']application\/ld\+json["']/i.test(tag)) continue;
        assert.match(tag, /\bsrc=/i, `Executable script tag must be externalized: ${tag}`);
    }
});

test('F4: Path parameter validation and generic 500 error handling (no raw PostgreSQL leaks)', async () => {
    assert.equal(parsePositiveBigIntId('42'), '42');
    assert.equal(parsePositiveBigIntId('0'), null);
    assert.equal(parsePositiveBigIntId('-1'), null);
    assert.equal(parsePositiveBigIntId('abc'), null);
    assert.equal(parsePositiveBigIntId("1'"), null);
    assert.equal(parsePositiveBigIntId('9223372036854775807'), '9223372036854775807');
    assert.equal(parsePositiveBigIntId('9223372036854775808'), null);

    const invalidNewsIds = ['abc', "1'", '9223372036854775808', '0'];
    for (const badId of invalidNewsIds) {
        const res = await request('GET', `/api/news/${encodeURIComponent(badId)}`);
        assert.equal(res.status, 400, `GET /api/news/${badId} should return 400`);
        assert.equal(res.json?.message, 'Invalid id');
        assert.doesNotMatch(res.text, /bigint|syntax|postgres/i);
    }

    // UNION SELECT probe is blocked by application WAF before reaching DB/route
    const unionRes = await request('GET', `/api/news/${encodeURIComponent('1 UNION SELECT null')}`);
    assert.equal(unionRes.status, 403);
    assert.doesNotMatch(unionRes.text, /bigint|syntax|postgres/i);

    // Overflow digits on blogs/events fall through to slug lookup -> clean 404, not 500
    const blogOverflow = await request('GET', '/api/blogs/9223372036854775808');
    assert.equal(blogOverflow.status, 404);
    const eventOverflow = await request('GET', '/api/events/9223372036854775808');
    assert.equal(eventOverflow.status, 404);

    // Simulated DB driver failure must never leak raw error text
    simulatedDbError = { message: 'invalid input syntax for type bigint: "leak"', code: '22P02' };
    try {
        const newsErr = await request('GET', '/api/news/1');
        assert.equal(newsErr.status, 500);
        assert.equal(newsErr.json?.message, 'Internal server error');
        assert.doesNotMatch(newsErr.text, /bigint|syntax/i);

        const blogsErr = await request('GET', '/api/blogs');
        assert.equal(blogsErr.status, 500);
        assert.equal(blogsErr.json?.message, 'Internal server error');
        assert.doesNotMatch(blogsErr.text, /bigint|syntax/i);
    } finally {
        simulatedDbError = null;
    }

    // Malformed JSON triggers global error handler cleanly
    const badJson = await request('POST', '/api/contact/send', {
        headers: { 'Content-Type': 'application/json' },
        body: '{"broken":',
    });
    assert.equal(badJson.status, 400);
    assert.equal(badJson.json?.message, 'Invalid JSON request body.');
});

test('F5: Public contact endpoints enforce validation and rate limiting', async () => {
    const submitEmpty = await request('POST', '/api/contact/submit', {
        headers: { 'x-forwarded-for': '198.51.100.1' },
        body: {},
    });
    assert.equal(submitEmpty.status, 400);
    assert.equal(submitEmpty.json?.success, false);
    assert.match(submitEmpty.json?.message || '', /required/i);

    const submitBadEmail = await request('POST', '/api/contact/submit', {
        headers: { 'x-forwarded-for': '198.51.100.2' },
        body: { name: 'VAPT', email: 'not-an-email', phone: '1', whyTrace: 'test' },
    });
    assert.equal(submitBadEmail.status, 400);

    const submitBadPhone = await request('POST', '/api/contact/submit', {
        headers: { 'x-forwarded-for': '198.51.100.3' },
        body: { name: 'VAPT', email: 'vapt@example.com', phone: 'abc', whyTrace: 'test' },
    });
    assert.equal(submitBadPhone.status, 400);

    const sendEmpty = await request('POST', '/api/contact/send', {
        headers: { 'x-forwarded-for': '198.51.100.4' },
        body: {},
    });
    assert.equal(sendEmpty.status, 400);
    assert.equal(sendEmpty.json?.message, 'All fields are required');

    const serviceEmpty = await request('POST', '/api/contact/service-request', {
        headers: { 'x-forwarded-for': '198.51.100.5' },
        body: {},
    });
    assert.equal(serviceEmpty.status, 400);

    const certEmpty = await request('POST', '/api/contact/certificate-register', {
        headers: { 'x-forwarded-for': '198.51.100.6' },
        body: {},
    });
    assert.equal(certEmpty.status, 400);

    // Rate limit engages after max=5 from the same IP
    for (let i = 0; i < 5; i += 1) {
        const res = await request('POST', '/api/contact/submit', {
            headers: { 'x-forwarded-for': '198.51.100.99' },
            body: {},
        });
        assert.equal(res.status, 400);
    }
    const rateLimited = await request('POST', '/api/contact/submit', {
        headers: { 'x-forwarded-for': '198.51.100.99' },
        body: {},
    });
    assert.equal(rateLimited.status, 429);

    // Unit check on validator for valid vs invalid inputs
    const badSend = validatePublicForm('send', {
        name: 'Alice',
        email: 'bad-email',
        Phone: '123',
        message: 'hi',
    });
    assert.equal(badSend.valid, false);
    const okSend = validatePublicForm('send', {
        name: 'Alice',
        email: 'alice@example.com',
        Phone: '+91 9876543210',
        message: 'Need a security assessment',
    });
    assert.equal(okSend.valid, true);
});

test('O-1: Application WAF blocks SQLi, encoding bypasses, traversal, prototype pollution, and XSS', async () => {
    const blockedRequests = [
        ['GET', '/api/news/1%20OR%201%3D1'],
        ['GET', '/api/news/1%20%55%4e%49%4f%4e%20%53%45%4c%45%43%54%20null'], // hex-encoded UNION SELECT
        ['GET', '/api/blogs/1%2F**%2FUNION%2F**%2FSELECT%2F**%2F1'], // comment-split evasion
        ['GET', '/api/blogs/..%2f..%2f.env'],
        ['GET', '/api/events/1?q=%3Cscript%3Ealert(1)%3C%2Fscript%3E'],
        ['GET', '/api/news/1%00'],
        ['POST', '/api/contact/send', { name: 'VAPT', email: 'a@b.com', Phone: '+91 9876543210', message: '<script>alert(1)</script>' }],
        ['POST', '/api/contact/send', '{"__proto__":{"polluted":true}}'],
    ];

    for (const [method, url, body] of blockedRequests) {
        const opts = typeof body === 'string'
            ? { headers: { 'Content-Type': 'application/json' }, body }
            : { body };
        const res = await request(method, url, opts);
        assert.equal(res.status, 403, `${method} ${url} should be blocked by WAF (403)`);
        assert.equal(res.json?.message, 'Request blocked by application WAF policy.');
    }

    // Legitimate cybersecurity inquiry mentioning security terms must NOT trigger false positives
    const benignCheck = require('../middleware/waf').inspectObject({
        name: 'Rahul Sharma',
        email: 'rahul@example.com',
        Phone: '+91 9876543210',
        message: 'We need VAPT, SQL injection testing, and network security audit for our union office.',
    });
    assert.equal(benignCheck, null);

    // Admin rich-text fields allow formatting HTML while non-rich-text routes block <script>
    const adminRichHtml = require('../middleware/waf').inspectObject(
        { title: 'Security Post', content: '<p onclick="alert(1)">Hello</p>' },
        { richTextFields: new Set(['content']) }
    );
    assert.equal(adminRichHtml, null, 'Rich-text content field passes WAF to DOMPurify');
});

test('Additional Hardening: JWT HS256 pinning, magic-byte validation, auth no-store, and JSON 404', async () => {
    // 1. Unknown API routes return JSON 404 instead of Express HTML default
    const notFound = await request('GET', '/api/definitely-nonexistent-route');
    assert.equal(notFound.status, 404);
    assert.equal(notFound.json?.message, 'Endpoint not found.');
    assert.equal(notFound.headers.get('x-permitted-cross-domain-policies'), 'none');
    assert.equal(notFound.headers.get('x-dns-prefetch-control'), 'off');

    // 2. Auth endpoints set strict no-store cache headers
    const authCfg = await request('GET', '/api/auth/config');
    assert.equal(authCfg.status, 200);
    assert.match(authCfg.headers.get('cache-control') || '', /no-store/);

    // 3. JWT alg=none / non-HS256 tokens rejected
    const fakeHeader = Buffer.from(JSON.stringify({ alg: 'none', typ: 'JWT' })).toString('base64url');
    const fakePayload = Buffer.from(JSON.stringify({ id: 1, username: 'admin', type: 'access' })).toString('base64url');
    const algNoneRes = await request('GET', '/api/auth/me', {
        headers: { Authorization: `Bearer ${fakeHeader}.${fakePayload}.` },
    });
    assert.equal(algNoneRes.status, 401);

    // 4. Magic-byte file signature checks reject spoofed extensions/MIME types
    const fakePng = {
        originalname: 'evil.png',
        mimetype: 'image/png',
        buffer: Buffer.from('<script>alert(1)</script>', 'utf8'),
    };
    assert.equal(validateUploadedFileMagicBytes(fakePng, 'image').valid, false);

    const realPng = {
        originalname: 'cover.PNG',
        mimetype: 'image/png',
        buffer: Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A, 0x00]),
    };
    assert.deepEqual(validateUploadedFileMagicBytes(realPng, 'image'), { valid: true, ext: 'png' });

    const fakePdf = {
        originalname: 'cv.pdf',
        mimetype: 'application/pdf',
        buffer: Buffer.from('MZ\x90\x00not-a-pdf', 'utf8'),
    };
    assert.equal(validateUploadedFileMagicBytes(fakePdf, 'resume').valid, false);

    const realPdf = {
        originalname: 'cv.pdf',
        mimetype: 'application/pdf',
        buffer: Buffer.from('%PDF-1.7\n...', 'utf8'),
    };
    assert.deepEqual(validateUploadedFileMagicBytes(realPdf, 'resume'), { valid: true, ext: 'pdf' });
});

test('Dynamic Admin Accounts: no hardcoded credentials, Email OTP login, self-service reset, lockout alerts, and email management', async () => {
    // 0. Source hygiene: verify seed/SQL/backend/admin UI contain zero hardcoded emails, hashes, or passwords
    const sqlContent = fs.readFileSync(path.join(ROOT, 'add-trace-team-users.sql'), 'utf8');
    assert.match(sqlContent, /idx_admin_users_email/i);
    assert.match(sqlContent, /SEED_ADMIN_PASSWORD/);
    assert.equal(/\$2[aby]\$/.test(sqlContent), false, 'SQL template must not embed bcrypt password hashes');

    const seedContent = fs.readFileSync(path.join(ROOT, 'seed-admins.js'), 'utf8');
    assert.match(seedContent, /SEED_ADMIN_USERNAME/);
    assert.match(seedContent, /SEED_ADMIN_PASSWORD/);
    assert.equal(/@gmail\.com|@tracenetwork\.in/i.test(seedContent), false, 'seed-admins.js must not embed emails');

    const hygieneFiles = [
        'seed-admins.js',
        'add-trace-team-users.sql',
        'utils/mailer.js',
        'utils/adminSecurity.js',
        'routes/auth.js',
        'routes/contact.js',
        'server/seed-admins.js',
        'server/add-trace-team-users.sql',
        'server/utils/mailer.js',
        'server/utils/adminSecurity.js',
        'server/routes/auth.js',
        'server/routes/contact.js',
        'src/pages/admin/AdminLogin.jsx',
        'src/pages/admin/AdminSecurity.jsx',
    ];
    for (const rel of hygieneFiles) {
        const content = fs.readFileSync(path.join(ROOT, rel), 'utf8');
        assert.equal(/@gmail\.com/i.test(content), false, `${rel} must not contain personal @gmail.com addresses`);
        if (rel !== 'public/.well-known/security.txt') {
            assert.equal(/@tracenetwork\.in/i.test(content), false, `${rel} must not hardcode @tracenetwork.in admin emails`);
        }
    }

    const alphaResetPwd = makeRuntimeSecret('AlphaReset');
    const alphaRotatedPwd = makeRuntimeSecret('AlphaRotated');
    const alphaBrandNewPwd = makeRuntimeSecret('AlphaBrandNew');
    const wrongRuntimePwd = makeRuntimeSecret('WrongPwd');
    const tempEnvResetPwd = makeRuntimeSecret('EnvReset');

    // 1. Unknown user returns generic anti-enumeration 200 without sending OTP
    const beforeCount = capturedOtps.length;
    const unknownForgot = await request('POST', '/api/auth/forgot-password', {
        headers: { 'x-forwarded-for': '203.0.113.10' },
        body: { identifier: 'nobody@example.test' },
    });
    assert.equal(unknownForgot.status, 200);
    assert.equal(capturedOtps.length, beforeCount);

    // 2. admin_alpha requests password setup/reset OTP by email
    const alphaForgot = await request('POST', '/api/auth/forgot-password', {
        headers: { 'x-forwarded-for': '203.0.113.11' },
        body: { identifier: 'Alpha@example.test' },
    });
    assert.equal(alphaForgot.status, 200);
    assert.equal(capturedOtps.length, beforeCount + 1);
    const resetOtpMail = capturedOtps[capturedOtps.length - 1];
    assert.equal(resetOtpMail.to, 'alpha@example.test');
    assert.equal(resetOtpMail.purpose, 'reset');
    assert.match(resetOtpMail.otp, /^\d{6}$/);

    // 3. Wrong OTP fails
    const wrongReset = await request('POST', '/api/auth/reset-password', {
        headers: { 'x-forwarded-for': '203.0.113.11' },
        body: { identifier: 'Alpha@example.test', otp: '000000', newPassword: alphaResetPwd },
    });
    assert.equal(wrongReset.status, 400);

    // 4. Weak password fails even with valid OTP
    const weakReset = await request('POST', '/api/auth/reset-password', {
        headers: { 'x-forwarded-for': '203.0.113.11' },
        body: { identifier: 'Alpha@example.test', otp: resetOtpMail.otp, newPassword: 'weak' },
    });
    assert.equal(weakReset.status, 400);

    // 5. Valid OTP + strong password succeeds
    const okReset = await request('POST', '/api/auth/reset-password', {
        headers: { 'x-forwarded-for': '203.0.113.11' },
        body: { identifier: 'Alpha@example.test', otp: resetOtpMail.otp, newPassword: alphaResetPwd },
    });
    assert.equal(okReset.status, 200);
    assert.equal(okReset.json?.success, true);

    // 6. Login with username + newly set password triggers Email OTP to admin_alpha's registered email
    const loginStep1 = await request('POST', '/api/auth/login', {
        headers: { 'x-forwarded-for': '203.0.113.11' },
        body: { username: 'admin_alpha', password: alphaResetPwd },
    });
    assert.equal(loginStep1.status, 200);
    assert.equal(loginStep1.json?.mfaRequired, true);
    assert.equal(loginStep1.json?.mfaType, 'email');
    assert.ok(loginStep1.json?.mfaToken);
    const alphaLoginOtp = capturedOtps[capturedOtps.length - 1];
    assert.equal(alphaLoginOtp.to, 'alpha@example.test');

    const loginStep2 = await request('POST', '/api/auth/verify-mfa', {
        headers: { 'x-forwarded-for': '203.0.113.11' },
        body: { mfaToken: loginStep1.json.mfaToken, code: alphaLoginOtp.otp },
    });
    assert.equal(loginStep2.status, 200);
    assert.equal(loginStep2.json?.success, true);
    assert.ok(loginStep2.json?.accessToken);
    const token = loginStep2.json.accessToken;

    // 7. Changing password without email OTP is rejected
    const changeNoOtp = await request('POST', '/api/auth/change-password', {
        headers: { Authorization: `Bearer ${token}`, 'x-forwarded-for': '203.0.113.11' },
        body: { currentPassword: alphaResetPwd, newPassword: alphaRotatedPwd },
    });
    assert.equal(changeNoOtp.status, 400);

    // 8. Request OTP to email for password change
    const sendChangeOtp = await request('POST', '/api/auth/change-password/send-otp', {
        headers: { Authorization: `Bearer ${token}`, 'x-forwarded-for': '203.0.113.11' },
    });
    assert.equal(sendChangeOtp.status, 200);
    const changeOtpMail = capturedOtps[capturedOtps.length - 1];
    assert.equal(changeOtpMail.to, 'alpha@example.test');
    assert.equal(changeOtpMail.purpose, 'change');
    assert.match(changeOtpMail.otp, /^\d{6}$/);

    // 9. Wrong OTP during change-password fails with 401
    const badChangeOtp = await request('POST', '/api/auth/change-password', {
        headers: { Authorization: `Bearer ${token}`, 'x-forwarded-for': '203.0.113.11' },
        body: { currentPassword: alphaResetPwd, newPassword: alphaRotatedPwd, otp: '999999' },
    });
    assert.equal(badChangeOtp.status, 401);

    // 10. Valid OTP completes password change and issues fresh token
    const okChange = await request('POST', '/api/auth/change-password', {
        headers: { Authorization: `Bearer ${token}`, 'x-forwarded-for': '203.0.113.11' },
        body: { currentPassword: alphaResetPwd, newPassword: alphaRotatedPwd, otp: changeOtpMail.otp },
    });
    assert.equal(okChange.status, 200);
    assert.equal(okChange.json?.success, true);

    // 11. Verify other team accounts can also request OTP by email
    for (const email of ['beta@example.test', 'gamma@example.test']) {
        const res = await request('POST', '/api/auth/forgot-password', {
            headers: { 'x-forwarded-for': '203.0.113.12' },
            body: { identifier: email },
        });
        assert.equal(res.status, 200);
        assert.equal(capturedOtps[capturedOtps.length - 1].to, email);
    }

    // 12. Verify admin_beta can log in by username and receives login OTP at beta@example.test
    const betaStep1 = await request('POST', '/api/auth/login', {
        headers: { 'x-forwarded-for': '203.0.113.13' },
        body: { username: 'admin_beta', password: TEST_INIT_SECRET },
    });
    assert.equal(betaStep1.status, 200);
    assert.equal(betaStep1.json?.mfaRequired, true);
    assert.equal(betaStep1.json?.mfaType, 'email');
    const betaLoginOtp = capturedOtps[capturedOtps.length - 1];
    assert.equal(betaLoginOtp.to, 'beta@example.test');

    const betaStep2 = await request('POST', '/api/auth/verify-mfa', {
        headers: { 'x-forwarded-for': '203.0.113.13' },
        body: { mfaToken: betaStep1.json.mfaToken, code: betaLoginOtp.otp },
    });
    assert.equal(betaStep2.status, 200);
    assert.equal(betaStep2.json?.success, true);
    const betaToken = betaStep2.json.accessToken;
    const adminToken = okChange.json?.accessToken || betaToken;

    // 13. Security page endpoints require authentication
    const unauthTeam = await request('GET', '/api/auth/team-admins');
    assert.equal(unauthTeam.status, 401);

    // 14. Authenticated GET /api/auth/team-admins lists DB users and dynamic alert emails without exposing secrets
    const teamRes = await request('GET', '/api/auth/team-admins', {
        headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert.equal(teamRes.status, 200);
    assert.equal(teamRes.json?.admins?.length, 3);
    assert.deepEqual(teamRes.json?.teamAlertEmails, [
        'alpha@example.test',
        'beta@example.test',
        'gamma@example.test',
        TEST_PRIMARY_ALERT_EMAIL,
    ]);
    for (const row of teamRes.json.admins) {
        assert.equal(row.password, undefined);
        assert.equal(row.totp_secret, undefined);
    }

    // 15. Provision-defaults dynamically syncs & unlocks active DB accounts without overwriting passwords
    const gammaRow = inMemoryAdmins.find((u) => u.username === 'admin_gamma');
    gammaRow.mfa_enabled = false;
    gammaRow.locked_until = new Date(Date.now() + 60000).toISOString();
    gammaRow.failed_attempts = 3;

    const provRes = await request('POST', '/api/auth/team-admins/provision-defaults', {
        headers: { Authorization: `Bearer ${adminToken}`, 'x-forwarded-for': '203.0.113.14' },
    });
    assert.equal(provRes.status, 200);
    assert.deepEqual(provRes.json?.updated, ['admin_alpha', 'admin_beta', 'admin_gamma']);
    assert.equal(gammaRow.mfa_enabled, true);
    assert.equal(gammaRow.mfa_type, 'email');
    assert.equal(gammaRow.locked_until, null);
    assert.equal(gammaRow.failed_attempts, 0);

    // admin_alpha's rotated password was NOT overwritten by provision-defaults and sends login OTP to alpha@example.test
    const alphaNewStep1 = await request('POST', '/api/auth/login', {
        headers: { 'x-forwarded-for': '203.0.113.16' },
        body: { username: 'admin_alpha', password: alphaRotatedPwd },
    });
    assert.equal(alphaNewStep1.status, 200);
    assert.equal(alphaNewStep1.json?.mfaRequired, true);
    assert.equal(capturedOtps[capturedOtps.length - 1].to, 'alpha@example.test');

    // 16. 3 consecutive failed passwords lock the account for > 3 hours (3h 15m), blocking even valid login
    const alphaRow = inMemoryAdmins.find((u) => u.username === 'admin_alpha');
    alphaRow.failed_attempts = 0;
    alphaRow.locked_until = null;

    for (let attempt = 1; attempt <= 2; attempt += 1) {
        const failRes = await request('POST', '/api/auth/login', {
            headers: { 'x-forwarded-for': '203.0.113.17' },
            body: { username: 'admin_alpha', password: wrongRuntimePwd },
        });
        assert.equal(failRes.status, 401, `Attempt ${attempt} should fail with 401 without locking yet`);
    }

    const lockRes = await request('POST', '/api/auth/login', {
        headers: { 'x-forwarded-for': '203.0.113.17' },
        body: { username: 'admin_alpha', password: wrongRuntimePwd },
    });
    assert.equal(lockRes.status, 423, '3rd consecutive failure must lock the account');
    assert.ok(lockRes.json?.retryAfterSeconds > 3 * 3600, 'Lockout duration must be > 3 hours');

    // Lockout alert goes to configured ADMIN_ALERT_EMAIL + all active DB team emails
    const lockAlert = capturedAlerts[capturedAlerts.length - 1];
    assert.ok(lockAlert, 'Lockout triggers security alert email');
    const lockRecipientSet = new Set([].concat(lockAlert.to || []).map((s) => String(s).toLowerCase()));
    for (const expectedMail of [
        TEST_PRIMARY_ALERT_EMAIL,
        'alpha@example.test',
        'beta@example.test',
        'gamma@example.test',
    ]) {
        assert.ok(lockRecipientSet.has(expectedMail), `Lockout alert must include ${expectedMail}`);
    }

    // Even the correct rotated password is blocked while locked and alerts on repeated attempt
    const alertsBeforeRepeat = capturedAlerts.length;
    const blockedValidRes = await request('POST', '/api/auth/login', {
        headers: { 'x-forwarded-for': '203.0.113.17' },
        body: { username: 'admin_alpha', password: alphaRotatedPwd },
    });
    assert.equal(blockedValidRes.status, 423);
    assert.ok(capturedAlerts.length > alertsBeforeRepeat, 'Blocked login on locked account sends security alert');

    // 17. Reset-default unlocks, sets must_change_password=true, emails reset OTP, and honors env DEFAULT_TEAM_PASSWORD if set
    process.env.DEFAULT_TEAM_PASSWORD = tempEnvResetPwd;
    const otpsBeforeResetDef = capturedOtps.length;
    const resetDefRes = await request('POST', '/api/auth/team-admins/reset-default', {
        headers: { Authorization: `Bearer ${betaToken}`, 'x-forwarded-for': '203.0.113.17' },
        body: { username: 'admin_alpha' },
    });
    delete process.env.DEFAULT_TEAM_PASSWORD;
    assert.equal(resetDefRes.status, 200);
    assert.equal(resetDefRes.json?.success, true);
    assert.equal(capturedOtps.length, otpsBeforeResetDef + 1);
    assert.equal(capturedOtps[capturedOtps.length - 1].to, 'alpha@example.test');
    assert.equal(capturedOtps[capturedOtps.length - 1].purpose, 'reset');

    const alphaDefaultLogin = await request('POST', '/api/auth/login', {
        headers: { 'x-forwarded-for': '203.0.113.18' },
        body: { username: 'admin_alpha', password: tempEnvResetPwd },
    });
    assert.equal(alphaDefaultLogin.status, 200);
    assert.equal(alphaDefaultLogin.json?.mfaRequired, true);
    assert.equal(alphaDefaultLogin.json?.mfaType, 'email');
    assert.equal(capturedOtps[capturedOtps.length - 1].to, 'alpha@example.test');

    const alphaMcpMfa = await request('POST', '/api/auth/verify-mfa', {
        headers: { 'x-forwarded-for': '203.0.113.18' },
        body: { mfaToken: alphaDefaultLogin.json.mfaToken, code: capturedOtps[capturedOtps.length - 1].otp },
    });
    assert.equal(alphaMcpMfa.status, 200);
    assert.equal(alphaMcpMfa.json?.mustChangePassword, true);
    const mcpToken = alphaMcpMfa.json.accessToken;

    // 18. While mustChangePassword=true, general routes are blocked (403) until password is changed via Email OTP
    const blockedTeamWhileMcp = await request('GET', '/api/auth/team-admins', {
        headers: { Authorization: `Bearer ${mcpToken}` },
    });
    assert.equal(blockedTeamWhileMcp.status, 403);
    assert.equal(blockedTeamWhileMcp.json?.mustChangePassword, true);

    // Send OTP & test password reuse rejection + valid password rotation clearing mustChangePassword
    const mcpOtpReq = await request('POST', '/api/auth/change-password/send-otp', {
        headers: { Authorization: `Bearer ${mcpToken}`, 'x-forwarded-for': '203.0.113.18' },
    });
    assert.equal(mcpOtpReq.status, 200);
    const mcpOtpCode = capturedOtps[capturedOtps.length - 1].otp;

    const reusedPwdRes = await request('POST', '/api/auth/change-password', {
        headers: { Authorization: `Bearer ${mcpToken}`, 'x-forwarded-for': '203.0.113.18' },
        body: { currentPassword: tempEnvResetPwd, newPassword: alphaRotatedPwd, otp: mcpOtpCode },
    });
    assert.equal(reusedPwdRes.status, 400, 'Reusing a previous password hash must be rejected');

    const freshPwdRes = await request('POST', '/api/auth/change-password', {
        headers: { Authorization: `Bearer ${mcpToken}`, 'x-forwarded-for': '203.0.113.18' },
        body: { currentPassword: tempEnvResetPwd, newPassword: alphaBrandNewPwd, otp: mcpOtpCode },
    });
    assert.equal(freshPwdRes.status, 200);
    assert.ok(freshPwdRes.json?.accessToken);

    const unlockedTeamRes = await request('GET', '/api/auth/team-admins', {
        headers: { Authorization: `Bearer ${freshPwdRes.json.accessToken}` },
    });
    assert.equal(unlockedTeamRes.status, 200);

    // 19. RBAC: downgrading admin_beta to 'editor' blocks admin-management & WAF telemetry endpoints (403)
    const roleDownRes = await request('PATCH', '/api/auth/team-admins/role', {
        headers: { Authorization: `Bearer ${freshPwdRes.json.accessToken}`, 'x-forwarded-for': '203.0.113.18' },
        body: { username: 'admin_beta', role: 'editor' },
    });
    assert.equal(roleDownRes.status, 200);

    const betaLogin2 = await request('POST', '/api/auth/login', {
        headers: { 'x-forwarded-for': '203.0.113.19' },
        body: { username: 'admin_beta', password: TEST_INIT_SECRET },
    });
    const betaVerify2 = await request('POST', '/api/auth/verify-mfa', {
        headers: { 'x-forwarded-for': '203.0.113.19' },
        body: { mfaToken: betaLogin2.json.mfaToken, code: capturedOtps[capturedOtps.length - 1].otp },
    });
    assert.equal(betaVerify2.status, 200);

    const editorBlockedTeam = await request('GET', '/api/auth/team-admins', {
        headers: { Authorization: `Bearer ${betaVerify2.json.accessToken}` },
    });
    assert.equal(editorBlockedTeam.status, 403);

    // 20. Users can update their own email (PUT /security-email) and super_admin can update team emails (PATCH /team-admins/email)
    const betaSelfEmail = await request('PUT', '/api/auth/security-email', {
        headers: { Authorization: `Bearer ${betaVerify2.json.accessToken}`, 'x-forwarded-for': '203.0.113.19' },
        body: { email: 'beta.updated@example.test', currentPassword: TEST_INIT_SECRET },
    });
    assert.equal(betaSelfEmail.status, 200);
    assert.equal(betaSelfEmail.json?.email, 'beta.updated@example.test');

    const betaLoginUpdated = await request('POST', '/api/auth/login', {
        headers: { 'x-forwarded-for': '203.0.113.20' },
        body: { username: 'admin_beta', password: TEST_INIT_SECRET },
    });
    assert.equal(betaLoginUpdated.status, 200);
    assert.equal(capturedOtps[capturedOtps.length - 1].to, 'beta.updated@example.test');

    const editorTeamEmailBlocked = await request('PATCH', '/api/auth/team-admins/email', {
        headers: { Authorization: `Bearer ${betaVerify2.json.accessToken}`, 'x-forwarded-for': '203.0.113.19' },
        body: { username: 'admin_gamma', email: 'gamma.blocked@example.test' },
    });
    assert.equal(editorTeamEmailBlocked.status, 403);

    const adminTeamEmailOk = await request('PATCH', '/api/auth/team-admins/email', {
        headers: { Authorization: `Bearer ${freshPwdRes.json.accessToken}`, 'x-forwarded-for': '203.0.113.18' },
        body: { username: 'admin_gamma', email: 'gamma.updated@example.test' },
    });
    assert.equal(adminTeamEmailOk.status, 200);
    assert.equal(adminTeamEmailOk.json?.email, 'gamma.updated@example.test');
    assert.ok(adminTeamEmailOk.json?.teamAlertEmails?.includes('gamma.updated@example.test'));
    assert.equal(
        adminTeamEmailOk.json?.teamAlertEmails?.includes('gamma@example.test'),
        false,
        'Dynamic alert recipient list replaces old DB email once updated'
    );

    const superWafRes = await request('GET', '/api/auth/waf-events', {
        headers: { Authorization: `Bearer ${freshPwdRes.json.accessToken}` },
    });
    assert.equal(superWafRes.status, 200);
    assert.ok(Array.isArray(superWafRes.json?.events) && superWafRes.json.events.length >= 1);

    // 21. Verify security alerts were emitted and real utils/mailer.js builds dynamic recipients without hardcoded team lists
    assert.ok(capturedAlerts.length >= 1, 'Password change/reset triggers security alert');
    delete require.cache[mailerPath];
    const realMailer = require('../utils/mailer');
    assert.equal(realMailer.TEAM_ALERT_EMAILS, undefined);
    assert.equal(realMailer.PRIMARY_ADMIN_ALERT_EMAIL, undefined);
    assert.deepEqual(
        realMailer.buildAlertRecipients(['alpha@example.test', 'beta.updated@example.test', 'ALPHA@EXAMPLE.TEST']),
        ['alpha@example.test', 'beta.updated@example.test', TEST_PRIMARY_ALERT_EMAIL]
    );
});

test('Defense-in-Depth II: Fetch-Metadata CSRF block, WAF external IP auto-ban, security.txt, and SQL RLS', async () => {
    // 1. Cross-site Fetch Metadata submission blocked with 403 unless Origin is explicitly allowed
    const crossSitePost = await request('POST', '/api/contact/send', {
        headers: { 'sec-fetch-site': 'cross-site' },
        body: { name: 'Tester', email: 'test@example.com', Phone: '+91 9876543210', message: 'Valid inquiry text' },
    });
    assert.equal(crossSitePost.status, 403);

    const untrustedCrossSite = await request('POST', '/api/contact/send', {
        headers: { 'sec-fetch-site': 'cross-site', origin: 'https://evil.example' },
        body: { name: 'Tester', email: 'test@example.com', Phone: '+91 9876543210', message: 'Valid inquiry text' },
    });
    assert.equal(untrustedCrossSite.status, 403);

    const allowedCrossSite = await request('POST', '/api/auth/refresh', {
        headers: { 'sec-fetch-site': 'cross-site', origin: 'https://tracedevurl.netlify.app' },
    });
    assert.equal(allowedCrossSite.status, 401, 'Allowed cross-site frontend origin must pass CSRF guard');

    // 2. External IP hitting 5 WAF attacks is temporarily auto-banned even for benign routes
    const attackerIp = '198.51.100.77';
    for (let i = 0; i < 5; i += 1) {
        const atk = await request('GET', '/api/news/1%20OR%201%3D1', {
            headers: { 'x-forwarded-for': attackerIp },
        });
        assert.equal(atk.status, 403);
    }
    const bannedBenign = await request('GET', '/api/health', {
        headers: { 'x-forwarded-for': attackerIp },
    });
    assert.equal(bannedBenign.status, 403);
    assert.match(bannedBenign.json?.message || '', /repeated malicious requests/i);

    // 3. RFC 9116 security.txt and Supabase RLS definitions exist
    const securityTxt = fs.readFileSync(path.join(ROOT, 'public', '.well-known', 'security.txt'), 'utf8');
    assert.match(securityTxt, /Contact:\s*mailto:/i);
    const sqlMigration = fs.readFileSync(path.join(ROOT, 'supabase-admin-security.sql'), 'utf8');
    assert.match(sqlMigration, /ENABLE ROW LEVEL SECURITY/i);
    assert.match(sqlMigration, /must_change_password/i);
});
