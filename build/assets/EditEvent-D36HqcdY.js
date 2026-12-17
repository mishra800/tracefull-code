import{r as e}from"./rolldown-runtime-S-ySWqyJ.js";import{a as t,d as n,f as r,h as i,t as a}from"./react-vendor-BAgX-pXp.js";import{t as o}from"./SEO-CEPPL9RL.js";import{r as s}from"./api-B6xHmYfd.js";/* empty css                    */var c=e(i()),l=a(),u=`https://trace-backened-code.onrender.com/api`,d=u.startsWith(`http`)?u.replace(/\/api$/,``):``;function f(e){return e.toLowerCase().trim().replace(/[^\w\s-]/g,``).replace(/[\s_-]+/g,`-`).replace(/^-+|-+$/g,``)}var p=[{name:`Default`,value:`#111827`},{name:`Gray`,value:`#4b5563`},{name:`Light Gray`,value:`#9ca3af`},{name:`Red`,value:`#dc2626`},{name:`Orange-Red`,value:`#ea580c`},{name:`Orange`,value:`#d44a00`},{name:`Yellow`,value:`#eab308`},{name:`Green`,value:`#16a34a`},{name:`Teal`,value:`#0d9488`},{name:`Blue`,value:`#2563eb`},{name:`Purple`,value:`#7c3aed`},{name:`Pink`,value:`#db2777`},{name:`White`,value:`#ffffff`}],m=[{name:`None`,value:`transparent`},{name:`Light Gray`,value:`#f1f5f9`},{name:`Light Red`,value:`#fee2e2`},{name:`Light Orange`,value:`#ffedd5`},{name:`Light Yellow`,value:`#fef08a`},{name:`Light Green`,value:`#dcfce7`},{name:`Light Teal`,value:`#ccfbf1`},{name:`Light Blue`,value:`#dbeafe`},{name:`Light Purple`,value:`#f3e8ff`},{name:`Light Pink`,value:`#fce7f3`}];function h({id:e,placeholder:t,minHeight:n=140,onChange:r,initialValue:i=``}){let a=(0,c.useRef)(null),o=(0,c.useRef)(!1),[s,u]=(0,c.useState)(!1),[d,f]=(0,c.useState)(!1);(0,c.useEffect)(()=>{a.current&&i&&!o.current&&(a.current.innerHTML=i,o.current=!0)},[i]);let h=(e,t=null)=>{a.current?.focus(),document.execCommand(e,!1,t),r(a.current?.innerHTML||``)},g=()=>r(a.current?.innerHTML||``),_=e=>{a.current?.focus(),document.execCommand(`formatBlock`,!1,e),r(a.current?.innerHTML||``)},v=()=>{let e=window.getSelection()?.toString()||``,t=window.prompt(`Enter URL:`,`https://`);t&&(a.current?.focus(),e?document.execCommand(`createLink`,!1,t):document.execCommand(`insertHTML`,!1,`<a href="${t}" target="_blank" rel="noopener noreferrer">${t}</a>`),r(a.current?.innerHTML||``))},y=e=>{a.current?.focus(),document.execCommand(`foreColor`,!1,e),r(a.current?.innerHTML||``),u(!1)},b=e=>{a.current?.focus(),e===`transparent`?document.execCommand(`removeFormat`,!1):document.execCommand(`hiliteColor`,!1,e),r(a.current?.innerHTML||``),f(!1)},x=()=>{a.current&&(a.current.innerHTML=``,a.current.focus(),r(``))};return(0,l.jsxs)(`div`,{className:`rich-editor`,children:[(0,l.jsxs)(`div`,{className:`rich-toolbar`,children:[(0,l.jsx)(`button`,{type:`button`,className:`rich-btn rich-btn--h1`,title:`Heading 1`,onMouseDown:e=>{e.preventDefault(),_(`h1`)},children:`H1`}),(0,l.jsx)(`button`,{type:`button`,className:`rich-btn rich-btn--h2`,title:`Heading 2`,onMouseDown:e=>{e.preventDefault(),_(`h2`)},children:`H2`}),(0,l.jsx)(`button`,{type:`button`,className:`rich-btn rich-btn--h3`,title:`Heading 3`,onMouseDown:e=>{e.preventDefault(),_(`h3`)},children:`H3`}),(0,l.jsx)(`div`,{className:`rich-divider`}),(0,l.jsx)(`button`,{type:`button`,className:`rich-btn rich-btn--bold`,title:`Bold`,onMouseDown:e=>{e.preventDefault(),h(`bold`)},children:(0,l.jsx)(`b`,{children:`B`})}),(0,l.jsx)(`button`,{type:`button`,className:`rich-btn rich-btn--italic`,title:`Italic`,onMouseDown:e=>{e.preventDefault(),h(`italic`)},children:(0,l.jsx)(`i`,{children:`I`})}),(0,l.jsx)(`button`,{type:`button`,className:`rich-btn rich-btn--under`,title:`Underline`,onMouseDown:e=>{e.preventDefault(),h(`underline`)},children:(0,l.jsx)(`u`,{children:`U`})}),(0,l.jsx)(`button`,{type:`button`,className:`rich-btn rich-btn--strike`,title:`Strikethrough`,onMouseDown:e=>{e.preventDefault(),h(`strikeThrough`)},children:(0,l.jsx)(`s`,{children:`S`})}),(0,l.jsx)(`div`,{className:`rich-divider`}),(0,l.jsxs)(`div`,{className:`rich-dropdown`,children:[(0,l.jsxs)(`button`,{type:`button`,className:`rich-btn`,title:`Text Color`,onClick:()=>{u(!s),f(!1)},children:[(0,l.jsx)(`span`,{style:{marginRight:`4px`,fontWeight:`bold`,color:`#4b5563`},children:`A`}),` Color`]}),s&&(0,l.jsx)(`div`,{className:`rich-dropdown-menu`,children:p.map(e=>(0,l.jsx)(`button`,{type:`button`,className:`rich-color-swatch`,style:{backgroundColor:e.value},title:e.name,onMouseDown:t=>{t.preventDefault(),y(e.value)}},e.value))})]}),(0,l.jsxs)(`div`,{className:`rich-dropdown`,children:[(0,l.jsxs)(`button`,{type:`button`,className:`rich-btn`,title:`Background Color`,onClick:()=>{f(!d),u(!1)},children:[(0,l.jsx)(`span`,{style:{marginRight:`4px`},children:`🖊`}),` Highlight`]}),d&&(0,l.jsx)(`div`,{className:`rich-dropdown-menu`,children:m.map(e=>(0,l.jsx)(`button`,{type:`button`,className:`rich-color-swatch`,style:{backgroundColor:e.value,border:e.value===`transparent`?`1px dashed #94a3b8`:`1px solid #e2e8f0`},title:e.name,onMouseDown:t=>{t.preventDefault(),b(e.value)}},e.value))})]}),(0,l.jsx)(`button`,{type:`button`,className:`rich-btn`,title:`Insert link`,onMouseDown:e=>{e.preventDefault(),v()},children:`🔗 Link`}),(0,l.jsx)(`div`,{className:`rich-divider`}),(0,l.jsx)(`button`,{type:`button`,className:`rich-btn`,title:`Bullet list`,onMouseDown:e=>{e.preventDefault(),h(`insertUnorderedList`)},children:`• Bullet`}),(0,l.jsx)(`button`,{type:`button`,className:`rich-btn`,title:`Numbered list`,onMouseDown:e=>{e.preventDefault(),h(`insertOrderedList`)},children:`1. Number`}),(0,l.jsx)(`div`,{className:`rich-divider`}),(0,l.jsx)(`button`,{type:`button`,className:`rich-btn rich-btn--clear`,title:`Clear`,onMouseDown:e=>{e.preventDefault(),x()},children:`✕ Clear`})]}),(0,l.jsx)(`div`,{id:e,ref:a,className:`rich-area`,contentEditable:!0,suppressContentEditableWarning:!0,onInput:g,style:{minHeight:n},"data-placeholder":t})]})}function g(){let{id:e}=r(),i=n(),[a,u]=(0,c.useState)(!0),[p,m]=(0,c.useState)(!1),[g,v]=(0,c.useState)(``),[y,b]=(0,c.useState)(!1),[x,S]=(0,c.useState)(``),[C,w]=(0,c.useState)(``),[T,E]=(0,c.useState)(``),[D,O]=(0,c.useState)(``),[k,A]=(0,c.useState)(``),[j,M]=(0,c.useState)({title:``,event_date:``,location:``,location_url:``}),[N,P]=(0,c.useState)(null),[F,I]=(0,c.useState)(null),[L,R]=(0,c.useState)([]),[z,B]=(0,c.useState)([]),[V,H]=(0,c.useState)([]);(0,c.useEffect)(()=>{(async()=>{try{u(!0);let t=await s.getById(e);M({title:t.title||``,event_date:t.event_date?t.event_date.split(`T`)[0]:``,location:t.location||``,location_url:t.location_url||``}),w(t.description||``),E(t.meta_title||``),O(t.meta_description||``),A(t.meta_keywords||``),t.image&&I(t.image.startsWith(`http`)||t.image.startsWith(`data:`)?t.image:`${d}${t.image}`),R(t.gallery_images||[]);let n=t.slug||f(t.title||``);v(n),S(n),b(!0)}catch(e){console.error(`Error fetching event:`,e),alert(`Failed to load event data.`),i(`/admin/events`)}finally{u(!1)}})()},[e,i]);let U=e=>{let{name:t,value:n}=e.target;M(e=>({...e,[t]:n}))},W=e=>{let t=f(e.target.value);v(t),S(t),b(!0)},G=e=>{let t=e.target.files[0];t&&(P(t),I(URL.createObjectURL(t)))},K=e=>{let t=Array.from(e.target.files);if(L.length+z.length+t.length>6){alert(`You can upload a maximum of 6 gallery images.`);return}B(e=>[...e,...t]),H(e=>[...e,...t.map(e=>URL.createObjectURL(e))])},q=e=>R(t=>t.filter((t,n)=>n!==e)),J=e=>{B(t=>t.filter((t,n)=>n!==e)),H(t=>t.filter((t,n)=>n!==e))};return a?(0,l.jsx)(`div`,{style:{padding:`100px`,textAlign:`center`,color:`#fff`},children:`Loading event details...`}):(0,l.jsxs)(`div`,{className:`create-event-page`,children:[(0,l.jsx)(o,{title:`Edit Event | Admin | Trace Network & Engineering`,description:`Edit events, webinars, and workshops for Trace Network & Engineering.`,keywords:`edit event, modify event, admin panel, trace network`}),(0,l.jsx)(`style`,{children:_}),(0,l.jsx)(`header`,{className:`create-event-header`,children:(0,l.jsxs)(`div`,{className:`header-content`,children:[(0,l.jsxs)(`div`,{className:`header-left`,children:[(0,l.jsx)(`div`,{className:`page-icon`,children:(0,l.jsx)(`i`,{className:`fas fa-calendar-alt`})}),(0,l.jsxs)(`div`,{className:`page-title-section`,children:[(0,l.jsx)(`h1`,{className:`page-title`,children:`Edit Event`}),(0,l.jsx)(`p`,{className:`page-subtitle`,children:`Update your event details and SEO settings`})]})]}),(0,l.jsx)(`div`,{className:`header-actions`,children:(0,l.jsxs)(t,{to:`/admin/events`,className:`btn btn-secondary`,children:[(0,l.jsx)(`i`,{className:`fas fa-arrow-left`}),(0,l.jsx)(`span`,{children:`Back to Events`})]})})]})}),(0,l.jsx)(`main`,{className:`create-event-main`,children:(0,l.jsxs)(`div`,{className:`form-container`,children:[(0,l.jsxs)(`form`,{onSubmit:async t=>{if(t.preventDefault(),!j.title.trim()){alert(`Please enter an event title`);return}try{m(!0);let t=new FormData;t.append(`title`,j.title),t.append(`slug`,g),t.append(`description`,C),t.append(`event_date`,j.event_date),t.append(`location`,j.location),t.append(`location_url`,j.location_url),N&&t.append(`image`,N),t.append(`existing_gallery`,JSON.stringify(L)),z.forEach(e=>t.append(`gallery`,e)),T&&t.append(`meta_title`,T),D&&t.append(`meta_description`,D),k&&t.append(`meta_keywords`,k),await s.update(e,t),alert(`Event updated successfully!`),i(`/admin/events`)}catch(e){console.error(`Error updating event:`,e),alert(`Failed to update event. Please try again.`)}finally{m(!1)}},className:`event-form`,children:[(0,l.jsxs)(`div`,{className:`form-header`,children:[(0,l.jsx)(`div`,{className:`form-icon`,children:(0,l.jsx)(`i`,{className:`fas fa-edit`})}),(0,l.jsxs)(`div`,{children:[(0,l.jsx)(`h2`,{children:`Modify Event Details`}),(0,l.jsx)(`p`,{children:`Make changes below to update the event page`})]})]}),(0,l.jsxs)(`div`,{className:`form-body`,children:[(0,l.jsxs)(`div`,{className:`form-group`,children:[(0,l.jsxs)(`label`,{htmlFor:`title`,className:`form-label`,children:[(0,l.jsx)(`i`,{className:`fas fa-heading`}),`Event Title *`]}),(0,l.jsx)(`input`,{type:`text`,id:`title`,name:`title`,value:j.title,onChange:U,placeholder:`Enter event title...`,className:`form-input`,required:!0})]}),(0,l.jsxs)(`div`,{className:`form-group`,children:[(0,l.jsxs)(`label`,{className:`form-label`,children:[(0,l.jsx)(`i`,{className:`fas fa-link`}),`URL Slug`]}),(0,l.jsxs)(`div`,{className:`slug-preview-container`,children:[(0,l.jsxs)(`div`,{className:`slug-preview`,children:[(0,l.jsx)(`span`,{className:`slug-base`,children:`yoursite.com/events/`}),(0,l.jsx)(`span`,{className:`slug-path`,children:x||`your-event-title`})]}),(0,l.jsxs)(`button`,{type:`button`,className:`slug-edit-btn`,onClick:()=>b(!y),children:[(0,l.jsx)(`i`,{className:`fas fa-edit`}),y?`Auto-generate`:`Edit`]})]}),y&&(0,l.jsxs)(`div`,{className:`slug-edit-container`,children:[(0,l.jsx)(`input`,{type:`text`,className:`form-input slug-input`,value:g,onChange:W,placeholder:`custom-url-slug`}),(0,l.jsx)(`span`,{className:`form-hint`,children:`URL-friendly characters only (letters, numbers, hyphens)`})]})]}),(0,l.jsxs)(`div`,{className:`form-group`,children:[(0,l.jsxs)(`label`,{className:`form-label`,children:[(0,l.jsx)(`i`,{className:`fas fa-align-left`}),`Event Description`]}),(0,l.jsx)(h,{id:`event_description`,placeholder:`Describe your event — use H1/H2/H3 for headings, Bold, lists, links...`,minHeight:160,onChange:w,initialValue:C})]}),(0,l.jsxs)(`div`,{className:`form-row`,children:[(0,l.jsxs)(`div`,{className:`form-group`,children:[(0,l.jsxs)(`label`,{htmlFor:`event_date`,className:`form-label`,children:[(0,l.jsx)(`i`,{className:`fas fa-calendar-day`}),`Event Date`]}),(0,l.jsx)(`input`,{type:`date`,id:`event_date`,name:`event_date`,value:j.event_date,onChange:U,className:`form-input`})]}),(0,l.jsxs)(`div`,{className:`form-group`,children:[(0,l.jsxs)(`label`,{htmlFor:`location`,className:`form-label`,children:[(0,l.jsx)(`i`,{className:`fas fa-map-marker-alt`}),`Location`]}),(0,l.jsx)(`input`,{type:`text`,id:`location`,name:`location`,value:j.location,onChange:U,placeholder:`Event location...`,className:`form-input`})]})]}),(0,l.jsxs)(`div`,{className:`form-group`,children:[(0,l.jsxs)(`label`,{htmlFor:`location_url`,className:`form-label`,children:[(0,l.jsx)(`i`,{className:`fas fa-map`}),`Location URL`]}),(0,l.jsx)(`input`,{type:`url`,id:`location_url`,name:`location_url`,value:j.location_url,onChange:U,placeholder:`https://maps.google.com/...`,className:`form-input`}),(0,l.jsx)(`span`,{className:`form-hint`,children:`Paste a Google Maps or any location link (optional)`})]}),(0,l.jsxs)(`div`,{className:`form-group`,children:[(0,l.jsxs)(`label`,{htmlFor:`image`,className:`form-label`,children:[(0,l.jsx)(`i`,{className:`fas fa-image`}),`Change Main Image`]}),(0,l.jsx)(`input`,{type:`file`,id:`image`,name:`image`,accept:`image/*`,onChange:G,className:`form-input`,style:{padding:`8px 12px`,cursor:`pointer`}}),(0,l.jsx)(`span`,{className:`form-hint`,children:`Select a new image to replace the main banner`})]}),F&&(0,l.jsxs)(`div`,{className:`image-preview-section`,children:[(0,l.jsxs)(`label`,{className:`form-label`,children:[(0,l.jsx)(`i`,{className:`fas fa-eye`}),`Main Image Preview`]}),(0,l.jsx)(`div`,{className:`image-preview`,children:(0,l.jsx)(`img`,{loading:`lazy`,src:F,alt:`Event preview`})})]}),(0,l.jsxs)(`div`,{className:`form-group`,children:[(0,l.jsxs)(`label`,{htmlFor:`gallery`,className:`form-label`,children:[(0,l.jsx)(`i`,{className:`fas fa-images`}),`Gallery Images (Up to 6)`]}),L.length>0&&(0,l.jsxs)(`div`,{style:{marginBottom:`16px`},children:[(0,l.jsx)(`span`,{className:`form-hint`,style:{display:`block`,marginBottom:`8px`,fontWeight:`600`},children:`Current Gallery Images:`}),(0,l.jsx)(`div`,{className:`gallery-previews`,children:L.map((e,t)=>(0,l.jsxs)(`div`,{className:`gallery-preview-item`,children:[(0,l.jsx)(`img`,{loading:`lazy`,src:e.startsWith(`http`)||e.startsWith(`data:`)?e:`${d}${e}`,alt:`Gallery ${t+1}`}),(0,l.jsx)(`button`,{type:`button`,className:`gallery-preview-item__remove`,onClick:()=>q(t),children:`✕`})]},`exist-${t}`))})]}),(0,l.jsx)(`input`,{type:`file`,id:`gallery`,name:`gallery`,accept:`image/*`,multiple:!0,onChange:K,className:`form-input`,style:{padding:`8px 12px`,cursor:`pointer`}}),(0,l.jsx)(`span`,{className:`form-hint`,children:`Upload new photos to add to the gallery`}),V.length>0&&(0,l.jsx)(`div`,{className:`gallery-previews`,style:{marginTop:`12px`},children:V.map((e,t)=>(0,l.jsxs)(`div`,{className:`gallery-preview-item`,children:[(0,l.jsx)(`img`,{loading:`lazy`,src:e,alt:`New gallery preview ${t+1}`}),(0,l.jsx)(`button`,{type:`button`,className:`gallery-preview-item__remove`,onClick:()=>J(t),children:`✕`})]},`new-${t}`))})]}),(0,l.jsxs)(`div`,{className:`form-group event-meta-section`,children:[(0,l.jsxs)(`div`,{className:`event-meta-heading`,children:[(0,l.jsx)(`span`,{children:`🔍`}),(0,l.jsx)(`span`,{children:`SEO & Meta Tags`})]}),(0,l.jsxs)(`label`,{htmlFor:`meta_title`,className:`form-label`,style:{marginTop:`4px`},children:[(0,l.jsx)(`i`,{className:`fas fa-tag`}),`Meta Title`]}),(0,l.jsx)(`input`,{type:`text`,id:`meta_title`,className:`form-input`,placeholder:`SEO title for browser tab and search results (50–60 chars recommended)`,value:T,onChange:e=>E(e.target.value),maxLength:120}),(0,l.jsxs)(`span`,{className:`form-hint`,children:[T.length,`/120 characters`]}),(0,l.jsxs)(`label`,{htmlFor:`meta_description`,className:`form-label`,style:{marginTop:`14px`},children:[(0,l.jsx)(`i`,{className:`fas fa-align-left`}),`Meta Description`]}),(0,l.jsx)(`textarea`,{id:`meta_description`,className:`form-input form-textarea`,placeholder:`Brief summary for search engines (150–160 chars recommended)`,value:D,onChange:e=>O(e.target.value),maxLength:320,rows:3}),(0,l.jsxs)(`span`,{className:`form-hint`,children:[D.length,`/320 characters`]}),(0,l.jsxs)(`label`,{htmlFor:`meta_keywords`,className:`form-label`,style:{marginTop:`14px`},children:[(0,l.jsx)(`i`,{className:`fas fa-key`}),`Meta Keywords`]}),(0,l.jsx)(`input`,{type:`text`,id:`meta_keywords`,className:`form-input`,placeholder:`keyword1, keyword2, keyword3 (comma-separated)`,value:k,onChange:e=>A(e.target.value)}),(0,l.jsx)(`span`,{className:`form-hint`,children:`Separate keywords with commas`})]})]}),(0,l.jsxs)(`div`,{className:`form-footer`,children:[(0,l.jsxs)(`button`,{type:`button`,onClick:()=>i(`/admin/events`),className:`btn btn-cancel`,disabled:p,children:[(0,l.jsx)(`i`,{className:`fas fa-times`}),(0,l.jsx)(`span`,{children:`Cancel`})]}),(0,l.jsx)(`button`,{type:`submit`,className:`btn btn-submit`,disabled:p,children:p?(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(`i`,{className:`fas fa-spinner fa-spin`}),(0,l.jsx)(`span`,{children:`Saving...`})]}):(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(`i`,{className:`fas fa-check`}),(0,l.jsx)(`span`,{children:`Save Changes`})]})})]})]}),(0,l.jsxs)(`div`,{className:`info-card`,children:[(0,l.jsxs)(`div`,{className:`info-header`,children:[(0,l.jsx)(`i`,{className:`fas fa-info-circle`}),(0,l.jsx)(`h3`,{children:`Editing Tips`})]}),(0,l.jsxs)(`ul`,{className:`info-list`,children:[(0,l.jsxs)(`li`,{children:[(0,l.jsx)(`i`,{className:`fas fa-check-circle`}),(0,l.jsx)(`span`,{children:`Use H1/H2/H3 in the description for structure`})]}),(0,l.jsxs)(`li`,{children:[(0,l.jsx)(`i`,{className:`fas fa-check-circle`}),(0,l.jsx)(`span`,{children:`Re-evaluate titles for clarity`})]}),(0,l.jsxs)(`li`,{children:[(0,l.jsx)(`i`,{className:`fas fa-check-circle`}),(0,l.jsx)(`span`,{children:`Ensure dates match actual schedules`})]}),(0,l.jsxs)(`li`,{children:[(0,l.jsx)(`i`,{className:`fas fa-check-circle`}),(0,l.jsx)(`span`,{children:`Update Meta Tags to improve SEO`})]}),(0,l.jsxs)(`li`,{children:[(0,l.jsx)(`i`,{className:`fas fa-check-circle`}),(0,l.jsx)(`span`,{children:`Remove outdated images from gallery`})]}),(0,l.jsxs)(`li`,{children:[(0,l.jsx)(`i`,{className:`fas fa-check-circle`}),(0,l.jsx)(`span`,{children:`Verify spelling before saving`})]})]})]})]})})]})}var _=`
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
`;export{g as default};