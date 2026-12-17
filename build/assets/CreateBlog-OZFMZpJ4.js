import{r as e}from"./rolldown-runtime-S-ySWqyJ.js";import{a as t,d as n,h as r,t as i}from"./react-vendor-BAgX-pXp.js";import{t as a}from"./SEO-CEPPL9RL.js";import{n as o}from"./api-B6xHmYfd.js";var s=e(r()),c=i();function l(e){return e.toLowerCase().trim().replace(/[^\w\s-]/g,``).replace(/[\s_-]+/g,`-`).replace(/^-+|-+$/g,``)}var u=[{name:`Default`,value:`#111827`},{name:`Gray`,value:`#4b5563`},{name:`Light Gray`,value:`#9ca3af`},{name:`Red`,value:`#dc2626`},{name:`Orange-Red`,value:`#ea580c`},{name:`Orange`,value:`#d44a00`},{name:`Yellow`,value:`#eab308`},{name:`Green`,value:`#16a34a`},{name:`Teal`,value:`#0d9488`},{name:`Blue`,value:`#2563eb`},{name:`Purple`,value:`#7c3aed`},{name:`Pink`,value:`#db2777`},{name:`White`,value:`#ffffff`}],d=[{name:`None`,value:`transparent`},{name:`Light Gray`,value:`#f1f5f9`},{name:`Light Red`,value:`#fee2e2`},{name:`Light Orange`,value:`#ffedd5`},{name:`Light Yellow`,value:`#fef08a`},{name:`Light Green`,value:`#dcfce7`},{name:`Light Teal`,value:`#ccfbf1`},{name:`Light Blue`,value:`#dbeafe`},{name:`Light Purple`,value:`#f3e8ff`},{name:`Light Pink`,value:`#fce7f3`}];function f({id:e,placeholder:t,minHeight:n=140,onChange:r,initialValue:i=``}){let a=(0,s.useRef)(null),[o,l]=(0,s.useState)(!1),[f,p]=(0,s.useState)(!1);(0,s.useEffect)(()=>{a.current&&i&&(a.current.innerHTML=i)},[]);let m=(e,t=null)=>{a.current?.focus(),document.execCommand(e,!1,t),r(a.current?.innerHTML||``)},h=()=>{r(a.current?.innerHTML||``)},g=e=>{a.current?.focus(),document.execCommand(`formatBlock`,!1,e),r(a.current?.innerHTML||``)},_=()=>{let e=window.getSelection()?.toString()||``,t=window.prompt(`Enter URL:`,`https://`);t&&(a.current?.focus(),e?document.execCommand(`createLink`,!1,t):document.execCommand(`insertHTML`,!1,`<a href="${t}" target="_blank" rel="noopener noreferrer">${t}</a>`),r(a.current?.innerHTML||``))},v=e=>{a.current?.focus(),document.execCommand(`foreColor`,!1,e),r(a.current?.innerHTML||``),l(!1)},y=e=>{a.current?.focus(),e===`transparent`?document.execCommand(`removeFormat`,!1):document.execCommand(`hiliteColor`,!1,e),r(a.current?.innerHTML||``),p(!1)},b=()=>m(`insertUnorderedList`),x=()=>m(`insertOrderedList`),S=()=>{a.current&&(a.current.innerHTML=``,a.current.focus(),r(``))};return(0,c.jsxs)(`div`,{className:`rich-editor`,children:[(0,c.jsxs)(`div`,{className:`rich-toolbar`,children:[(0,c.jsx)(`button`,{type:`button`,className:`rich-btn rich-btn--h1`,title:`Heading 1`,onMouseDown:e=>{e.preventDefault(),g(`h1`)},children:`H1`}),(0,c.jsx)(`button`,{type:`button`,className:`rich-btn rich-btn--h2`,title:`Heading 2`,onMouseDown:e=>{e.preventDefault(),g(`h2`)},children:`H2`}),(0,c.jsx)(`button`,{type:`button`,className:`rich-btn rich-btn--h3`,title:`Heading 3`,onMouseDown:e=>{e.preventDefault(),g(`h3`)},children:`H3`}),(0,c.jsx)(`div`,{className:`rich-divider`}),(0,c.jsx)(`button`,{type:`button`,className:`rich-btn rich-btn--bold`,title:`Bold (Ctrl+B)`,onMouseDown:e=>{e.preventDefault(),m(`bold`)},children:(0,c.jsx)(`b`,{children:`B`})}),(0,c.jsx)(`button`,{type:`button`,className:`rich-btn rich-btn--italic`,title:`Italic (Ctrl+I)`,onMouseDown:e=>{e.preventDefault(),m(`italic`)},children:(0,c.jsx)(`i`,{children:`I`})}),(0,c.jsx)(`button`,{type:`button`,className:`rich-btn rich-btn--under`,title:`Underline (Ctrl+U)`,onMouseDown:e=>{e.preventDefault(),m(`underline`)},children:(0,c.jsx)(`u`,{children:`U`})}),(0,c.jsx)(`button`,{type:`button`,className:`rich-btn rich-btn--strike`,title:`Strikethrough`,onMouseDown:e=>{e.preventDefault(),m(`strikeThrough`)},children:(0,c.jsx)(`s`,{children:`S`})}),(0,c.jsx)(`div`,{className:`rich-divider`}),(0,c.jsxs)(`div`,{className:`rich-dropdown`,children:[(0,c.jsxs)(`button`,{type:`button`,className:`rich-btn`,title:`Text Color`,onClick:()=>{l(!o),p(!1)},children:[(0,c.jsx)(`span`,{style:{marginRight:`4px`,fontWeight:`bold`,color:`#4b5563`},children:`A`}),` Color`]}),o&&(0,c.jsx)(`div`,{className:`rich-dropdown-menu`,children:u.map(e=>(0,c.jsx)(`button`,{type:`button`,className:`rich-color-swatch`,style:{backgroundColor:e.value},title:e.name,onMouseDown:t=>{t.preventDefault(),v(e.value)}},e.value))})]}),(0,c.jsxs)(`div`,{className:`rich-dropdown`,children:[(0,c.jsxs)(`button`,{type:`button`,className:`rich-btn`,title:`Background Color`,onClick:()=>{p(!f),l(!1)},children:[(0,c.jsx)(`span`,{style:{marginRight:`4px`},children:`🖊`}),` Highlight`]}),f&&(0,c.jsx)(`div`,{className:`rich-dropdown-menu`,children:d.map(e=>(0,c.jsx)(`button`,{type:`button`,className:`rich-color-swatch`,style:{backgroundColor:e.value,border:e.value===`transparent`?`1px dashed #94a3b8`:`1px solid #e2e8f0`},title:e.name,onMouseDown:t=>{t.preventDefault(),y(e.value)}},e.value))})]}),(0,c.jsx)(`button`,{type:`button`,className:`rich-btn`,title:`Insert link`,onMouseDown:e=>{e.preventDefault(),_()},children:`🔗 Link`}),(0,c.jsx)(`div`,{className:`rich-divider`}),(0,c.jsx)(`button`,{type:`button`,className:`rich-btn`,title:`Bullet list`,onMouseDown:e=>{e.preventDefault(),b()},children:`• Bullet`}),(0,c.jsx)(`button`,{type:`button`,className:`rich-btn`,title:`Numbered list`,onMouseDown:e=>{e.preventDefault(),x()},children:`1. Number`}),(0,c.jsx)(`div`,{className:`rich-divider`}),(0,c.jsx)(`button`,{type:`button`,className:`rich-btn rich-btn--clear`,title:`Clear content`,onMouseDown:e=>{e.preventDefault(),S()},children:`✕ Clear`})]}),(0,c.jsx)(`div`,{id:e,ref:a,className:`rich-area`,contentEditable:!0,suppressContentEditableWarning:!0,onInput:h,style:{minHeight:n},"data-placeholder":t})]})}function p(){let[e,r]=(0,s.useState)(``),[i,u]=(0,s.useState)(``),[d,p]=(0,s.useState)(!1),[h,g]=(0,s.useState)(``),[_,v]=(0,s.useState)(``),[y,b]=(0,s.useState)(``),[x,S]=(0,s.useState)(``),[C,w]=(0,s.useState)(``),[T,E]=(0,s.useState)(null),[D,O]=(0,s.useState)(``),[k,A]=(0,s.useState)(``),[j,M]=(0,s.useState)([]),[N,P]=(0,s.useState)([]),[F,I]=(0,s.useState)(``),[L,R]=(0,s.useState)(``),[z,B]=(0,s.useState)(``),[V,H]=(0,s.useState)(!1),U=n();(0,s.useEffect)(()=>{if(!d&&e){let t=l(e);u(t),g(t)}},[e,d]);let W=e=>{let t=l(e.target.value);u(t),g(t),p(!0)},G=e=>{let t=Array.from(e.target.files);if(j.length+t.length>6){alert(`You can upload a maximum of 6 gallery images.`);return}M(e=>[...e,...t]);let n=t.map(e=>URL.createObjectURL(e));P(e=>[...e,...n])},K=e=>{M(t=>t.filter((t,n)=>n!==e)),P(t=>t.filter((t,n)=>n!==e))};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Create Blog | Admin Dashboard | Trace Network`,description:`Create new blog posts and articles for Trace Network & Engineering website.`,keywords:`create blog, add article, blog creation, trace network blog admin`,robots:`noindex, nofollow`}),(0,c.jsx)(`style`,{children:m}),(0,c.jsx)(`div`,{className:`blog-page`,children:(0,c.jsxs)(`div`,{className:`blog-card`,children:[(0,c.jsx)(`h1`,{className:`blog-card__title`,children:`Create Blog Post`}),(0,c.jsxs)(`form`,{onSubmit:async t=>{t.preventDefault();let n=y.replace(/<[^>]*>/g,``).trim();if(!e.trim()||!n){alert(`Title and Main Content are required.`);return}H(!0);try{let t=[y,x,C].map(e=>e.trim()).filter(Boolean).join(`<hr/>`),n=new FormData;n.append(`title`,e),n.append(`slug`,i),n.append(`content`,t),_&&n.append(`author`,_),T?n.append(`image1`,T):D&&n.append(`image1_url`,D),k&&n.append(`hero_image_link`,k),j.length>0&&j.forEach(e=>{n.append(`gallery`,e)}),F&&n.append(`meta_title`,F),L&&n.append(`meta_description`,L),z&&n.append(`meta_keywords`,z),await o.create(n),U(`/admin/blogs`)}catch(e){console.error(`Error creating blog:`,e),alert(`Failed to create blog. Please try again.`)}finally{H(!1)}},className:`blog-form`,children:[(0,c.jsxs)(`div`,{className:`blog-form__group`,children:[(0,c.jsx)(`label`,{className:`blog-form__label`,htmlFor:`title`,children:`Blog Title *`}),(0,c.jsx)(`input`,{type:`text`,id:`title`,className:`blog-form__input`,placeholder:`Enter your blog title`,value:e,onChange:e=>r(e.target.value),required:!0})]}),(0,c.jsxs)(`div`,{className:`blog-form__group`,children:[(0,c.jsx)(`label`,{className:`blog-form__label`,children:`URL Slug`}),(0,c.jsxs)(`div`,{className:`slug-preview-container`,children:[(0,c.jsxs)(`div`,{className:`slug-preview`,children:[(0,c.jsx)(`span`,{className:`slug-base`,children:`yoursite.com/blog/`}),(0,c.jsx)(`span`,{className:`slug-path`,children:h||`your-blog-title`})]}),(0,c.jsxs)(`button`,{type:`button`,className:`slug-edit-btn`,onClick:()=>p(!d),children:[(0,c.jsx)(`i`,{className:`fas fa-edit`}),d?`Auto-generate`:`Edit`]})]}),d&&(0,c.jsxs)(`div`,{className:`slug-edit-container`,children:[(0,c.jsx)(`input`,{type:`text`,className:`blog-form__input slug-input`,value:i,onChange:W,placeholder:`custom-url-slug`}),(0,c.jsx)(`p`,{className:`blog-form__hint`,children:`URL-friendly characters only (letters, numbers, hyphens)`})]})]}),(0,c.jsxs)(`div`,{className:`blog-form__group`,children:[(0,c.jsx)(`label`,{className:`blog-form__label`,htmlFor:`author`,children:`Author Name`}),(0,c.jsx)(`input`,{type:`text`,id:`author`,className:`blog-form__input`,placeholder:`Enter author name`,value:_,onChange:e=>v(e.target.value)})]}),(0,c.jsxs)(`div`,{className:`blog-form__group`,children:[(0,c.jsx)(`label`,{className:`blog-form__label`,children:`Hero Image`}),(0,c.jsx)(`input`,{type:`file`,className:`blog-form__file`,accept:`image/*`,onChange:e=>E(e.target.files[0])}),(0,c.jsx)(`p`,{className:`blog-form__hint`,children:`Or paste an image URL`}),(0,c.jsx)(`input`,{type:`url`,className:`blog-form__input`,placeholder:`https://example.com/image.jpg`,value:D,onChange:e=>O(e.target.value)}),(0,c.jsx)(`p`,{className:`blog-form__hint`,children:`Optional link when user clicks on hero image`}),(0,c.jsx)(`input`,{type:`url`,className:`blog-form__input`,placeholder:`https://example.com`,value:k,onChange:e=>A(e.target.value)})]}),(0,c.jsxs)(`div`,{className:`blog-form__group`,children:[(0,c.jsxs)(`label`,{className:`blog-form__label`,children:[(0,c.jsx)(`i`,{className:`fas fa-images`,style:{marginRight:`8px`,color:`#ff7a00`}}),`Gallery Images (Up to 6)`]}),(0,c.jsx)(`input`,{type:`file`,className:`blog-form__file`,accept:`image/*`,multiple:!0,onChange:G}),(0,c.jsx)(`span`,{className:`blog-form__hint`,children:`Upload additional photos for a gallery preview (Maximum 6)`}),N.length>0&&(0,c.jsx)(`div`,{className:`gallery-previews`,children:N.map((e,t)=>(0,c.jsxs)(`div`,{className:`gallery-preview-item`,children:[(0,c.jsx)(`img`,{loading:`lazy`,src:e,alt:`Gallery preview ${t+1}`}),(0,c.jsx)(`button`,{type:`button`,className:`gallery-preview-item__remove`,onClick:()=>K(t),children:`✕`})]},t))})]}),(0,c.jsxs)(`div`,{className:`blog-form__group`,children:[(0,c.jsx)(`label`,{className:`blog-form__label`,children:`Main Content *`}),(0,c.jsx)(f,{id:`main_content`,placeholder:`Write the main body of your blog here...`,minHeight:180,onChange:b})]}),(0,c.jsxs)(`div`,{className:`blog-form__group`,children:[(0,c.jsx)(`label`,{className:`blog-form__label`,children:`Sub-section Content`}),(0,c.jsx)(f,{id:`section1_content`,placeholder:`Use this for a sub-section, key points, or case study.`,minHeight:140,onChange:S})]}),(0,c.jsxs)(`div`,{className:`blog-form__group`,children:[(0,c.jsx)(`label`,{className:`blog-form__label`,children:`Bottom Section Content`}),(0,c.jsx)(f,{id:`bottom_content`,placeholder:`Perfect for conclusion, CTA, or summary.`,minHeight:120,onChange:w})]}),(0,c.jsxs)(`div`,{className:`blog-form__group blog-form__group--meta`,children:[(0,c.jsxs)(`div`,{className:`blog-form__meta-heading`,children:[(0,c.jsx)(`span`,{className:`blog-form__meta-icon`,children:`🔍`}),(0,c.jsx)(`span`,{children:`SEO & Meta Tags`})]}),(0,c.jsx)(`label`,{className:`blog-form__label`,htmlFor:`meta_title`,children:`Meta Title`}),(0,c.jsx)(`input`,{type:`text`,id:`meta_title`,className:`blog-form__input`,placeholder:`SEO title shown in browser tab and search results (50–60 chars recommended)`,value:F,onChange:e=>I(e.target.value),maxLength:120}),(0,c.jsxs)(`p`,{className:`blog-form__hint`,children:[F.length,`/120 characters`]}),(0,c.jsx)(`label`,{className:`blog-form__label`,htmlFor:`meta_description`,style:{marginTop:`10px`},children:`Meta Description`}),(0,c.jsx)(`textarea`,{id:`meta_description`,className:`blog-form__input blog-form__textarea`,placeholder:`Brief page summary for search engines (150–160 chars recommended)`,value:L,onChange:e=>R(e.target.value),maxLength:320,rows:3}),(0,c.jsxs)(`p`,{className:`blog-form__hint`,children:[L.length,`/320 characters`]}),(0,c.jsx)(`label`,{className:`blog-form__label`,htmlFor:`meta_keywords`,style:{marginTop:`10px`},children:`Meta Keywords`}),(0,c.jsx)(`input`,{type:`text`,id:`meta_keywords`,className:`blog-form__input`,placeholder:`keyword1, keyword2, keyword3 (comma-separated)`,value:z,onChange:e=>B(e.target.value)}),(0,c.jsx)(`p`,{className:`blog-form__hint`,children:`Separate keywords with commas`})]}),(0,c.jsxs)(`div`,{className:`blog-form__actions`,children:[(0,c.jsx)(t,{to:`/admin/blogs`,className:`blog-btn blog-btn-secondary`,children:`Cancel`}),(0,c.jsx)(`button`,{type:`submit`,className:`blog-btn`,disabled:V,children:V?`Creating...`:`Create Post`})]})]})]})})]})}var m=`
*, *::before, *::after { box-sizing: border-box; }

.blog-page {
    max-width: 960px;
    margin: 32px auto;
    padding: 0 16px;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    background-color: #f1f5f9;
    min-height: 100vh;
}

.blog-card {
    background: #fff;
    border-radius: 18px;
    box-shadow: 0 18px 40px rgba(15,23,42,.08);
    padding: 32px 28px 28px;
}

.blog-card__title {
    font-size: 28px;
    font-weight: 600;
    text-align: center;
    margin: 0 0 24px;
}

.blog-form { display: flex; flex-direction: column; gap: 20px; }

.blog-form__group { display: flex; flex-direction: column; gap: 8px; }

.blog-form__label { font-size: 14px; font-weight: 600; color: #111827; }

.blog-form__input {
    width: 100%;
    border-radius: 10px;
    border: 1px solid #d1d5db;
    padding: 10px 12px;
    font-size: 14px;
    outline: none;
    background: #f9fafb;
    transition: border-color .18s, box-shadow .18s, background .18s;
}
.blog-form__input:focus {
    border-color: #d44a00;
    box-shadow: 0 0 0 1px rgba(212,74,0,.15);
    background: #fff;
}

.blog-form__file {
    display: block;
    width: 100%;
    border-radius: 10px;
    border: 1px dashed #cbd5e1;
    padding: 10px 12px;
    font-size: 14px;
    background: #f9fafb;
}

.blog-form__hint { font-size: 12px; color: #6b7280; margin: 0; }

/* ── Rich Editor ── */
.rich-editor {
    border: 1px solid #d1d5db;
    border-radius: 10px;
    overflow: hidden;
    background: #fff;
    transition: border-color .18s, box-shadow .18s;
}
.rich-editor:focus-within {
    border-color: #d44a00;
    box-shadow: 0 0 0 1px rgba(212,74,0,.15);
}

.rich-toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px;
    padding: 8px 10px;
    background: #f8fafc;
    border-bottom: 1px solid #e5e7eb;
}

