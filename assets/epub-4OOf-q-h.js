const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./jszip.min-CIiua8fH.js","./rolldown-runtime-BCiCTKAo.js"])))=>i.map(i=>d[i]);
import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{Mn as t}from"./stats-I7XggtVz.js";import{k as n}from"./main-dkyHyRRu.js";var r=`http://www.w3.org/1999/xhtml`;async function i(e){let t=new Map,n=0;for(let r of Array.from(e.querySelectorAll(`img`))){let e=r.getAttribute(`src`)||``;if(e&&!t.has(e))try{let i=await fetch(e).catch(()=>null);if(!i?.ok)continue;let a=await i.blob();if(!a.size)continue;n+=1;let o=a.type||`image/png`,s=o.includes(`gif`)?`gif`:o.includes(`jpeg`)?`jpg`:o.includes(`svg`)?`svg`:o.includes(`webp`)?`webp`:o.includes(`bmp`)?`bmp`:`png`;t.set(e,{name:`media/image-${n}.${s}`,blob:a}),r.setAttribute(`src`,t.get(e).name)}catch{}}return t}function a(e){return new XMLSerializer().serializeToString(e).replace(/^<div[^>]*>/,``).replace(/<\/div>$/,``)}function o(e,t){let n=[],r=null,i=()=>{r&&=(n.push({title:r.title,body:a(r.container)}),null)},o=e=>{i(),r={title:e,container:document.createElement(`div`)}};for(let n of Array.from(e.children)){let e=n.tagName.toLowerCase();/^h1$/.test(e)?(o((n.textContent??``).trim()||t),r.container.append(n.cloneNode(!0))):(r||o(t),r.container.append(n.cloneNode(!0)))}return i(),n.length||n.push({title:t,body:``}),n}function s(e){return(e.match(/[\u4e00-\u9fff]/g)??[]).length>(e.match(/[a-zA-Z]/g)??[]).length?`zh-CN`:`en`}var c=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`),l=`body { margin: 5% 6%; line-height: 1.75; font-family: serif; }
h1, h2, h3, h4, h5, h6 { line-height: 1.3; }
pre, code, kbd { font-family: monospace; font-size: 0.92em; }
pre { white-space: pre-wrap; word-break: break-word; background: rgba(127,127,127,0.08); padding: 0.8em; border-radius: 4px; }
table { border-collapse: collapse; width: 100%; font-size: 0.92em; }
table th, table td { border: 1px solid rgba(127,127,127,0.45); padding: 4px 6px; }
img, svg { max-width: 100%; height: auto; }
.md-math-block { text-align: center; margin: 1em 0; }
.md-math-inline { display: inline-block; }
blockquote { margin: 0.8em 0; padding: 0.1em 1em; border-left: 3px solid rgba(127,127,127,0.4); color: inherit; }
a { color: inherit; }
.task-list-item { list-style-type: none; }
.task-list-item[data-task-state="cancelled"] { text-decoration: line-through; opacity: .65; color: #8a8f98; }
.task-list-item-checkbox { margin: 0 0.4em 0 -1.4em; vertical-align: middle; }
.task-list-item-checkbox[data-task-state="doing"] { accent-color: #d97706; }
.task-list-item-checkbox[data-task-state="cancelled"] { accent-color: #9ca3af; }
.md-task-state { font-weight: 700; font-size: .86em; border-radius: 999px; padding: 0 .4em; background: rgba(127,127,127,.14); }
.md-task-state svg { width: 1em; height: 1em; vertical-align: -.12em; }
.md-task-state.is-open { color: #64748b; }
.md-task-state.is-doing { color: #d97706; }
.md-task-state.is-done { color: #16a34a; }
.md-task-state.is-cancelled { color: #9ca3af; }
.md-task-state.is-cancelled .md-task-state-word { text-decoration: line-through; }
`,u=(e,t,n)=>`<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE html>
<html xmlns="${r}" xml:lang="${t}" lang="${t}">
<head>
<meta charset="utf-8"/>
<title>${c(e)}</title>
<link rel="stylesheet" type="text/css" href="styles.css"/>
</head>
<body>
${n}
</body>
</html>
`,d=(e,t)=>`<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE html>
<html xmlns="${r}" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="${t}" lang="${t}">
<head>
<meta charset="utf-8"/>
<title>TOC</title>
<link rel="stylesheet" type="text/css" href="styles.css"/>
</head>
<body>
<nav epub:type="toc" id="toc">
<h1>TOC</h1>
<ol>
${e.map((e,t)=>`<li><a href="chapter-${t+1}.xhtml">${c(e.title)}</a></li>`).join(`
`)}
</ol>
</nav>
</body>
</html>
`,f=`<?xml version="1.0" encoding="utf-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
<rootfiles>
<rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/>
</rootfiles>
</container>
`;async function p(r,a){let{default:p}=await t(async()=>{let{default:t}=await import(`./jszip.min-CIiua8fH.js`).then(t=>e(t.t(),1));return{default:t}},__vite__mapDeps([0,1]),import.meta.url),m=s(r),h=await n(r,a,{embedImages:!1,sidenotes:`footnote`}),g=await i(h),_=o(h,a.title),v=new p;v.file(`mimetype`,`application/epub+zip`,{compression:`STORE`}),v.file(`META-INF/container.xml`,f),v.file(`OEBPS/styles.css`,l);let y=[];for(let e of g.values())v.file(`OEBPS/${e.name}`,e.blob),y.push({name:e.name,mediaType:e.name.endsWith(`.gif`)?`image/gif`:e.name.endsWith(`.jpg`)?`image/jpeg`:e.name.endsWith(`.svg`)?`image/svg+xml`:e.name.endsWith(`.webp`)?`image/webp`:e.name.endsWith(`.bmp`)?`image/bmp`:`image/png`});_.forEach((e,t)=>{v.file(`OEBPS/chapter-${t+1}.xhtml`,u(e.title,m,e.body))}),v.file(`OEBPS/nav.xhtml`,d(_,m));let b=`urn:uuid:${crypto.randomUUID?.()??`${Date.now()}-${Math.random().toString(16).slice(2)}`}`,x=_.map((e,t)=>`<item id="chapter-${t+1}" href="chapter-${t+1}.xhtml" media-type="application/xhtml+xml"/>`).join(`
`),S=y.map(e=>`<item id="${e.name.replace(/[^a-z0-9-]/gi,`-`)}" href="${e.name}" media-type="${e.mediaType}"/>`).join(`
`),C=_.map((e,t)=>`<itemref idref="chapter-${t+1}"/>`).join(`
`);return v.file(`OEBPS/content.opf`,`<?xml version="1.0" encoding="utf-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="book-id" xml:lang="${m}">
<metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
<dc:identifier id="book-id">${c(b)}</dc:identifier>
<dc:title>${c(a.title)}</dc:title>
<dc:language>${m}</dc:language>
<meta property="dcterms:modified">${new Date().toISOString().replace(/\.\d+Z$/,`Z`)}</meta>
<meta name="generator" content="Morz"/>
</metadata>
<manifest>
<item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>
<item id="css" href="styles.css" media-type="text/css"/>
${x}
${S}
</manifest>
<spine>
${C}
</spine>
</package>
`),v.generateAsync({type:`blob`,mimeType:`application/epub+zip`,compression:`DEFLATE`,compressionOptions:{level:6}})}export{p as buildEpub};