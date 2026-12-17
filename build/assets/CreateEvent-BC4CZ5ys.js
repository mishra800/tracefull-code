import{r as e}from"./rolldown-runtime-S-ySWqyJ.js";import{a as t,d as n,h as r,t as i}from"./react-vendor-BAgX-pXp.js";import{t as a}from"./SEO-CEPPL9RL.js";import{r as o}from"./api-B6xHmYfd.js";/* empty css                    */var s=e(r()),c=i();function l(e){return e.toLowerCase().trim().replace(/[^\w\s-]/g,``).replace(/[\s_-]+/g,`-`).replace(/^-+|-+$/g,``)}var u=[{name:`Default`,value:`#111827`},{name:`Gray`,value:`#4b5563`},{name:`Light Gray`,value:`#9ca3af`},{name:`Red`,value:`#dc2626`},{name:`Orange-Red`,value:`#ea580c`},{name:`Orange`,value:`#d44a00`},{name:`Yellow`,value:`#eab308`},{name:`Green`,value:`#16a34a`},{name:`Teal`,value:`#0d9488`},{name:`Blue`,value:`#2563eb`},{name:`Purple`,value:`#7c3aed`},{name:`Pink`,value:`#db2777`},{name:`White`,value:`#ffffff`}],d=[{name:`None`,value:`transparent`},{name:`Light Gray`,value:`#f1f5f9`},{name:`Light Red`,value:`#fee2e2`},{name:`Light Orange`,value:`#ffedd5`},{name:`Light Yellow`,value:`#fef08a`},{name:`Light Green`,value:`#dcfce7`},{name:`Light Teal`,value:`#ccfbf1`},{name:`Light Blue`,value:`#dbeafe`},{name:`Light Purple`,value:`#f3e8ff`},{name:`Light Pink`,value:`#fce7f3`}];function f({id:e,placeholder:t,minHeight:n=140,onChange:r,initialValue:i=``}){let a=(0,s.useRef)(null),[o,l]=(0,s.useState)(!1),[f,p]=(0,s.useState)(!1);(0,s.useEffect)(()=>{a.current&&i&&(a.current.innerHTML=i)},[]);let m=(e,t=null)=>{a.current?.focus(),document.execCommand(e,!1,t),r(a.current?.innerHTML||``)},h=()=>r(a.current?.innerHTML||``),g=e=>{a.current?.focus(),document.execCommand(`formatBlock`,!1,e),r(a.current?.innerHTML||``)},_=()=>{let e=window.getSelection()?.toString()||``,t=window.prompt(`Enter URL:`,`https://`);t&&(a.current?.focus(),e?document.execCommand(`createLink`,!1,t):document.execCommand(`insertHTML`,!1,`<a href="${t}" target="_blank" rel="noopener noreferrer">${t}</a>`),r(a.current?.innerHTML||``))},v=e=>{a.current?.focus(),document.execCommand(`foreColor`,!1,e),r(a.current?.innerHTML||``),l(!1)},y=e=>{a.current?.focus(),e===`transparent`?document.execCommand(`removeFormat`,!1):document.execCommand(`hiliteColor`,!1,e),r(a.current?.innerHTML||``),p(!1)},b=()=>{a.current&&(a.current.innerHTML=``,a.current.focus(),r(``))};return(0,c.jsxs)(`div`,{className:`rich-editor`,children:[(0,c.jsxs)(`div`,{className:`rich-toolbar`,children:[(0,c.jsx)(`button`,{type:`button`,className:`rich-btn rich-btn--h1`,title:`Heading 1`,onMouseDown:e=>{e.preventDefault(),g(`h1`)},children:`H1`}),(0,c.jsx)(`button`,{type:`button`,className:`rich-btn rich-btn--h2`,title:`Heading 2`,onMouseDown:e=>{e.preventDefault(),g(`h2`)},children:`H2`}),(0,c.jsx)(`button`,{type:`button`,className:`rich-btn rich-btn--h3`,title:`Heading 3`,onMouseDown:e=>{e.preventDefault(),g(`h3`)},children:`H3`}),(0,c.jsx)(`div`,{className:`rich-divider`}),(0,c.jsx)(`button`,{type:`button`,className:`rich-btn rich-btn--bold`,title:`Bold`,onMouseDown:e=>{e.preventDefault(),m(`bold`)},children:(0,c.jsx)(`b`,{children:`B`})}),(0,c.jsx)(`button`,{type:`button`,className:`rich-btn rich-btn--italic`,title:`Italic`,onMouseDown:e=>{e.preventDefault(),m(`italic`)},children:(0,c.jsx)(`i`,{children:`I`})}),(0,c.jsx)(`button`,{type:`button`,className:`rich-btn rich-btn--under`,title:`Underline`,onMouseDown:e=>{e.preventDefault(),m(`underline`)},children:(0,c.jsx)(`u`,{children:`U`})}),(0,c.jsx)(`button`,{type:`button`,className:`rich-btn rich-btn--strike`,title:`Strikethrough`,onMouseDown:e=>{e.preventDefault(),m(`strikeThrough`)},children:(0,c.jsx)(`s`,{children:`S`})}),(0,c.jsx)(`div`,{className:`rich-divider`}),(0,c.jsxs)(`div`,{className:`rich-dropdown`,children:[(0,c.jsxs)(`button`,{type:`button`,className:`rich-btn`,title:`Text Color`,onClick:()=>{l(!o),p(!1)},children:[(0,c.jsx)(`span`,{style:{marginRight:`4px`,fontWeight:`bold`,color:`#4b5563`},children:`A`}),` Color`]}),o&&(0,c.jsx)(`div`,{className:`rich-dropdown-menu`,children:u.map(e=>(0,c.jsx)(`button`,{type:`button`,className:`rich-color-swatch`,style:{backgroundColor:e.value},title:e.name,onMouseDown:t=>{t.preventDefault(),v(e.value)}},e.value))})]}),(0,c.jsxs)(`div`,{className:`rich-dropdown`,children:[(0,c.jsxs)(`button`,{type:`button`,className:`rich-btn`,title:`Background Color`,onClick:()=>{p(!f),l(!1)},children:[(0,c.jsx)(`span`,{style:{marginRight:`4px`},children:`🖊`}),` Highlight`]}),f&&(0,c.jsx)(`div`,{className:`rich-dropdown-menu`,children:d.map(e=>(0,c.jsx)(`button`,{type:`button`,className:`rich-color-swatch`,style:{backgroundColor:e.value,border:e.value===`transparent`?`1px dashed #94a3b8`:`1px solid #e2e8f0`},title:e.name,onMouseDown:t=>{t.preventDefault(),y(e.value)}},e.value))})]}),(0,c.jsx)(`button`,{type:`button`,className:`rich-btn`,title:`Insert link`,onMouseDown:e=>{e.preventDefault(),_()},children:`🔗 Link`}),(0,c.jsx)(`div`,{className:`rich-divider`}),(0,c.jsx)(`button`,{type:`button`,className:`rich-btn`,title:`Bullet list`,onMouseDown:e=>{e.preventDefault(),m(`insertUnorderedList`)},children:`• Bullet`}),(0,c.jsx)(`button`,{type:`button`,className:`rich-btn`,title:`Numbered list`,onMouseDown:e=>{e.preventDefault(),m(`insertOrderedList`)},children:`1. Number`}),(0,c.jsx)(`div`,{className:`rich-divider`}),(0,c.jsx)(`button`,{type:`button`,className:`rich-btn rich-btn--clear`,title:`Clear`,onMouseDown:e=>{e.preventDefault(),b()},children:`✕ Clear`})]}),(0,c.jsx)(`div`,{id:e,ref:a,className:`rich-area`,contentEditable:!0,suppressContentEditableWarning:!0,onInput:h,style:{minHeight:n},"data-placeholder":t})]})}function p(){let e=n(),[r,i]=(0,s.useState)(!1),[u,d]=(0,s.useState)(null),[p,h]=(0,s.useState)(null),[g,_]=(0,s.useState)([]),[v,y]=(0,s.useState)([]),[b,x]=(0,s.useState)(``),[S,C]=(0,s.useState)(``),[w,T]=(0,s.useState)(!1),[E,D]=(0,s.useState)(``),[O,k]=(0,s.useState)(``),[A,j]=(0,s.useState)(``),[M,N]=(0,s.useState)(``),[P,F]=(0,s.useState)({title:``,event_date:``,location:``,location_url:``});(0,s.useEffect)(()=>{if(!w&&P.title){let e=l(P.title);C(e),D(e)}},[P.title,w]);let I=e=>{let{name:t,value:n}=e.target;F(e=>({...e,[t]:n}))},L=e=>{let t=l(e.target.value);C(t),D(t),T(!0)},R=e=>{let t=e.target.files[0];t&&(d(t),h(URL.createObjectURL(t)))},z=e=>{let t=Array.from(e.target.files);if(g.length+t.length>6){alert(`You can upload a maximum of 6 gallery images.`);return}_(e=>[...e,...t]),y(e=>[...e,...t.map(e=>URL.createObjectURL(e))])},B=e=>{_(t=>t.filter((t,n)=>n!==e)),y(t=>t.filter((t,n)=>n!==e))};return(0,c.jsxs)(`div`,{className:`create-event-page`,children:[(0,c.jsx)(a,{title:`Create Event | Admin | Trace Network & Engineering`,description:`Create new events, webinars, and workshops for Trace Network & Engineering.`,keywords:`create event, add event, event creation, admin panel, trace network`}),(0,c.jsx)(`style`,{children:m}),(0,c.jsx)(`header`,{className:`create-event-header`,children:(0,c.jsxs)(`div`,{className:`header-content`,children:[(0,c.jsxs)(`div`,{className:`header-left`,children:[(0,c.jsx)(`div`,{className:`page-icon`,children:(0,c.jsx)(`i`,{className:`fas fa-calendar-plus`})}),(0,c.jsxs)(`div`,{className:`page-title-section`,children:[(0,c.jsx)(`h1`,{className:`page-title`,children:`Create New Event`}),(0,c.jsx)(`p`,{className:`page-subtitle`,children:`Schedule and publish a new event`})]})]}),(0,c.jsx)(`div`,{className:`header-actions`,children:(0,c.jsxs)(t,{to:`/admin/events`,className:`btn btn-secondary`,children:[(0,c.jsx)(`i`,{className:`fas fa-arrow-left`}),(0,c.jsx)(`span`,{children:`Back to Events`})]})})]})}),(0,c.jsx)(`main`,{className:`create-event-main`,children:(0,c.jsxs)(`div`,{className:`form-container`,children:[(0,c.jsxs)(`form`,{onSubmit:async t=>{if(t.preventDefault(),!P.title.trim()){alert(`Please enter an event title`);return}try{i(!0);let t=new FormData;t.append(`title`,P.title),t.append(`slug`,S),t.append(`description`,b),t.append(`event_date`,P.event_date),t.append(`location`,P.location),t.append(`location_url`,P.location_url),u&&t.append(`image`,u),g.forEach(e=>t.append(`gallery`,e)),O&&t.append(`meta_title`,O),A&&t.append(`meta_description`,A),M&&t.append(`meta_keywords`,M),await o.create(t),alert(`Event created successfully!`),e(`/admin/events`)}catch(e){console.error(`Error creating event:`,e),alert(`Failed to create event. Please try again.`)}finally{i(!1)}},className:`event-form`,children:[(0,c.jsxs)(`div`,{className:`form-header`,children:[(0,c.jsx)(`div`,{className:`form-icon`,children:(0,c.jsx)(`i`,{className:`fas fa-edit`})}),(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`h2`,{children:`Event Details`}),(0,c.jsx)(`p`,{children:`Fill in the information below to create your event`})]})]}),(0,c.jsxs)(`div`,{className:`form-body`,children:[(0,c.jsxs)(`div`,{className:`form-group`,children:[(0,c.jsxs)(`label`,{htmlFor:`title`,className:`form-label`,children:[(0,c.jsx)(`i`,{className:`fas fa-heading`}),`Event Title *`]}),(0,c.jsx)(`input`,{type:`text`,id:`title`,name:`title`,value:P.title,onChange:I,placeholder:`Enter event title...`,className:`form-input`,required:!0}),(0,c.jsx)(`span`,{className:`form-hint`,children:`Give your event a clear, descriptive title`})]}),(0,c.jsxs)(`div`,{className:`form-group`,children:[(0,c.jsxs)(`label`,{className:`form-label`,children:[(0,c.jsx)(`i`,{className:`fas fa-link`}),`URL Slug`]}),(0,c.jsxs)(`div`,{className:`slug-preview-container`,children:[(0,c.jsxs)(`div`,{className:`slug-preview`,children:[(0,c.jsx)(`span`,{className:`slug-base`,children:`yoursite.com/events/`}),(0,c.jsx)(`span`,{className:`slug-path`,children:E||`your-event-title`})]}),(0,c.jsxs)(`button`,{type:`button`,className:`slug-edit-btn`,onClick:()=>T(!w),children:[(0,c.jsx)(`i`,{className:`fas fa-edit`}),w?`Auto-generate`:`Edit`]})]}),w&&(0,c.jsxs)(`div`,{className:`slug-edit-container`,children:[(0,c.jsx)(`input`,{type:`text`,className:`form-input slug-input`,value:S,onChange:L,placeholder:`custom-url-slug`}),(0,c.jsx)(`span`,{className:`form-hint`,children:`URL-friendly characters only (letters, numbers, hyphens)`})]})]}),(0,c.jsxs)(`div`,{className:`form-group`,children:[(0,c.jsxs)(`label`,{className:`form-label`,children:[(0,c.jsx)(`i`,{className:`fas fa-align-left`}),`Event Description`]}),(0,c.jsx)(f,{id:`event_description`,placeholder:`Describe your event — use H1/H2/H3 for headings, Bold, lists, links...`,minHeight:160,onChange:x}),(0,c.jsx)(`span`,{className:`form-hint`,children:`Provide details about the event`})]}),(0,c.jsxs)(`div`,{className:`form-row`,children:[(0,c.jsxs)(`div`,{className:`form-group`,children:[(0,c.jsxs)(`label`,{htmlFor:`event_date`,className:`form-label`,children:[(0,c.jsx)(`i`,{className:`fas fa-calendar-day`}),`Event Date`]}),(0,c.jsx)(`input`,{type:`date`,id:`event_date`,name:`event_date`,value:P.event_date,onChange:I,className:`form-input`}),(0,c.jsx)(`span`,{className:`form-hint`,children:`When will the event take place?`})]}),(0,c.jsxs)(`div`,{className:`form-group`,children:[(0,c.jsxs)(`label`,{htmlFor:`location`,className:`form-label`,children:[(0,c.jsx)(`i`,{className:`fas fa-map-marker-alt`}),`Location`]}),(0,c.jsx)(`input`,{type:`text`,id:`location`,name:`location`,value:P.location,onChange:I,placeholder:`Event location...`,className:`form-input`}),(0,c.jsx)(`span`,{className:`form-hint`,children:`Where will it be held?`})]})]}),(0,c.jsxs)(`div`,{className:`form-group`,children:[(0,c.jsxs)(`label`,{htmlFor:`location_url`,className:`form-label`,children:[(0,c.jsx)(`i`,{className:`fas fa-map`}),`Location URL`]}),(0,c.jsx)(`input`,{type:`url`,id:`location_url`,name:`location_url`,value:P.location_url,onChange:I,placeholder:`https://maps.google.com/...`,className:`form-input`}),(0,c.jsx)(`span`,{className:`form-hint`,children:`Paste a Google Maps or any location link (optional)`})]}),(0,c.jsxs)(`div`,{className:`form-group`,children:[(0,c.jsxs)(`label`,{htmlFor:`image`,className:`form-label`,children:[(0,c.jsx)(`i`,{className:`fas fa-image`}),`Event Main Image`]}),(0,c.jsx)(`input`,{type:`file`,id:`image`,name:`image`,accept:`image/*`,onChange:R,className:`form-input`,style:{padding:`8px 12px`,cursor:`pointer`}}),(0,c.jsx)(`span`,{className:`form-hint`,children:`Upload a main featured image (JPG, PNG, WebP)`})]}),(0,c.jsxs)(`div`,{className:`form-group`,children:[(0,c.jsxs)(`label`,{htmlFor:`gallery`,className:`form-label`,children:[(0,c.jsx)(`i`,{className:`fas fa-images`}),`Gallery Images (Up to 6)`]}),(0,c.jsx)(`input`,{type:`file`,id:`gallery`,name:`gallery`,accept:`image/*`,multiple:!0,onChange:z,className:`form-input`,style:{padding:`8px 12px`,cursor:`pointer`}}),(0,c.jsx)(`span`,{className:`form-hint`,children:`Upload additional gallery photos (Max 6 total)`}),v.length>0&&(0,c.jsx)(`div`,{className:`gallery-previews`,children:v.map((e,t)=>(0,c.jsxs)(`div`,{className:`gallery-preview-item`,children:[(0,c.jsx)(`img`,{loading:`lazy`,src:e,alt:`Gallery preview ${t+1}`}),(0,c.jsx)(`button`,{type:`button`,className:`gallery-preview-item__remove`,onClick:()=>B(t),children:`✕`})]},t))})]}),p&&(0,c.jsxs)(`div`,{className:`image-preview-section`,children:[(0,c.jsxs)(`label`,{className:`form-label`,children:[(0,c.jsx)(`i`,{className:`fas fa-eye`}),`Image Preview`]}),(0,c.jsx)(`div`,{className:`image-preview`,children:(0,c.jsx)(`img`,{loading:`lazy`,src:p,alt:`Event preview`})})]}),(0,c.jsxs)(`div`,{className:`form-group event-meta-section`,children:[(0,c.jsxs)(`div`,{className:`event-meta-heading`,children:[(0,c.jsx)(`span`,{children:`🔍`}),(0,c.jsx)(`span`,{children:`SEO & Meta Tags`})]}),(0,c.jsxs)(`label`,{htmlFor:`meta_title`,className:`form-label`,style:{marginTop:`4px`},children:[(0,c.jsx)(`i`,{className:`fas fa-tag`}),`Meta Title`]}),(0,c.jsx)(`input`,{type:`text`,id:`meta_title`,className:`form-input`,placeholder:`SEO title for browser tab and search results (50–60 chars recommended)`,value:O,onChange:e=>k(e.target.value),maxLength:120}),(0,c.jsxs)(`span`,{className:`form-hint`,children:[O.length,`/120 characters`]}),(0,c.jsxs)(`label`,{htmlFor:`meta_description`,className:`form-label`,style:{marginTop:`14px`},children:[(0,c.jsx)(`i`,{className:`fas fa-align-left`}),`Meta Description`]}),(0,c.jsx)(`textarea`,{id:`meta_description`,className:`form-input form-textarea`,placeholder:`Brief summary for search engines (150–160 chars recommended)`,value:A,onChange:e=>j(e.target.value),maxLength:320,rows:3}),(0,c.jsxs)(`span`,{className:`form-hint`,children:[A.length,`/320 characters`]}),(0,c.jsxs)(`label`,{htmlFor:`meta_keywords`,className:`form-label`,style:{marginTop:`14px`},children:[(0,c.jsx)(`i`,{className:`fas fa-key`}),`Meta Keywords`]}),(0,c.jsx)(`input`,{type:`text`,id:`meta_keywords`,className:`form-input`,placeholder:`keyword1, keyword2, keyword3 (comma-separated)`,value:M,onChange:e=>N(e.target.value)}),(0,c.jsx)(`span`,{className:`form-hint`,children:`Separate keywords with commas`})]})]}),(0,c.jsxs)(`div`,{className:`form-footer`,children:[(0,c.jsxs)(`button`,{type:`button`,onClick:()=>e(`/admin/events`),className:`btn btn-cancel`,disabled:r,children:[(0,c.jsx)(`i`,{className:`fas fa-times`}),(0,c.jsx)(`span`,{children:`Cancel`})]}),(0,c.jsx)(`button`,{type:`submit`,className:`btn btn-submit`,disabled:r,children:r?(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(`i`,{className:`fas fa-spinner fa-spin`}),(0,c.jsx)(`span`,{children:`Creating...`})]}):(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(`i`,{className:`fas fa-check`}),(0,c.jsx)(`span`,{children:`Create Event`})]})})]})]}),(0,c.jsxs)(`div`,{className:`info-card`,children:[(0,c.jsxs)(`div`,{className:`info-header`,children:[(0,c.jsx)(`i`,{className:`fas fa-info-circle`}),(0,c.jsx)(`h3`,{children:`Quick Tips`})]}),(0,c.jsxs)(`ul`,{className:`info-list`,children:[(0,c.jsxs)(`li`,{children:[(0,c.jsx)(`i`,{className:`fas fa-check-circle`}),(0,c.jsx)(`span`,{children:`Use H1/H2/H3 in the description for structure`})]}),(0,c.jsxs)(`li`,{children:[(0,c.jsx)(`i`,{className:`fas fa-check-circle`}),(0,c.jsx)(`span`,{children:`Use a clear, descriptive title`})]}),(0,c.jsxs)(`li`,{children:[(0,c.jsx)(`i`,{className:`fas fa-check-circle`}),(0,c.jsx)(`span`,{children:`Include event date and location`})]}),(0,c.jsxs)(`li`,{children:[(0,c.jsx)(`i`,{className:`fas fa-check-circle`}),(0,c.jsx)(`span`,{children:`Add a Google Maps URL for easy navigation`})]}),(0,c.jsxs)(`li`,{children:[(0,c.jsx)(`i`,{className:`fas fa-check-circle`}),(0,c.jsx)(`span`,{children:`Fill in Meta Tags for better SEO`})]}),(0,c.jsxs)(`li`,{children:[(0,c.jsx)(`i`,{className:`fas fa-check-circle`}),(0,c.jsx)(`span`,{children:`Add a high-quality image`})]})]})]})]})})]})}var m=`
.rich-editor {
    border: 2px solid #e2e8f0;
    border-radius: 10px;
    overflow: hidden;
    background: #fff;
    transition: border-color .18s, box-shadow .18s;
}
.rich-editor:focus-within {
    border-color: #f093fb;
    box-shadow: 0 0 0 3px rgba(240,147,251,.1);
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
.rich-btn:hover  { background: #f3f4f6; border-color: #d1d5db; }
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

.rich-divider { width: 1px; height: 20px; background: #e5e7eb; margin: 0 2px; }
.rich-area {
    padding: 12px 14px;
    font-size: 14px;
    line-height: 1.75;
    color: #111827;
    outline: none;
    font-family: inherit;
    overflow-y: auto;
}
.rich-area:empty::before { content: attr(data-placeholder); color: #9ca3af; pointer-events: none; }
.rich-area b, .rich-area strong { font-weight: 700; }
.rich-area i, .rich-area em     { font-style: italic; }
.rich-area u                    { text-decoration: underline; }
.rich-area s                    { text-decoration: line-through; }
.rich-area a                    { color: #f5576c; text-decoration: underline; }
.rich-area ul                   { padding-left: 22px; margin: 6px 0; list-style: disc; }
.rich-area ol                   { padding-left: 22px; margin: 6px 0; list-style: decimal; }
.rich-area li                   { margin-bottom: 3px; }
.rich-area mark                 { background: #fef08a; padding: 0 2px; border-radius: 2px; }
.rich-area h1                   { font-size: 1.8em; font-weight: 800; margin: 10px 0 6px; }
.rich-area h2                   { font-size: 1.4em; font-weight: 700; margin: 8px 0 5px; }
.rich-area h3                   { font-size: 1.15em; font-weight: 600; margin: 6px 0 4px; }

/* Meta section */
.event-meta-section {
    background: #f8faff;
    border: 1px solid #dbeafe;
    border-radius: 12px;
    padding: 18px 16px 14px;
}
.event-meta-heading {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 15px;
    font-weight: 700;
    color: #1e3a5f;
    margin-bottom: 14px;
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