.rich-btn {
    border: 1px solid #e5e7eb;
    background: #fff;
    padding: 4px 10px;
    border-radius: 6px;
    font-size: 13px;
    cursor: pointer;
    line-height: 1.4;
    transition: background .15s, border-color .15s;
    white-space: nowrap;
}
.rich-btn:hover { background: #f3f4f6; border-color: #d1d5db; }
.rich-btn:active { background: #e5e7eb; }

.rich-btn--bold   { font-weight: 700; min-width: 30px; text-align: center; }
.rich-btn--italic { font-style: italic; min-width: 30px; text-align: center; }
.rich-btn--under  { text-decoration: underline; min-width: 30px; text-align: center; }
.rich-btn--strike { text-decoration: line-through; min-width: 30px; text-align: center; }
.rich-btn--hl     { background: #fef9c3; border-color: #fde047; }
.rich-btn--hl:hover { background: #fef08a; }
.rich-btn--clear  { color: #6b7280; font-size: 12px; }
.rich-btn--h1     { font-weight: 800; font-size: 13px; min-width: 30px; text-align: center; color: #1a1a2e; }
.rich-btn--h2     { font-weight: 700; font-size: 12px; min-width: 30px; text-align: center; color: #333; }
.rich-btn--h3     { font-weight: 600; font-size: 12px; min-width: 30px; text-align: center; color: #555; }

/* ── Color Palette Dropdowns ── */
.rich-dropdown {
    position: relative;
    display: inline-block;
}

.rich-dropdown-menu {
    position: absolute;
    top: 100%;
    left: 0;
    z-index: 100;
    background: #fff;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    padding: 8px;
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1);
    display: flex;
    gap: 6px;
    margin-top: 4px;
    width: max-content;
}

.rich-color-swatch {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    border: 1px solid #cbd5e1;
    cursor: pointer;
    padding: 0;
    transition: transform 0.1s ease;
}

.rich-color-swatch:hover {
    transform: scale(1.2);
}

.rich-divider {
    width: 1px;
    height: 20px;
    background: #e5e7eb;
    margin: 0 2px;
}

.rich-area {
    padding: 12px 14px;
    font-size: 14px;
    line-height: 1.75;
    color: #111827;
    outline: none;
    font-family: inherit;
    overflow-y: auto;
}

/* Placeholder via data attribute */
.rich-area:empty::before {
    content: attr(data-placeholder);
    color: #9ca3af;
    pointer-events: none;
}

/* Content styles inside editor */
.rich-area b, .rich-area strong { font-weight: 700; }
.rich-area i, .rich-area em     { font-style: italic; }
.rich-area u                    { text-decoration: underline; }
.rich-area s                    { text-decoration: line-through; }
.rich-area a                    { color: #d44a00; text-decoration: underline; }
.rich-area ul                   { padding-left: 22px; margin: 6px 0; list-style: disc; }
.rich-area ol                   { padding-left: 22px; margin: 6px 0; list-style: decimal; }
.rich-area li                   { margin-bottom: 3px; }
.rich-area mark                 { background: #fef08a; padding: 0 2px; border-radius: 2px; }
.rich-area h1                   { font-size: 1.8em; font-weight: 800; margin: 10px 0 6px; color: #000000 !important; }
.rich-area h2                   { font-size: 1.4em; font-weight: 700; margin: 8px 0 5px; color: #000000 !important; }
.rich-area h3                   { font-size: 1.15em; font-weight: 600; margin: 6px 0 4px; color: #000000 !important; }

/* ── Meta Section ── */
.blog-form__group--meta {
    background: #f8faff;
    border: 1px solid #dbeafe;
    border-radius: 12px;
    padding: 18px 16px 14px;
}
.blog-form__meta-heading {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 15px;
    font-weight: 700;
    color: #1e3a5f;
    margin-bottom: 14px;
}
.blog-form__meta-icon { font-size: 18px; }
.blog-form__textarea {
    resize: vertical;
    min-height: 70px;
    line-height: 1.5;
    font-family: inherit;
}

/* Actions */
.blog-form__actions {
    display: flex;
    justify-content: center;
    gap: 10px;
    margin-top: 8px;
}

.blog-btn {
    min-width: 180px;
    padding: 10px 24px;
    border-radius: 999px;
    border: none;
    background: #d44a00;
    color: #fff;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    text-decoration: none;
    display: inline-block;
    text-align: center;
    transition: background .3s;
}
.blog-btn:hover:not(:disabled) { background: #b73e00; }
.blog-btn:disabled { background: #999; cursor: not-allowed; }
.blog-btn-secondary { background: #6b7280; }
.blog-btn-secondary:hover:not(:disabled) { background: #4b5563; }

@media (max-width: 992px) {
    .blog-page { margin: 24px auto; }
    .blog-card { padding: 24px 20px 22px; border-radius: 16px; }
    .blog-card__title { font-size: 24px; }
}
@media (max-width: 600px) {
    .blog-page { margin: 16px auto; padding: 0 10px; }
    .blog-card { padding: 18px 14px; border-radius: 14px; }
    .blog-card__title { font-size: 20px; margin-bottom: 18px; }
    .blog-form__input, .blog-form__file { font-size: 13px; padding: 8px 10px; }
    .rich-btn { padding: 3px 8px; font-size: 11px; }
    .blog-btn { width: 100%; min-width: 0; }
    .blog-form__actions { flex-direction: column; }
}
.gallery-previews {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 10px;
}
.gallery-preview-item {
    position: relative;
    width: 100px;
    height: 100px;
    border-radius: 8px;
    overflow: hidden;
    border: 1px solid #cbd5e1;
}
.gallery-preview-item img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}
.gallery-preview-item__remove {
    position: absolute;
    top: 4px;
    right: 4px;
    background: rgba(239, 68, 68, 0.9);
    color: white;
    border: none;
    border-radius: 50%;
    width: 20px;
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    font-size: 11px;
    line-height: 1;
    padding: 0;
}

/* ── Slug Preview Styles ── */
.slug-preview-container {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-top: 6px;
}

.slug-preview {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    padding: 8px 12px;
    font-family: 'Courier New', monospace;
    font-size: 13px;
    color: #475569;
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.slug-base {
    color: #94a3b8;
    font-weight: 500;
}

.slug-path {
    color: #0f172a;
    font-weight: 600;
}

.slug-edit-btn {
    background: #f59e0b;
    color: white;
    border: none;
    border-radius: 6px;
    padding: 6px 12px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 4px;
    transition: background-color 0.2s;
    white-space: nowrap;
}

.slug-edit-btn:hover {
    background: #d97706;
}

.slug-edit-btn i {
    font-size: 11px;
}

.slug-edit-container {
    margin-top: 8px;
}

.slug-input {
    font-family: 'Courier New', monospace !important;
    font-size: 13px !important;
}
`;export{p as default};