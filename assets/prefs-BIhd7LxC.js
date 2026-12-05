const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./core-x6oYNWRS.js","./rolldown-runtime-BCiCTKAo.js"])))=>i.map(i=>d[i]);
import{r as e}from"./rolldown-runtime-BCiCTKAo.js";import{Bn as t,Dn as n,Gt as r,In as i,Sn as a,k as o,m as s,qt as c,y as l}from"./stats-BcL2mTn8.js";var u=[`top`,`fixed`,`following`];function d(e,t,n){let r=!1;for(let i of u){let a=n&&i===t;e[i].enabled!==a&&(e[i].enabled=a,r=!0)}return r}function ee(e,t){return d(e,t,!e[t].enabled)}function te(e,t=!1){let n=u.filter(t=>e[t].enabled);if(n.length<=1)return;let r=t?n.includes(`fixed`)?`fixed`:n[0]:n.includes(`top`)?`top`:n[0];for(let t of u)e[t].enabled=t===r}var ne=e=>e===`top`?t(`顶部`,`Top`):e===`fixed`?t(`底部`,`Bottom`):t(`浮动`,`Floating`),re=e=>e===`outline`?t(`大纲`,`Outline`):t(`默认`,`Default`),ie=`morz.toolbarProfile`;function ae(){try{return localStorage.getItem(ie)===`outline`?`outline`:`default`}catch{return`default`}}function oe(e){try{localStorage.setItem(ie,e)}catch{}}function se(e){return f(e.prefs,ae())}function f(e,t=`default`){return t===`outline`?n?e.toolbarOutlineMobile:e.toolbarOutline:n?e.toolbarMobile:e.toolbar}var p=e=>({type:`command`,id:e}),m=()=>({type:`submenu-item`,submenu:{type:`submenu`,name:t(`标题`,`Heading`),icon:`heading`,items:[p(`para.h1`),p(`para.h2`),p(`para.h3`),p(`para.h4`),p(`para.h5`),p(`para.h6`),{type:`separator`},p(`para.paragraph`)]}});function h(){return[p(`edit.undo`),p(`edit.redo`),{type:`separator`},m(),p(`fmt.strong`),p(`fmt.emphasis`),p(`fmt.strike`),p(`fmt.highlight`),p(`fmt.code`),p(`fmt.link`),{type:`separator`},p(`para.bulletList`),p(`para.orderedList`),p(`para.taskList`),p(`para.outdent`),p(`para.indent`),p(`para.callout`),p(`para.quote`),p(`edit.softBreak`),{type:`separator`},p(`para.table`),p(`para.code`),p(`para.math`),p(`fmt.imageLocal`),{type:`submenu-item`,submenu:{type:`submenu`,name:`更多`,icon:`more`,items:[p(`fmt.underline`),p(`fmt.superscript`),p(`fmt.subscript`),p(`fmt.inlineMath`),p(`fmt.comment`),p(`fmt.clear`),{type:`separator`},p(`para.hr`),p(`para.footnote`),p(`para.toc`),p(`para.yaml`),{type:`separator`},p(`edit.emoji`),p(`edit.find`),p(`view.mode`),{type:`separator`},{type:`submenu-item`,submenu:{type:`submenu`,name:t(`整理`,`Tidy`),icon:`sparkles`,items:[p(`format.typography`),p(`format.trimLineEnds`),p(`format.collapseBlankLines`),p(`format.removeBlankLines`),p(`format.padTables`)]}},p(`view.focus`),p(`view.fullscreen`)]}}]}function g(){return[p(`edit.undo`),p(`edit.redo`),p(`fmt.clear`),p(`para.h2`),p(`para.h3`),{type:`submenu-item`,submenu:{type:`submenu`,name:t(`标题`,`Heading`),icon:`heading`,items:[p(`para.h1`),p(`para.h4`),p(`para.h5`),p(`para.h6`),{type:`separator`},p(`para.paragraph`)]}},p(`fmt.strong`),p(`fmt.emphasis`),p(`fmt.highlight`),p(`para.table`),p(`fmt.imageLocal`),p(`para.toc`),p(`para.bulletList`),p(`para.orderedList`),p(`para.taskList`),p(`para.callout`),p(`para.quote`),{type:`submenu-item`,submenu:{type:`submenu`,name:t(`格式`,`Format`),icon:`type`,items:[p(`fmt.strike`),p(`fmt.code`),p(`fmt.superscript`),p(`fmt.subscript`),p(`fmt.inlineMath`),p(`para.footnote`),p(`para.hr`),p(`para.math`),p(`fmt.underline`),p(`fmt.link`)]}},p(`fmt.comment`),p(`para.yaml`),p(`edit.emoji`),p(`para.code`),p(`view.focus`),p(`view.fullscreen`),{type:`command`,id:`view.readingMode`,pinnedRight:!0}]}function _(){return[{type:`command`,id:`edit.undo`,pinned:!0},{type:`command`,id:`edit.redo`,pinned:!0},p(`fmt.strong`),p(`para.bulletList`),p(`fmt.imageLocal`),m(),{type:`submenu-item`,submenu:{type:`submenu`,name:t(`格式`,`Format`),icon:`type`,items:[p(`fmt.emphasis`),p(`fmt.strike`),p(`fmt.highlight`),p(`fmt.code`),p(`fmt.link`),p(`para.callout`),p(`para.quote`),p(`edit.softBreak`),p(`para.taskList`),p(`fmt.clear`)]}},{type:`submenu-item`,submenu:{type:`submenu`,name:t(`插入`,`Insert`),icon:`plus`,items:[p(`para.table`),p(`para.code`),p(`para.math`),{type:`separator`},p(`para.hr`),p(`para.footnote`),p(`edit.emoji`),p(`view.commandPalette`)]}}]}function v(){return[p(`fmt.strong`),p(`fmt.emphasis`),p(`fmt.strike`),p(`fmt.highlight`),p(`fmt.code`),p(`fmt.link`),{type:`separator`},{type:`submenu-item`,submenu:{type:`submenu`,name:t(`格式`,`Format`),icon:`type`,items:[p(`fmt.underline`),p(`fmt.superscript`),p(`fmt.subscript`),p(`fmt.inlineMath`),p(`fmt.comment`),p(`fmt.clear`)]}},{type:`submenu-item`,submenu:{type:`submenu`,name:t(`插入`,`Insert`),icon:`plus`,items:[p(`para.table`),p(`para.code`),p(`para.math`),{type:`separator`},p(`para.hr`),p(`para.footnote`),p(`para.toc`),p(`edit.emoji`)]}}]}function ce(){return[p(`fmt.strong`),p(`fmt.emphasis`),p(`fmt.highlight`),p(`fmt.link`),{type:`submenu-item`,submenu:{type:`submenu`,name:t(`格式`,`Format`),icon:`type`,items:[p(`fmt.strike`),p(`fmt.code`),p(`fmt.inlineMath`),p(`fmt.comment`),p(`fmt.clear`)]}}]}function y(e=!1){let n={type:`submenu-item`,submenu:{type:`submenu`,name:t(`文字`,`Text`),icon:`type`,items:[p(`fmt.strong`),p(`fmt.emphasis`),p(`fmt.strike`),p(`fmt.code`),p(`fmt.highlight`),p(`fmt.link`)]}};return[p(`edit.undo`),p(`edit.redo`),p(`para.indent`),p(`para.outdent`),p(`edit.softBreak`),p(`list.newSibling`),p(`list.newChild`),p(`fmt.imageLocal`),n,p(`list.fold`),p(`list.unfold`),p(`outline.zoomIn`)]}function b(e=!1){return{top:{enabled:!1,items:y(e)},fixed:{enabled:!0,items:y(e)},following:{enabled:!1,items:[]},iconSize:18,layout:`left`,fixedStyle:`formatbar`,background:``}}function x(e=!1){return{top:{enabled:!e,items:e?_():g()},fixed:{enabled:e,items:e?_():h()},following:{enabled:!1,items:e?ce():v()},iconSize:18,layout:`left`,fixedStyle:`formatbar`,background:``}}function le(e){return JSON.parse(JSON.stringify(e))}function ue(e,t=!1,n=`default`){return le(n===`outline`?y(t):t?e===`following`?ce():_():e===`top`?g():e===`following`?v():h())}function S(e,t=!1,n=`default`){let r=n===`outline`?b(t):x(t),i=e&&typeof e==`object`?e:{},a=e=>{let t=i[e],n=t&&typeof t==`object`?t:{};return{enabled:typeof n.enabled==`boolean`?n.enabled:r[e].enabled,items:C(n.items,r[e].items)}},o=i.centered,s=i.layout===`left`||i.layout===`center`||i.layout===`full`?i.layout:o===!0?`center`:`left`,c={top:a(`top`),fixed:a(`fixed`),following:a(`following`),iconSize:typeof i.iconSize==`number`&&Number.isFinite(i.iconSize)?Math.min(28,Math.max(14,i.iconSize)):r.iconSize,layout:s,fixedStyle:i.fixedStyle===`standard`?`standard`:`formatbar`,background:typeof i.background==`string`?i.background.trim():r.background};return te(c,t),c}function C(e,t){if(!Array.isArray(e))return le(t);let n=[];for(let t of e){if(!t||typeof t!=`object`)continue;let e=t,r=e.pinnedRight===!0?{pinnedRight:!0}:e.pinned===!0?{pinned:!0}:{};if(e.type===`separator`)n.push({type:`separator`});else if(e.type===`command`&&typeof e.id==`string`&&e.id){let t={type:`command`,id:e.id,...r};typeof e.icon==`string`&&e.icon&&(t.icon=e.icon),n.push(t)}else if(e.type===`custom`&&e.command&&typeof e.command==`object`){let t=e.command;typeof t.id==`string`&&typeof t.name==`string`&&n.push({type:`custom`,command:t,...r})}else if(e.type===`submenu-item`&&e.submenu&&typeof e.submenu==`object`){let t=e.submenu;if(typeof t.name!=`string`||!t.name)continue;n.push({type:`submenu-item`,...r,submenu:{type:t.type===`row`?`row`:`submenu`,name:t.name,...typeof t.icon==`string`&&t.icon?{icon:t.icon}:{},items:C(t.items,[])}})}}return n}function w(e){return e.replace(/[\uFF01-\uFF5E]/g,e=>String.fromCharCode(e.charCodeAt(0)-65248))}function T(e){if(typeof e!=`string`)return`/`;let t=Array.from(e.trim());if(!t.length)return`/`;let n=w(t[0]);return/[\s\p{L}\p{N}]/u.test(n)?`/`:n}function E(e,t=`/`){if(!Array.isArray(e))return[];let n=T(t),r=new Map;for(let t of e){if(!t||typeof t!=`object`)continue;let e=t,i=typeof e.trigger==`string`?e.trigger.trim():``;for(;i.startsWith(n);)i=i.slice(n.length).trim();if(!i||i.length>32||/\s/.test(i)||i.includes(n))continue;let a=typeof e.command==`string`?e.command.trim():``;if(!a||a.length>200)continue;let o=typeof e.name==`string`?e.name.trim().slice(0,60):``,s=i.toLowerCase(),c=r.get(s),l=o?{trigger:i,command:a,name:o}:{trigger:i,command:a};(c||r.size<50)&&r.set(s,l)}return[...r.values()]}var de=/[\s([{（【《「『〈“‘"'`]/u;function fe(e){return e===`/`?[`/`,`、`]:[e]}function pe(e,t){let n=T(t);if(!e)return null;let r=w(e),i=fe(n),a=-1;for(let e of i){let t=r.lastIndexOf(e);t>a&&(a=t)}if(a<0)return null;let o=a===0?``:r[a-1];if(a>0&&!de.test(o))return null;let s=r.slice(a+1);return s.length>40||/\s/.test(s)||i.some(e=>s.includes(e))?null:{from:a,query:s}}var me=8192;function D(e){return e===`1`||e===`true`||e===`yes`}function he(e){let t;try{t=new URL(e.trim())}catch{return{ok:!1,reason:`not-uri`}}if(t.protocol!==`morz:`)return{ok:!1,reason:`not-uri`};let n=(t.hostname||t.pathname.replace(/^\/+/,``)).toLowerCase(),r=t.searchParams,i=r.get(`body`)??``,a=D(r.get(`clipboard`));if(a&&i)return{ok:!1,reason:`conflict`};switch(n){case`open`:{let e=(r.get(`path`)??``).trim(),t=(r.get(`heading`)??``).trim(),n=(r.get(`block`)??``).trim();return{ok:!0,action:{kind:`open`,path:e||void 0,heading:t||void 0,block:n||void 0}}}case`new`:return i.length>8192?{ok:!1,reason:`too-long`}:{ok:!0,action:{kind:`new`,title:(r.get(`title`)??``).trim(),body:i,folder:(r.get(`folder`)??``).trim(),daily:D(r.get(`daily`)),clipboard:a}};case`append`:return i.length>8192?{ok:!1,reason:`too-long`}:{ok:!0,action:{kind:`append`,path:(r.get(`path`)??``).trim(),daily:D(r.get(`daily`)),body:i,clipboard:a,create:r.get(`create`)===null||D(r.get(`create`))}};case`auth`:{let e=(r.get(`code`)??``).trim(),t=(r.get(`state`)??``).trim();return e?{ok:!0,action:{kind:`auth`,code:e,state:t}}:{ok:!1,reason:`unknown-action`}}default:return{ok:!1,reason:`unknown-action`}}}function O(e){let t=e.replace(/\\/g,`/`).split(`/`),n=[];for(let e of t)if(e&&e!==`.`){if(e===`..`||/^[A-Za-z]:$/.test(e))return``;n.push(e)}return n.join(`/`)}function ge(e){return/^[A-Za-z]:[\\/]/.test(e)||e.startsWith(`/`)||e.startsWith(`\\\\`)}var _e=/^[ \t]{0,3}(#{1,6})[ \t]+(.+?)[ \t]*#*[ \t]*$/,ve=/[ \t]\^([A-Za-z0-9-]+)[ \t]*$/,ye=/^[ \t]{0,3}(`{3,}|~{3,})/;function*k(e){let t=e.split(`
`),n=null;for(let e=0;e<t.length;e++){let r=t[e],i=ye.exec(r);if(i){let e=i[1][0];n?n===e&&(n=null):n=e}else n||(yield{text:r,number:e+1})}}function be(e,t){let n=t.trim();if(!n)return null;for(let{text:t,number:r}of k(e)){let e=_e.exec(t);if(e&&e[2].trim()===n)return r}return null}function xe(e,t){let n=t.trim().replace(/^\^/,``);if(!n)return null;for(let{text:t,number:r}of k(e)){let e=ve.exec(t);if(e&&e[1]===n)return r}return null}var A=`/* Morz base content styles (the equivalent of 参考编辑器's base.css). Applies to
   exported/printed documents, which use real HTML elements inside #write. */
:root { --monospace: ui-monospace, "SFMono-Regular", Menlo, Consolas, "Liberation Mono", monospace; --text-font: -apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", Arial, "PingFang SC", "Hiragino Sans GB", system-ui, sans-serif; }
#write { max-width: var(--write-max-width, 860px); margin: 0 auto; padding: 30px; font-family: var(--text-font); font-size: calc(var(--write-font-size, 16px) * var(--morz-zoom, 1)); line-height: var(--write-line-height, 1.7); color: var(--text-color); word-wrap: break-word; }
#write > :first-child { margin-top: 0; }
#write h1, #write h2, #write h3, #write h4, #write h5, #write h6 { position: relative; margin-top: 1rem; margin-bottom: 1rem; font-weight: bold; line-height: 1.4; break-after: avoid-page; }
#write h1 { font-size: 2.25em; } #write h2 { font-size: 1.75em; } #write h3 { font-size: 1.5em; }
#write h4 { font-size: 1.25em; } #write h5 { font-size: 1em; } #write h6 { font-size: 0.9em; color: #777; }
/* 列表项里的标题是“标题项”：保留字号，去掉文档标题的上下边距 */
#write li > :is(h1, h2, h3, h4, h5, h6) { margin-top: 0; margin-bottom: 0; }
#write p { margin: 0.9em 0; }
/* 外链文字允许任意字符换行（Typora 的做法），长 URL 不把行撑开。
   段落对齐不在这里设置：跟随浏览器默认/主题，不再强行两端对齐。 */
#write a[href^="http"],
#write .md-link[data-href^="http"] { word-break: break-all; }
#write a { color: var(--link-color, var(--primary-color, #4183c4)); text-decoration: none; }
/* 引用块：上下留白交给 blockquote 自己的 padding，段落不再用正文的 0.9em
   margin（那会让首段贴顶、末段离底，看起来没居中）；多段之间单独给间距。 */
#write blockquote { margin: 0.8em 0; padding: 0.55em 15px; border-left: 4px solid var(--blockquote-border, #dfe2e5); color: var(--blockquote-color, #777); }
#write blockquote > p { margin: 0; }
#write blockquote > p + p { margin-top: 0.9em; }
#write ul, #write ol { padding-left: 30px; margin: 0.8em 0; }
#write li > p { margin: 0.2em 0; }
#write .task-list-item { list-style-type: none; }
#write .task-list-item-checkbox { margin: 0 0.4em 0 -1.4em; vertical-align: middle; }
#write code { font-family: var(--monospace); font-size: 0.9em; background: var(--inline-code-bg, #f3f4f4); color: var(--inline-code-color, var(--primary-color, #d14)); padding: 0.12em 0.35em; border-radius: 4px; }
#write pre.md-fences { font-family: var(--monospace); font-size: 0.9em; line-height: 1.5; background: var(--code-block-bg, #f8f8f8); border: 1px solid var(--code-block-border, #e7eaed); border-radius: 3px; padding: 8px 1em; overflow-x: auto; white-space: pre-wrap; break-inside: avoid; }
#write pre.md-fences code { background: transparent; padding: 0; font-size: 1em; color: inherit; }
/* 代码块标题（\`\`\`lang title="…"）：阅读/导出时贴在代码块上方，与编辑器头部一致。 */
#write .md-code-block { margin: 1em 0; break-inside: avoid; }
#write .md-code-block-title {
  padding: 5px 1em; border: 1px solid var(--code-block-border, #e7eaed); border-bottom: 0;
  border-radius: 3px 3px 0 0; background: var(--code-block-bg, #f8f8f8);
  color: var(--meta-content-color, #777);
  font-family: var(--monospace); font-size: 0.82em; line-height: 1.4;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
#write .md-code-block > pre.md-fences { margin-top: 0; border-top-left-radius: 0; border-top-right-radius: 0; }
/* 代码块配色：导出/发布站与编辑器共用同一组 CodeMirror 5 类名，
   变量由主题提供，暗色主题自动跟着换。 */
#write .cm-s-inner .cm-keyword { color: var(--cm-keyword, #a626a4); }
#write .cm-s-inner .cm-atom, #write .cm-s-inner .cm-number { color: var(--cm-number, #986801); }
#write .cm-s-inner .cm-def { color: var(--cm-def, #4078f2); }
#write .cm-s-inner .cm-variable-2, #write .cm-s-inner .cm-variable-3 { color: var(--cm-type, #c18401); }
#write .cm-s-inner .cm-property { color: var(--cm-property, #4078f2); }
#write .cm-s-inner .cm-operator { color: var(--cm-operator, #0184bc); }
#write .cm-s-inner .cm-comment { color: var(--cm-comment, #a0a1a7); font-style: italic; }
#write .cm-s-inner .cm-string { color: var(--cm-string, #50a14f); }
#write .cm-s-inner .cm-string-2 { color: var(--cm-string-2, #0184bc); }
#write .cm-s-inner .cm-meta { color: var(--cm-meta, #c18401); }
#write .cm-s-inner .cm-builtin { color: var(--cm-builtin, #4078f2); }
#write .cm-s-inner .cm-tag { color: var(--cm-tag, #e45649); }
#write .cm-s-inner .cm-attribute { color: var(--cm-attribute, #986801); }
#write .cm-s-inner .cm-header { color: var(--cm-header, #e45649); font-weight: bold; }
#write .cm-s-inner .cm-error { color: #f00; }
#write .cm-s-inner .cm-positive { color: #22863a; } #write .cm-s-inner .cm-negative { color: #b31d28; }
#write table { border-collapse: collapse; width: 100%; margin: 0.8em 0; break-inside: auto; }
#write table th, #write table td { border: 1px solid var(--table-border-color, #dfe2e5); padding: 6px 13px; }
#write table tr:nth-child(2n) { background: var(--table-stripe-bg, #f8f8f8); }
#write tr { break-inside: avoid; }
#write hr { height: 2px; padding: 0; margin: 16px 0; background: var(--hr-color, #e7e7e7); border: 0; }
#write img { max-width: 100%; height: auto; }
#write .md-image-figure { display: flex; flex-direction: column; width: fit-content; max-width: 100%; }
#write .md-image-figure.is-center { align-items: center; margin: 4px auto 10px; }
#write .md-image-figure.is-right { align-items: flex-end; margin: 4px 0 10px auto; }
#write .md-image-figure.is-left { align-items: flex-start; margin: 4px auto 10px 0; }
#write .md-image-figure img { max-width: 100%; height: auto; }
#write .md-image-caption { max-width: 100%; margin-top: 4px; color: var(--text-color, #666); opacity: .82; font-size: .85em; line-height: 1.45; text-align: left; }
#write .md-image-figure.is-center .md-image-caption { text-align: center; }
#write .md-image-figure.is-left .md-image-caption,
#write .md-image-figure.is-right .md-image-caption { width: 100%; text-align: center; }
/* 显式画廊（<!-- morz-gallery -->）在导出里保持并排布局（render/gallery-markers.ts 生成结构）。 */
#write .md-image-gallery { display: grid; grid-template-columns: repeat(var(--gallery-columns, 2), minmax(0, 1fr)); align-items: var(--gallery-align, start); gap: var(--gallery-gap, 8px); margin: 0.8em 0; }
#write .md-image-gallery-cell { display: flex; align-items: center; justify-content: center; overflow: hidden; min-width: 0; min-height: 90px; border-radius: var(--image-radius, 4px); background: color-mix(in srgb, var(--text-color, #333) 5%, transparent); }
#write .md-image-gallery-cell img { display: block; max-width: 100%; max-height: 240px; width: 100%; height: auto; object-fit: var(--gallery-fit, contain); }
/* 橱窗裁切：统一格高 + cover 铺满（导出/PDF 与编辑器同一套变量） */
#write .md-image-gallery.is-cover .md-image-gallery-cell { height: var(--gallery-height, 180px); min-height: 0; }
#write .md-image-gallery.is-cover .md-image-gallery-cell img { height: 100%; max-height: none; object-fit: cover; }
#write mark { background: var(--mark-bg-color, #ffef9e); color: inherit; }
#write kbd { font-family: var(--monospace); font-size: 0.85em; padding: 0.1em 0.4em; border: 1px solid var(--kbd-border, #ccc); border-bottom-width: 2px; border-radius: 4px; background: var(--kbd-bg, #f7f7f7); }
/* 纵向间距必须用 padding：CM6 只测量 widget 自身盒高，margin 不计入，
   否则块后面的所有行点击命中都会整体偏移。 */
#write .md-math-block { text-align: center; padding: 0.8em 0; margin: 0; overflow-x: auto; break-inside: avoid; }
#write .md-diagram { text-align: center; padding: 0.8em 0; margin: 0; break-inside: avoid; }
#write .md-diagram svg { max-width: 100%; height: auto; }
#write .md-toc { margin: 0; }
#write .md-toc-item { display: block; line-height: 1.7; }
#write .md-toc-h2 { margin-left: 2em; } #write .md-toc-h3 { margin-left: 4em; } #write .md-toc-h4 { margin-left: 6em; } #write .md-toc-h5 { margin-left: 8em; } #write .md-toc-h6 { margin-left: 10em; }
#write .footnotes { font-size: 0.9em; color: var(--footnote-color, inherit); }
#write .footnotes-sep { margin-top: 2em; }
/* Callout 的样式不在这里：base.css 也参与实时编辑器的主题注入（applyTheme），
   写在这里的 ID 级选择器会压过 editor.css 的类型色。导出/阅读的卡片视觉由
   exportCss 生成（同一张类型表 + 只作用于导出产物）。 */
#write .md-meta-block { font-family: var(--monospace); font-size: 0.85em; background: var(--meta-block-bg, #f5f5f5); padding: 8px 1em; }
@media print {
  html, body { background: var(--print-bg, #fff) !important; }
  #write { max-width: none; padding: 0; }
  #write h1, #write h2, #write h3 { break-after: avoid-page; }
  /* 长表格必须允许跨页：整表 avoid 会把表头一起推到下一页，前一页只剩正文，
     表格开头凭空消失。行保持完整；thead 交给支持重复表头的打印引擎。 */
  #write pre, #write blockquote, #write img, #write .md-math-block { break-inside: avoid; }
  #write table { break-inside: auto; }
  #write tr { break-inside: avoid; }
  #write thead { display: table-header-group; }
  #write .md-image-gallery, #write .md-image-gallery-cell { break-inside: avoid; }
}


/* macOS 12 等不支持 color-mix 的 WebKit：固定值兜底。支持 color-mix 时不会命中。 */
@supports not (color: color-mix(in srgb, red, blue)) {
  #write .md-image-gallery-cell {
    background: rgba(0,0,0,0.05);
  }
}
`,Se=`/* Morz "Fjord" — 峡湾。
   冷调浅色：雾蓝灰的底、克制的蓝做强调，无衬线正文，层级只靠字号和留白。
   换掉了原来三个近似的浅色主题（Github / Whitey / Pixyll），留一套干净的默认外观。 */
/* @settings
name: 峡湾
id: fjord
settings:
  -
    id: primary-color
    title: Accent color
    title.zh: 强调色
    type: variable-themed-color
    default-light: '#2f6f9f'
    default-dark: '#7fb3dc'
*/

:root {
  --bg-color: #f7f8fa;
  --text-color: #1f2933;
  --side-bar-bg-color: #eef1f5;
  --control-text-color: #5c6b7a;
  --item-hover-bg-color: rgba(31, 41, 51, 0.055);
  --active-file-bg-color: #e3e9f0;
  --active-file-border-color: #2f6f9f;
  --primary-color: #2f6f9f;
  --select-text-bg-color: #cfe1f0;
  --ui-border-color: #dbe2ea;

  --text-font: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif;
  --write-font: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif;
  --write-font-size: 16px;
  --write-line-height: 1.72;
  --write-max-width: 700px;
  --write-padding-x: 36px;
  --monospace: "JetBrains Mono", "Cascadia Code", "SF Mono", Consolas, monospace;

  --link-color: #25638f;
  --tag-color: #2f6f9f;
  --inline-code-bg: #eaeef3;
  --code-block-bg: #f0f3f7;
  --code-block-border: #dbe2ea;
  --blockquote-border: #b9c8d6;
  --blockquote-color: #4a5866;
  --hr-color: #dbe2ea;
  --table-border-color: #dbe2ea;
  --table-stripe-bg: #f2f5f9;
  --md-char-color: #94a3b1;
  --meta-content-color: #7b8896;
  --meta-block-bg: #eef1f5;
  --mark-bg-color: #f6e7a8;
  --kbd-bg: #eef1f5;
  --kbd-border: #dbe2ea;
}

#write h1 { font-size: 1.9em; font-weight: 650; line-height: 1.25; letter-spacing: -0.012em; margin: 1.3em 0 0.45em; color: #141a20; }
#write h2 { font-size: 1.32em; font-weight: 650; line-height: 1.4; margin: 1.6em 0 0.4em; color: #141a20; }
#write h3 { font-size: 1.08em; font-weight: 600; margin: 1.3em 0 0.3em; }
#write h4 { font-size: 1em; font-weight: 600; letter-spacing: 0.01em; }
#write h5 { font-size: 0.94em; font-weight: 600; letter-spacing: 0.01em; }
#write h6 { font-size: 0.88em; font-weight: 600; letter-spacing: 0.01em; }

#write p { margin: 0 0 0.95em; }
#write a { color: var(--link-color); text-decoration: none; }
#write a:hover { text-decoration: underline; text-underline-offset: 2px; }
#write blockquote { border-left: 3px solid var(--blockquote-border); color: var(--blockquote-color); padding-left: 14px; }
#write code { color: #2a3a48; }
#write pre.md-fences { border-radius: 6px; }
#write hr { border-top: 1px solid var(--hr-color); }
#write table th { background: var(--side-bar-bg-color); font-weight: 600; }

/* 界面：标题栏和正文同底色，状态栏收成一行小字，不抢戏 */
.titlebar { background: var(--bg-color); }
.statusbar { letter-spacing: 0.02em; color: var(--control-text-color); }
`,Ce=`/* Fjord — dark variant. Same blue accent and Inter typography, deep fjord water. */
:root {
  --bg-color: #151a20;
  --text-color: #c9d3dd;
  --side-bar-bg-color: #11161b;
  --control-text-color: #94a4b3;
  --item-hover-bg-color: rgba(255, 255, 255, 0.055);
  --active-file-bg-color: #222b35;
  --active-file-border-color: #7fb3dc;
  --primary-color: #7fb3dc;
  --select-text-bg-color: #2f4f6b;
  --ui-border-color: #2a3541;

  --link-color: #8fc3ea;
  --tag-color: #7fb3dc;
  --inline-code-bg: #202833;
  --code-block-bg: #10151a;
  --code-block-border: #2a3541;
  --blockquote-border: #3b4a5a;
  --blockquote-color: #9ba9b7;
  --hr-color: #2a3541;
  --table-border-color: #2a3541;
  --table-stripe-bg: #1b222a;
  --md-char-color: #6f7f8e;
  --meta-content-color: #8b9aa9;
  --meta-block-bg: #1a2129;
  --mark-bg-color: #5a5128;
  --kbd-bg: #202833;
  --kbd-border: #36414d;

  --cm-keyword: #c792ea; --cm-number: #f78c6c; --cm-def: #82aaff; --cm-type: #ffcb6b;
  --cm-property: #82aaff; --cm-operator: #89ddff; --cm-comment: #7b858f; --cm-string: #c3e88d;
  --cm-string-2: #89ddff; --cm-meta: #ffcb6b; --cm-builtin: #82aaff; --cm-tag: #f07178;
  --cm-attribute: #ffcb6b; --cm-header: #f07178;
  color-scheme: dark;
}
#write h1, #write h2 { color: #e7eef6; }
#write code { color: #cfe3f5; }
.statusbar { color: #8b9aa9; }
`,we=`/* Morz "Paper & Ink" — 墨与纸。
   暖白纸面、黑体（无衬线）正文、朱印红做强调。层级靠字号与细线，不靠色块。 */
/* @settings
name: 墨与纸
id: paper
settings:
  -
    id: paper-section-mark
    title: Section sign before H2
    title.zh: 二级标题前的 § 标记
    type: class-toggle
    default: true
  -
    id: primary-color
    title: Accent color
    title.zh: 强调色（朱印红）
    type: variable-themed-color
    default-light: '#a53f2b'
    default-dark: '#d0785f'
*/

:root {
  --bg-color: #fbf9f4;
  --text-color: #1a1a1a;
  --side-bar-bg-color: #f4f0e6;
  --control-text-color: #55504a;
  --item-hover-bg-color: rgba(60, 45, 25, 0.06);
  --active-file-bg-color: rgba(165, 63, 43, 0.1);
  --active-file-border-color: #a53f2b;
  --primary-color: #a53f2b;
  --select-text-bg-color: #efdcb2;
  --ui-border-color: #e3ded3;
  /* 文件树层级线：淡墨细线，像纸上极轻的分栏——只够看清层级，不抢正文。 */
  --tree-guide-color: color-mix(in srgb, var(--text-color) 11%, transparent);
  --ui-font-size: 12.5px;

  /* 正文用无衬线（黑体）：屏幕阅读更利落；需要宋体/仿宋时可在设置 › 字体里单独选。 */
  --text-font: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", "Noto Sans CJK SC", "Source Han Sans SC", Arial, sans-serif;
  --write-font: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", "Noto Sans CJK SC", "Source Han Sans SC", Arial, sans-serif;
  --write-font-size: 16.5px;
  --write-line-height: 1.85;
  --write-max-width: 660px;
  --write-padding-x: 28px;
  --monospace: "JetBrains Mono", "Cascadia Code", Consolas, monospace;

  --link-color: #2f5a8a;
  --tag-color: #a53f2b;
  --inline-code-bg: #f0ebe0;
  --code-block-bg: #f4f0e6;
  --code-block-border: #e3ded3;
  --blockquote-border: #1a1a1a;
  --blockquote-color: #55504a;
  --hr-color: #ded8ca;
  --table-border-color: #ddd7c9;
  --table-stripe-bg: #f6f2e9;
  --md-char-color: #a49d92;
  --meta-content-color: #8d8780;
  --meta-block-bg: #f4f0e6;
  --mark-bg-color: #f3e3b8;
  --kbd-bg: #f0ebe0;
  --kbd-border: #ded8ca;
}

#write h1 { font-size: 2em; font-weight: 600; line-height: 1.3; letter-spacing: 0.01em; }
#write h2 { font-size: 1.45em; font-weight: 600; line-height: 1.5; letter-spacing: 0.01em; }
/* 标题只用字号与留白分级，不在前面加符号（曾用 § 标 H2，容易显得层级不一致） */
#write h3 { font-size: 1.2em; font-weight: 600; letter-spacing: 0.01em; }
#write h4 { font-size: 1.08em; font-weight: 600; letter-spacing: 0.02em; }
#write h5 { font-size: 1em; font-weight: 600; letter-spacing: 0.02em; }
#write h6 { font-size: 0.92em; font-weight: 600; letter-spacing: 0.02em; }

#write blockquote, #write .md-quote { border-left-width: 2px; }
#write blockquote { font-style: normal; padding-left: 16px; }

#write a {
  color: var(--link-color); text-decoration: none;
  border-bottom: 1px solid rgba(47, 90, 138, 0.32);
}
#write a:hover { border-bottom-color: var(--link-color); }

#write pre.md-fences { border-radius: 0; }
#write code { color: #4a443c; }
#write hr { height: 0; border-top: 1px solid var(--hr-color); background: none; }
#write table th { background: #f4f0e6; font-weight: 600; }

/* 界面：标签用小字距，状态栏像页脚的印次行 */
.titlebar { background: var(--bg-color); }
.statusbar { letter-spacing: 0.12em; font-size: 10px; text-transform: uppercase; color: var(--control-text-color); }

/* Default theme polish: a quiet paper grain, a vermilion caret, and a softer
   quote card. The colour variables stay unchanged for theme tests and export. */
:root {
  --caret-color: #a53f2b;
  --task-done-color: #8d8780;
}
.editor-pane {
  background-image:
    radial-gradient(900px 420px at 50% -8%, rgba(165, 63, 43, 0.035), transparent 65%),
    repeating-linear-gradient(90deg, rgba(60, 45, 25, 0.012) 0 1px, transparent 1px 4px);
}
#write blockquote {
  background: rgba(165, 63, 43, 0.035);
  border-radius: 2px;
}
#write h1 { font-size: 2.05em; }
#write table th { letter-spacing: 0.02em; }

body.paper-section-mark #write h2::before { content: "§ "; color: var(--primary-color); font-weight: 400; }
body.paper-section-mark #write li h2::before { content: none; }
`,Te=`/* Paper & Ink — dark variant. Warm ink-black paper, same vermilion and sans-serif body. */
:root {
  --bg-color: #1c1814;
  --text-color: #e6ddcf;
  --side-bar-bg-color: #17130f;
  --control-text-color: #b9ad9c;
  --item-hover-bg-color: rgba(255, 220, 180, 0.055);
  --active-file-bg-color: #2b221a;
  --active-file-border-color: #d0785f;
  --primary-color: #d0785f;
  --select-text-bg-color: #5a3b2d;
  --ui-border-color: #3a3127;
  /* 文件树层级线：暗纸上的一点淡墨（暗底对比低，比亮色版略深一档）。 */
  --tree-guide-color: color-mix(in srgb, var(--text-color) 14%, transparent);

  --link-color: #9fc0e4;
  --tag-color: #d0785f;
  --inline-code-bg: #2b221a;
  --code-block-bg: #14100d;
  --code-block-border: #3a3127;
  --blockquote-border: #d0785f;
  --blockquote-color: #c0b3a2;
  --hr-color: #3a3127;
  --table-border-color: #3a3127;
  --table-stripe-bg: #221c16;
  --md-char-color: #7d7264;
  --meta-content-color: #a29686;
  --meta-block-bg: #241d17;
  --mark-bg-color: #5c4a22;
  --kbd-bg: #2b221a;
  --kbd-border: #3a3127;

  --cm-keyword: #c792ea; --cm-number: #f78c6c; --cm-def: #82aaff; --cm-type: #ffcb6b;
  --cm-property: #82aaff; --cm-operator: #89ddff; --cm-comment: #7b858f; --cm-string: #c3e88d;
  --cm-string-2: #89ddff; --cm-meta: #ffcb6b; --cm-builtin: #82aaff; --cm-tag: #f07178;
  --cm-attribute: #ffcb6b; --cm-header: #f07178;
  color-scheme: dark;
}
#write code { color: #f0e6d6; }
#write table th { background: #241d17; }
#write a { border-bottom-color: rgba(159, 192, 228, 0.4); }
.statusbar { color: #a29686; }

/* Dark paper: same grain, warmed for the ink-black surface. */
:root { --caret-color: #d0785f; --task-done-color: #a29686; }
.editor-pane {
  background-image:
    radial-gradient(900px 420px at 50% -8%, rgba(208, 120, 95, 0.045), transparent 65%),
    repeating-linear-gradient(90deg, rgba(255, 220, 180, 0.008) 0 1px, transparent 1px 4px);
}
#write blockquote { background: rgba(208, 120, 95, 0.055); }
`,Ee=`/* Morz "Index" — 索引卡。
   桌面是暖灰的纸板，正文是一张带索引标签的卡片：卡片外有阴影，章节左侧有彩色标签。 */
/* @settings
name: 索引卡
id: index
settings:
  -
    id: card-tab
    title: Heading band color
    title.zh: 标题色带颜色
    type: variable-themed-color
    default-light: '#b8623f'
    default-dark: '#d08a6a'
  -
    id: index-no-bars
    title: Hide heading bands
    title.zh: 隐藏标题色带
    type: class-toggle
    default: false
*/

:root {
  --bg-color: #ded5c3;
  --text-color: #23201b;
  --side-bar-bg-color: #e6ddca;
  --control-text-color: #5b5449;
  --item-hover-bg-color: rgba(60, 45, 25, 0.08);
  --active-file-bg-color: #f7f1e2;
  --active-file-border-color: #b8623f;
  --primary-color: #b8623f;
  --select-text-bg-color: #e8d7ae;
  --ui-border-color: rgba(90, 72, 45, 0.22);

  --text-font: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, system-ui, sans-serif;
  --write-font: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, system-ui, sans-serif;
  --write-font-size: 15.5px;
  --write-line-height: 1.75;
  --write-max-width: 700px;
  --write-padding-x: 46px;
  --monospace: "Cascadia Code", "JetBrains Mono", Consolas, monospace;

  --card-bg: #f4eee0;
  --card-2: #ece4d2;
  --card-border: #cfc4ae;
  --card-tab: #b8623f;

  --link-color: #3f5878;
  --tag-color: #b8623f;
  --inline-code-bg: #ece4d2;
  --code-block-bg: #20201c;
  --code-block-border: #20201c;
  --blockquote-border: #8a6a2f;
  --blockquote-color: #5b5449;
  --hr-color: #cfc4ae;
  --table-border-color: #cfc4ae;
  --table-stripe-bg: #ece4d2;
  --md-char-color: #8e8575;
  --meta-content-color: #8e8575;
  --meta-block-bg: #ece4d2;
  --mark-bg-color: #f2e0a8;
  --kbd-bg: #ece4d2;
  --kbd-border: #cfc4ae;
}

/* 卡片本身：编辑器里 #write 就是 .cm-content，导出时是一个 div，两种形态都成立 */
#write, #write.cm-content {
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 2px;
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.05), 0 12px 34px rgba(40, 32, 20, 0.12);
}
#write.cm-content { margin: 26px auto 40px; padding-bottom: 30vh; }
#write { margin: 26px auto 40px; }

/* 桌面：两层很淡的斑，别做成一整块均匀的米色 */
.editor-pane {
  background-image:
    radial-gradient(circle at 20% 30%, rgba(255, 255, 255, 0.22) 0 40%, transparent 41%),
    radial-gradient(circle at 78% 70%, rgba(0, 0, 0, 0.035) 0 35%, transparent 36%);
  background-size: 420px 420px, 380px 380px;
}

#write h1 { font-size: 1.95em; font-weight: 600; line-height: 1.3; letter-spacing: -0.01em; }
/* 索引标签：每级标题左边一条色带 */
#write h2 {
  font-size: 1.05em; font-weight: 600;
  border-left: 3px solid var(--card-tab); padding-left: 10px;
}
#write h3 { font-size: 1em; font-weight: 600; border-left: 2px solid #4f6b4a; padding-left: 9px; }
#write h4 { font-size: 0.96em; font-weight: 600; }
#write h5 { font-size: 0.92em; font-weight: 600; }
#write h6 { font-size: 0.88em; font-weight: 600; }

/* 双链/链接做成一张小标签 */
#write a {
  color: var(--text-color); text-decoration: none;
  background: var(--card-2); border: 1px solid var(--card-border); border-radius: 2px;
  padding: 0 4px;
}
#write a:hover { background: #fffaf0; }

#write blockquote { font-style: normal; background: var(--card-2); border-left-width: 3px; padding-left: 14px; padding-right: 14px; }
#write pre.md-fences { color: #d8d2c4; border-radius: 0; }
#write code { color: #7a4a2f; }
/* 显式给浅色：这里的 code 规则会被适配成整行 .md-fences 的颜色 */
#write pre.md-fences code { color: #d8d2c4; }
#write table th { background: var(--card-2); font-weight: 600; }
#write hr { height: 0; border-top: 1px dashed var(--hr-color); background: none; }

/* 状态栏与正文卡片同底色，不再是一条深色标签 */
.statusbar { background: var(--card-bg); color: var(--control-text-color); border-top-color: var(--card-border); letter-spacing: 0.08em; }
.titlebar { background: var(--card-2); border-bottom-color: rgba(90, 72, 45, 0.18); }

body.index-no-bars #write h2, body.index-no-bars #write h3 { border-left: 0; padding-left: 0; }
`,De=`/* Index Card — dark variant. A warm charcoal card box, same terracotta tabs. */
:root {
  --bg-color: #171512;
  --text-color: #e6dfd2;
  --side-bar-bg-color: #201c17;
  --control-text-color: #b9ae9b;
  --item-hover-bg-color: rgba(255, 230, 190, 0.055);
  --active-file-bg-color: #2b251d;
  --active-file-border-color: #d08a6a;
  --primary-color: #d08a6a;
  --select-text-bg-color: #5a4030;
  --ui-border-color: rgba(230, 210, 175, 0.18);

  --card-bg: #24201a;
  --card-2: #2b261e;
  --card-border: #3d362b;
  --card-tab: #d08a6a;

  --link-color: #a9c3df;
  --tag-color: #d08a6a;
  --inline-code-bg: #2b261e;
  --code-block-bg: #0f0e0c;
  --code-block-border: #2f2a22;
  --blockquote-border: #b08a4e;
  --blockquote-color: #c9bfae;
  --hr-color: #3d362b;
  --table-border-color: #3d362b;
  --table-stripe-bg: #221e18;
  --md-char-color: #8a7f6e;
  --meta-content-color: #a89d8b;
  --meta-block-bg: #2b261e;
  --mark-bg-color: #5a4a24;
  --kbd-bg: #2b261e;
  --kbd-border: #3d362b;

  --cm-keyword: #c792ea; --cm-number: #f78c6c; --cm-def: #82aaff; --cm-type: #ffcb6b;
  --cm-property: #82aaff; --cm-operator: #89ddff; --cm-comment: #8a8072; --cm-string: #c3e88d;
  --cm-string-2: #89ddff; --cm-meta: #ffcb6b; --cm-builtin: #82aaff; --cm-tag: #f07178;
  --cm-attribute: #ffcb6b; --cm-header: #f07178;
  color-scheme: dark;
}
#write, #write.cm-content {
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.3), 0 12px 34px rgba(0, 0, 0, 0.4);
}
.editor-pane {
  background-image:
    radial-gradient(circle at 20% 30%, rgba(255, 240, 220, 0.035) 0 40%, transparent 41%),
    radial-gradient(circle at 78% 70%, rgba(0, 0, 0, 0.28) 0 35%, transparent 36%);
}
#write a:hover { background: #322b22; }
#write code { color: #e3b18f; }
#write h3 { border-left-color: #8fae86; }
/* 状态栏与正文卡片同底色 */
.statusbar { background: var(--card-bg); color: var(--control-text-color); border-top-color: var(--card-border); }
.titlebar { background: var(--card-2); border-bottom-color: rgba(230, 210, 175, 0.12); }
`,Oe=`/* Morz "Broadsheet" — 报刊。
   报纸感：暖纸白、高对比衬线、两端对齐、细线分隔；版口骨架保留（h1 报头粗线、
   h2 版口细线）。质感吸收自 Clay 主题：陶土橙两级强调——文本级 #ae5630（链接、
   标签，达 WCAG AA），装饰级 #d97757（引用条、光标、列表记号、悬停底色）；
   引用块暖灰底、卡片化表格、图片浮起阴影、键帽立体感。 */
/* @settings
name: 报刊
id: broadsheet
settings:
  -
    id: accent-decor
    title: Decorative accent
    title.zh: 装饰强调色
    type: variable-themed-color
    default-light: '#d97757'
    default-dark: '#d97757'
  -
    id: broadsheet-no-rules
    title: Hide heading rules
    title.zh: 隐藏标题分隔线
    type: class-toggle
    default: false
*/

:root {
  --bg-color: #f8f8f6;
  --text-color: #1c1a17;
  --side-bar-bg-color: #efeeeb;
  --control-text-color: #6b6862;
  --item-hover-bg-color: rgba(217, 119, 87, 0.08);
  --active-file-bg-color: rgba(217, 119, 87, 0.12);
  --active-file-border-color: #d97757;
  --primary-color: #ae5630;
  --select-text-bg-color: #f0d8ce;
  --ui-border-color: #dededc;
  /* 文件树层级线：报纸版面的细栏线——低调的墨灰，只做背景骨架。 */
  --tree-guide-color: color-mix(in srgb, var(--text-color) 18%, transparent);

  --text-font: "Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, "Songti SC", "STSong", "Noto Serif CJK SC", "PingFang SC", "Hiragino Sans GB", -apple-system, system-ui, serif;
  --write-font: "Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, "Songti SC", "STSong", "Noto Serif CJK SC", "PingFang SC", "Hiragino Sans GB", -apple-system, system-ui, serif;
  --write-font-size: 15.5px;
  --write-line-height: 1.8;
  --write-max-width: 680px;
  --write-padding-x: 40px;
  --monospace: "JetBrains Mono", "Cascadia Code", Consolas, monospace;

  /* 陶土橙两级：--primary-color 上文字（可读达标），--accent-decor 仅作装饰 */
  --accent-decor: #d97757;
  --caret-color: #d97757;
  --quote-bg: #efeeeb;
  --link-color: #ae5630;
  --tag-color: #ae5630;
  --inline-code-bg: #efeeeb;
  --inline-code-border: #e0e0dc;
  --inline-code-color: #a8433b;
  --code-block-bg: #fcfcfa;
  --code-block-border: #e6e6e2;
  --blockquote-border: #d97757;
  --blockquote-color: #373734;
  --hr-color: #dededc;
  --table-border-color: #cdcdc9;
  --table-row-line: rgba(28, 26, 23, 0.12);
  --table-hover-bg: rgba(217, 119, 87, 0.05);
  --table-stripe-bg: #f4f4f1;
  --md-char-color: #a49b8c;
  --meta-content-color: #7d7568;
  --meta-block-bg: #efeeeb;
  --mark-bg-color: #f0e2b6;
  --kbd-bg: #f4f4f1;
  --kbd-border: #dededc;
}

/* Clay 排版基线：字距 0.02em、表格数字、陶土光标。
   组合 #write p 让 live 适配映射存活（纯 #write 会被丢弃）；字距与数字变体可继承。 */
#write, #write p { letter-spacing: 0.02em; font-variant-numeric: tabular-nums; caret-color: var(--accent-decor); }
#write p { hyphens: auto; margin: 0 0 0.9em; }
#write h1 {
  font-size: 2.25em; font-weight: 600; line-height: 1.15; letter-spacing: -0.015em;
  margin: 1.1em 0 0.45em; padding-bottom: 0.22em; border-bottom: 2px solid var(--text-color);
}
#write h2 {
  font-size: 1.28em; font-weight: 600; line-height: 1.4;
  margin: 1.5em 0 0.35em; padding-top: 0.5em; border-top: 1px solid var(--hr-color);
}
#write h3 { font-size: 1.06em; font-style: italic; font-weight: 600; margin: 1.2em 0 0.25em; }
#write h4 { font-size: 1em; font-weight: 600; letter-spacing: 0.02em; }
#write h5 { font-size: 0.95em; font-weight: 600; letter-spacing: 0.02em; }
#write h6 { font-size: 0.9em; font-weight: 600; letter-spacing: 0.02em; }

#write a { color: var(--link-color); text-decoration: none; border-bottom: 1px solid transparent; transition: border-color 0.2s ease; }
#write a:hover { border-bottom-color: currentColor; }
#write ul li::marker { color: var(--accent-decor); }
#write ol li::marker { color: var(--primary-color); }

#write blockquote {
  border-left: 4px solid var(--accent-decor);
  background: var(--quote-bg);
  border-radius: 0 8px 8px 0;
  padding: 0.5em 1.2em;
  color: var(--blockquote-color);
}
#write blockquote p { margin: 0.45em 0; }

#write code {
  font-size: 0.88em; font-weight: 600; color: var(--inline-code-color);
  border: 1px solid var(--inline-code-border); border-radius: 4px; padding: 0.08em 0.3em;
}
#write pre.md-fences code { border: 0; padding: 0; font-weight: inherit; color: inherit; }
/* 实时编辑区里代码围栏是连续行，适配器会丢弃 border/padding/box-shadow
   （见 themes.ts 的 liveDeclarations），所以圆角与阴影只在导出/打印时出现。 */
#write pre.md-fences { border-radius: 10px; box-shadow: 0 1px 3px rgba(28, 26, 23, 0.04); }
#write kbd { border-color: var(--kbd-border); background: var(--kbd-bg); }

/* 表格：Clay 式圆角卡片，行线仍是报纸细线 */
#write table {
  font-size: 0.95em;
  border-collapse: separate; border-spacing: 0;
  border: 1px solid var(--table-border-color);
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(28, 26, 23, 0.04);
}
#write table th, #write table td { border: 0; border-bottom: 1px solid var(--table-row-line); }
#write table th { background: var(--table-stripe-bg); border-bottom: 2px solid var(--table-border-color); font-weight: 600; }
#write table tr:last-child td { border-bottom: 0; }
#write table tbody tr:hover { background: var(--table-hover-bg); }
#write hr { height: 0; background: transparent; border: 0; border-top: 1px solid var(--hr-color); margin: 2.5em 0; }
#write img { border-radius: 8px; box-shadow: 0 4px 16px rgba(28, 26, 23, 0.08); }

/* 界面：像报纸的版口，标题栏与状态栏都用同一种编辑体 */
.titlebar { background: var(--bg-color); }
.statusbar { letter-spacing: 0.08em; font-size: 10.5px; color: var(--control-text-color); }

body.broadsheet-no-rules #write h1 { border-bottom: 0; }
body.broadsheet-no-rules #write h2 { border-top: 0; padding-top: 0; }
`,ke=`/* Broadsheet — dark variant. 夜版新闻纸：Clay 式暖黑底、陶土橙强调；
   版口骨架与质感规则与浅色逐条对称（Clay 的做法：两文件同构成对修改）。 */
:root {
  --bg-color: #1f1f1e;
  --text-color: #d5d4cb;
  --side-bar-bg-color: #181817;
  --control-text-color: #a5a299;
  --item-hover-bg-color: rgba(217, 119, 87, 0.10);
  --active-file-bg-color: rgba(217, 119, 87, 0.14);
  --active-file-border-color: #d97757;
  --primary-color: #d97757;
  --select-text-bg-color: rgba(217, 119, 87, 0.26);
  --ui-border-color: #37352f;

  --link-color: #d97757;
  --tag-color: #d97757;
  --inline-code-bg: #2a2825;
  --inline-code-border: #3a3833;
  --inline-code-color: #e08b6d;
  --code-block-bg: #171615;
  --code-block-border: #37352f;
  --blockquote-border: #d97757;
  --blockquote-color: #c2bfb4;
  --hr-color: #37352f;
  --table-border-color: #45423b;
  --table-row-line: rgba(213, 212, 203, 0.12);
  --table-hover-bg: rgba(217, 119, 87, 0.07);
  --table-stripe-bg: #242322;
  --md-char-color: #8f8577;
  --meta-content-color: #a79c8c;
  --meta-block-bg: #242322;
  --mark-bg-color: #5a4e2a;
  --kbd-bg: #2a2825;
  --kbd-border: #37352f;

  /* 深色下两级强调合并为陶土橙（暖黑底上 4.7:1） */
  --accent-decor: #d97757;
  --caret-color: #d97757;
  --quote-bg: #262524;

  --cm-keyword: #c792ea; --cm-number: #f78c6c; --cm-def: #82aaff; --cm-type: #ffcb6b;
  --cm-property: #82aaff; --cm-operator: #89ddff; --cm-comment: #7b858f; --cm-string: #c3e88d;
  --cm-string-2: #89ddff; --cm-meta: #ffcb6b; --cm-builtin: #82aaff; --cm-tag: #f07178;
  --cm-attribute: #ffcb6b; --cm-header: #f07178;
  color-scheme: dark;
}

/* 排版基线：与浅色逐条对称；组合 #write p 让 live 适配映射存活。 */
#write, #write p { letter-spacing: 0.02em; font-variant-numeric: tabular-nums; caret-color: var(--accent-decor); }
#write p { hyphens: auto; margin: 0 0 0.9em; }
#write h1 {
  font-size: 2.25em; font-weight: 600; line-height: 1.15; letter-spacing: -0.015em;
  margin: 1.1em 0 0.45em; padding-bottom: 0.22em; border-bottom: 2px solid var(--text-color);
}
#write h2 {
  font-size: 1.28em; font-weight: 600; line-height: 1.4;
  margin: 1.5em 0 0.35em; padding-top: 0.5em; border-top: 1px solid var(--hr-color);
}
#write h3 { font-size: 1.06em; font-style: italic; font-weight: 600; margin: 1.2em 0 0.25em; }
#write h4, #write h5, #write h6 { font-weight: 600; letter-spacing: 0.02em; }

#write a { color: var(--link-color); text-decoration: none; border-bottom: 1px solid transparent; transition: border-color 0.2s ease; }
#write a:hover { border-bottom-color: currentColor; }
#write ul li::marker { color: var(--accent-decor); }
#write ol li::marker { color: var(--primary-color); }

#write blockquote {
  border-left: 4px solid var(--accent-decor);
  background: var(--quote-bg);
  border-radius: 0 8px 8px 0;
  padding: 0.5em 1.2em;
  color: var(--blockquote-color);
}
#write blockquote p { margin: 0.45em 0; }

#write code {
  font-size: 0.88em; font-weight: 600; color: var(--inline-code-color);
  border: 1px solid var(--inline-code-border); border-radius: 4px; padding: 0.08em 0.3em;
}
#write pre.md-fences code { border: 0; padding: 0; font-weight: inherit; color: inherit; }
/* 同浅色：实时区是连续行，适配器丢弃 border/padding/box-shadow，圆角只在导出时生效。 */
#write pre.md-fences { border-radius: 10px; box-shadow: 0 1px 4px rgba(0, 0, 0, 0.3); }
#write kbd { border-color: var(--kbd-border); background: var(--kbd-bg); }

/* 表格：圆角卡片 + 夜间细线 */
#write table {
  font-size: 0.95em;
  border-collapse: separate; border-spacing: 0;
  border: 1px solid var(--table-border-color);
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
}
#write table th, #write table td { border: 0; border-bottom: 1px solid var(--table-row-line); }
#write table th { background: var(--table-stripe-bg); border-bottom: 2px solid var(--table-border-color); font-weight: 600; }
#write table tr:last-child td { border-bottom: 0; }
#write table tbody tr:hover { background: var(--table-hover-bg); }
#write hr { height: 0; background: transparent; border: 0; border-top: 1px solid var(--hr-color); margin: 2.5em 0; }
#write img { border-radius: 8px; box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4); }

.statusbar { color: #a79c8c; }
`,Ae=`/* Morz "Plain" — 素读。
   只服务阅读的中性主题：不暖、不冷、几乎无色。界面只有两种底色——
   侧栏、顶栏、状态栏、右栏、工作区同属界面层（#f4f4f4），笔记正文是一张白纸（#ffffff）。
   正文按长文阅读调：行高 1.8、段距 1.1em、正文色 #353535，加粗只到 600。
   标题层级靠字号、字重与留白区分，只有 H1 顶部一段短线；表格去掉外框只留发丝横线。
   版式色值全部写成显式色，不用 color-mix，macOS 12 的 WebKit 也能用。 */
/* @settings
name: 素读
id: plain
settings:
  -
    id: plain-no-h1-mark
    title: Hide the H1 top mark
    title.zh: 隐藏 H1 顶部短线
    type: class-toggle
    default: false
  -
    id: primary-color
    title: Accent color
    title.zh: 强调色
    type: variable-themed-color
    default-light: '#2f6289'
    default-dark: '#8fb6d4'
*/

:root {
  --bg-color: #ffffff;
  --text-color: #353535;
  --side-bar-bg-color: #f4f4f4;
  --control-text-color: #616161;
  --item-hover-bg-color: rgba(0, 0, 0, 0.045);
  --active-file-bg-color: #e9e9e9;
  --active-file-border-color: #2f6289;
  --primary-color: #2f6289;
  --select-text-bg-color: #dce6ee;
  --ui-border-color: #e3e3e3;
  --ui-font-size: 13px;

  --text-font: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Helvetica Neue", Arial, system-ui, sans-serif;
  --write-font: var(--text-font);
  --write-font-size: 16.5px;
  --write-line-height: 1.8;
  --write-padding-x: 32px;
  --monospace: "JetBrains Mono", "Cascadia Code", "SF Mono", Consolas, monospace;

  /* 阅读版式的几个色：细线、引用底、代码底、纸面边框。 */
  --plain-card-border: rgba(0, 0, 0, 0.08);
  --plain-rule: #e8e8e8;
  --plain-quote-fill: #f6f7f8;
  --plain-quote-rule: #c6d0d8;
  --plain-code-fill: #f6f6f6;
  --plain-code-border: #e6e6e6;
  --plain-heading-mark: #b9c4cd;
  --plain-link-hover: rgba(47, 98, 137, 0.08);

  --link-color: #2f6289;
  --tag-color: #5c5c5c;
  --tag-background: #f0f0f0;
  --inline-code-bg: var(--plain-code-fill);
  --code-block-bg: var(--plain-code-fill);
  --code-block-border: var(--plain-code-border);
  --blockquote-border: var(--plain-quote-rule);
  --blockquote-color: #4f4f4f;
  --hr-color: var(--plain-rule);
  --table-border-color: var(--plain-rule);
  --table-stripe-bg: transparent;
  --md-char-color: #9a9a9a;
  --meta-content-color: #7a7a7a;
  --meta-block-bg: #f4f4f4;
  --mark-bg-color: #f0edda;
  --kbd-bg: #f4f4f4;
  --kbd-border: #dcdcdc;
  --task-done-color: #8f8f8f;
  --print-bg: #ffffff;
}

/* 两种底色：界面层（侧栏/顶栏/状态栏/右栏/工具栏/工作区）同色，
   笔记正文是一张浮在其中的纸（学索引卡的分层，但不带卡片标签与暖色）。
   顶栏与状态栏默认跟纸面同色（--ui-bg），侧栏默认是 4.5% 前景混色，
   这里统一并回界面层；编辑器工作区也刷成界面色，纸面只在 #write 上。 */
.titlebar,
.statusbar,
.right-panel,
.sidebar,
.editor-pane { background: var(--side-bar-bg-color); }
/* 工具栏背景：用户显式设置过 --toolbar-bg 时仍然听用户的。 */
.toolbar-bar { background: var(--toolbar-bg, var(--side-bar-bg-color)); }

/* 纸面：实时编辑的 #write 就是 .cm-content，导出时是普通 div。
   边框、圆角与阴影只给编辑器里的纸，导出/打印仍是一整页白纸。 */
#write { background: var(--bg-color); }
#write.cm-content {
  margin: 22px auto 40px;
  border: 1px solid var(--plain-card-border);
  border-radius: 10px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.03), 0 6px 24px rgba(0, 0, 0, 0.05);
}

/* 正文：与界面同字号起点，行距和段距按长文阅读放宽。 */
#write {
  color: var(--text-color);
  font-size: calc(var(--write-font-size, 16.5px) * var(--morz-zoom, 1));
  line-height: var(--write-line-height, 1.8);
  letter-spacing: 0;
}
#write p { margin: 0 0 1.1em; line-height: var(--write-line-height, 1.8); letter-spacing: 0; }

/* 标题与正文同色，层级只靠字号、字重和留白。
   上下间距写成 padding 而不是 margin：实时编辑区只认 padding（margin 会被适配器
   转成 padding），这样阅读模式与编辑区的节奏一致。 */
#write h1, #write h2, #write h3, #write h4, #write h5, #write h6 {
  margin: 0;
  color: var(--text-color);
  letter-spacing: 0;
  overflow-wrap: anywhere;
}
/* H1：顶部一段低饱和短线；不用通栏底线，也不用左侧色条。 */
#write h1 {
  font-size: 1.62em;
  font-weight: 600;
  line-height: 1.35;
  padding: 1.15em 0 0.62em;
  background-image: linear-gradient(var(--plain-heading-mark), var(--plain-heading-mark));
  background-repeat: no-repeat;
  background-size: 1.3em 2px;
  background-position: left 0.6em;
}
/* H2：只靠字号、字重和上方留白分节，不画线。 */
#write h2 {
  font-size: 1.3em;
  font-weight: 600;
  line-height: 1.45;
  padding: 1.5em 0 0.45em;
}
/* H3-H5：只靠字号、字重和留白，不画折角、短线或竖线。 */
#write h3 {
  font-size: 1.14em;
  font-weight: 600;
  line-height: 1.45;
  padding: 1.35em 0 0.4em;
}
#write h4 {
  font-size: 1.02em;
  font-weight: 600;
  line-height: 1.5;
  padding: 1.25em 0 0.42em;
}
#write h5 {
  font-size: 1em;
  font-weight: 600;
  line-height: 1.5;
  padding: 1.15em 0 0.35em;
}
#write h6 {
  font-size: 0.96em;
  font-weight: 600;
  line-height: 1.5;
  letter-spacing: 0.015em;
  padding: 1.05em 0 0.3em;
  color: var(--meta-content-color);
}
/* 加粗只强调到 600：中性风里 700 会显得整页在喊。 */
#write strong, #write b { font-weight: 600; }

/* 实时编辑：Markdown 的空行本身占一行高度，标题再套阅读版式的上留白会显空。
   这里只收紧实时区的上下留白，阅读模式与导出仍用上面的值；H1 短线的位置
   也跟着 padding 一起挪，否则会落进空白里。 */
#write .cm-line.md-h1 { padding-top: 0.7em; padding-bottom: 0.45em; background-position: left 0.25em; }
#write .cm-line.md-h2 { padding-top: 0.65em; padding-bottom: 0.3em; }
#write .cm-line.md-h3 { padding-top: 0.6em; padding-bottom: 0.25em; }
#write .cm-line.md-h4 { padding-top: 0.55em; padding-bottom: 0.25em; }
#write .cm-line.md-h5 { padding-top: 0.5em; padding-bottom: 0.2em; }
#write .cm-line.md-h6 { padding-top: 0.45em; padding-bottom: 0.15em; }

/* 列表：缩进比默认浅，项与项之间留一点气。 */
#write ul, #write ol { margin: 0.5em 0 1em; padding-left: 1.25em; }
#write li { line-height: 1.7; }
#write li + li { margin-top: 0.28em; }
#write li > p { margin: 0 0 0.3em; }

/* 引用：浅底 + 2px 细竖线，整块不斜体。 */
#write blockquote {
  margin: 1.1em 0;
  padding: 0.55em 1em;
  border-left: 2px solid var(--blockquote-border);
  border-radius: 4px;
  background: var(--plain-quote-fill);
  color: var(--blockquote-color);
  font-style: normal;
  font-weight: inherit;
}
#write blockquote p:last-child { margin-bottom: 0; }

/* 实时编辑：引用是逐行渲染的，每行都套一次上下间距会在引用内部拉出空隙。
   只在首行留上间距、末行留下间距，行与行贴着；圆角也只给首尾行。
   限定 :not(.md-alert)：Callout 自己的卡片圆角不能被改成 4px。 */
#write .cm-line.md-quote:not(.md-alert) { padding-top: 0; padding-bottom: 0; border-radius: 0; }
#write .cm-line.md-quote-first:not(.md-alert) { padding-top: 1.05em; border-radius: 4px 4px 0 0; }
#write .cm-line.md-quote-last:not(.md-alert) { padding-bottom: 1.05em; border-radius: 0 0 4px 4px; }

/* 链接：虚线仅在下方，悬停加粗一格并给一层极浅底。 */
#write a {
  color: var(--link-color);
  font-weight: inherit;
  text-decoration: underline;
  text-decoration-style: dotted;
  text-decoration-thickness: 1px;
  text-underline-offset: 3px;
}
#write a:hover { text-decoration-thickness: 1.5px; background: var(--plain-link-hover); }
#write a:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; border-radius: 2px; }

/* 表格：无外框、无斑马纹，只有行间发丝线；首尾单元格与正文齐头。 */
#write table {
  width: 100%;
  margin: 0.9em 0;
  border: 0;
  border-collapse: collapse;
  border-spacing: 0;
  font-size: 1em;
  line-height: 1.62;
}
#write table th, #write table td {
  padding: 0.6em 0.65em;
  border: 0;
  border-bottom: 1px solid var(--plain-rule);
  background: transparent;
  color: var(--text-color);
  font-weight: 400;
  text-align: left;
  vertical-align: middle;
  overflow-wrap: break-word;
}
#write table th { font-weight: 600; background: transparent; }
#write table tr:nth-child(2n) { background: transparent; }
#write table tbody tr:last-child td { border-bottom: 0; }
#write table tr > :first-child { padding-left: 0; }
#write table tr > :last-child { padding-right: 0; }

/* 代码：行内与块都走同一种浅灰面，块加一条细边框和 8px 圆角。 */
#write code {
  padding: 0.12em 0.32em;
  border: 0;
  border-radius: 4px;
  background: var(--inline-code-bg);
  color: var(--text-color);
  font-size: 0.88em;
}
#write pre.md-fences {
  padding: 0.85em 1em;
  border: 1px solid var(--code-block-border);
  border-radius: 8px;
  background: var(--code-block-bg);
  line-height: 1.6;
}
#write pre.md-fences code { padding: 0; border: 0; border-radius: 0; background: transparent; font-size: 1em; }

/* 分隔线、标记、键帽、脚注：都只留一根发丝线或一层浅底。 */
#write hr { height: 0; margin: 2em 0; border: 0; border-top: 1px solid var(--hr-color); background: none; }
#write mark { background: var(--mark-bg-color); color: inherit; }
#write kbd { border-color: var(--kbd-border); background: var(--kbd-bg); }
#write .footnotes { border-top: 1px solid var(--plain-rule); margin-top: 1.6em; padding-top: 0.7em; }

body.plain-no-h1-mark #write h1 { background-image: none; }
`,je=`/* Plain — dark variant. 同一种中性，仍然是两种底色：
   界面层（侧栏/顶栏/状态栏/右栏/工作区）#1c1d21，笔记纸面 #26272b。
   纸面比界面亮一档，像灯下的一张纸；正文色 #e5e6e8，强调只到低饱和蓝。 */
:root {
  --bg-color: #26272b;
  --text-color: #e5e6e8;
  --side-bar-bg-color: #1c1d21;
  --control-text-color: #b0b3ba;
  --item-hover-bg-color: rgba(255, 255, 255, 0.055);
  --active-file-bg-color: #2b2d33;
  --active-file-border-color: #8fb6d4;
  --primary-color: #8fb6d4;
  --select-text-bg-color: #32485c;
  --ui-border-color: rgba(255, 255, 255, 0.10);

  --plain-card-border: rgba(255, 255, 255, 0.07);
  --plain-rule: #34363b;
  --plain-quote-fill: #2c2d32;
  --plain-quote-rule: #3d454e;
  --plain-code-fill: #2b2c31;
  --plain-code-border: #34363b;
  --plain-heading-mark: #4c545d;
  --plain-link-hover: rgba(157, 196, 224, 0.10);

  --link-color: #9dc4e0;
  --tag-color: #b9bcc2;
  --tag-background: #2f3035;
  --blockquote-color: #b9bcc2;
  --md-char-color: #6f737a;
  --meta-content-color: #9a9ea6;
  --meta-block-bg: #212226;
  --mark-bg-color: #46401f;
  --kbd-bg: #2b2c31;
  --kbd-border: #3a3d43;
  --task-done-color: #7d8188;
  --print-bg: #26272b;
  color-scheme: dark;
}
`,Me=`/* Morz "Night" — 夜色。蓝灰暗底、纸白正文，强调色是月光蓝。 */
/* @settings
name: 夜色
id: night
settings:
  -
    id: primary-color
    title: Accent color
    title.zh: 强调色
    type: variable-themed-color
    default-light: '#3577a8'
    default-dark: '#a3d5fe'
*/

:root {
  --bg-color: #363b40; --text-color: #b8bfc6; --side-bar-bg-color: #2e3033; --control-text-color: #b7b7b7;
  --item-hover-bg-color: #70717d; --active-file-bg-color: #4a4f55; --active-file-border-color: #b8bfc6;
  --primary-color: #a3d5fe; --window-border: 1px solid #555; --select-text-bg-color: #4a89dc; --caret-color: #ffffff;
  --text-font: "Helvetica Neue", Helvetica, Arial, -apple-system, "Segoe UI", "PingFang SC", "Hiragino Sans GB", system-ui, sans-serif;
  --monospace: ui-monospace, Menlo, Consolas, monospace;
  --code-block-bg: #333639; --code-block-border: #4a4f55; --inline-code-bg: #4a4f55; --blockquote-border: #474d54; --blockquote-color: #9da5ad;
  --hr-color: #474d54; --table-border-color: #474d54; --table-stripe-bg: #3d4248; --md-char-color: #6c727a; --meta-content-color: #8b939b;
  --mark-bg-color: #5c5a3a; --link-color: #e0e0e0; --tag-color: #a3d5fe; --meta-block-bg: #303437; --kbd-bg: #44494f; --kbd-border: #5b6168;
  --search-hit-bg-color: rgba(255, 200, 0, 0.35); --h6-color: #9da5ad;
  --cm-keyword: #c792ea; --cm-number: #f78c6c; --cm-def: #82aaff; --cm-type: #ffcb6b; --cm-property: #82aaff; --cm-operator: #89ddff;
  --cm-comment: #7b858f; --cm-string: #c3e88d; --cm-string-2: #89ddff; --cm-meta: #ffcb6b; --cm-builtin: #82aaff; --cm-tag: #f07178; --cm-attribute: #ffcb6b; --cm-header: #f07178;
  color-scheme: dark;
}
#write h1, #write h2, #write h3, #write h4, #write h5, #write h6 { color: #dedede; }
#write h1 { font-size: 2.2em; border-bottom: 1px solid #474d54; padding-bottom: 0.3em; }
#write h2 { font-size: 1.8em; border-bottom: 1px solid #474d54; padding-bottom: 0.3em; }
#write strong { color: #dedede; }
#write a { color: #e0e0e0; text-decoration: underline; }
#write table th { background: #3d4248; }
`,Ne=`/* Night — light variant. Same moonlight blue, now on a cool paper white. */
:root {
  --bg-color: #f4f6f8;
  --text-color: #2b3137;
  --side-bar-bg-color: #eceff2;
  --control-text-color: #5f6a73;
  --item-hover-bg-color: rgba(30, 40, 50, 0.05);
  --active-file-bg-color: #e1e6eb;
  --active-file-border-color: #3577a8;
  --primary-color: #3577a8;
  --window-border: 1px solid #d8dee4;
  --select-text-bg-color: #cfe1f0;
  --caret-color: #1f2933;

  --code-block-bg: #f0f3f5;
  --code-block-border: #d8dee4;
  --inline-code-bg: #e8ecef;
  --blockquote-border: #b8c2cb;
  --blockquote-color: #56616b;
  --hr-color: #d8dee4;
  --table-border-color: #d8dee4;
  --table-stripe-bg: #eef2f5;
  --md-char-color: #8a959e;
  --meta-content-color: #7a858e;
  --mark-bg-color: #f6e7a8;
  --link-color: #2f6f9f;
  --tag-color: #3577a8;
  --meta-block-bg: #eef1f4;
  --kbd-bg: #edf1f4;
  --kbd-border: #d8dee4;
  --search-hit-bg-color: rgba(255, 200, 0, 0.35);
  --h6-color: #56616b;

  --cm-keyword: #a626a4; --cm-number: #986801; --cm-def: #4078c0; --cm-type: #c18401;
  --cm-property: #4078c0; --cm-operator: #0184bc; --cm-comment: #a0a1a7; --cm-string: #50a14f;
  --cm-string-2: #0184bc; --cm-meta: #986801; --cm-builtin: #4078c0; --cm-tag: #e45649;
  --cm-attribute: #986801; --cm-header: #e45649;
  color-scheme: light;
}
#write h1, #write h2, #write h3, #write h4, #write h5, #write h6 { color: #1f2933; }
#write h1, #write h2 { border-bottom-color: #d8dee4; }
#write strong { color: #1f2933; }
#write a { color: var(--link-color); }
#write table th { background: #eef2f5; }
`,Pe=`/* Morz "Graphite" — 石墨。中性深灰、低饱和蓝，长时间写作不刺眼。 */
/* @settings
name: 石墨
id: graphite
settings:
  -
    id: primary-color
    title: Accent color
    title.zh: 强调色
    type: variable-themed-color
    default-light: '#3f6fb5'
    default-dark: '#7aa7f7'
*/

:root {
  --bg-color: #1e1f22; --text-color: #d7d9dd; --side-bar-bg-color: #18191b; --control-text-color: #a4a8ae;
  --item-hover-bg-color: rgba(255, 255, 255, 0.06); --active-file-bg-color: #2c3038; --primary-color: #7aa7f7;
  /* 文件树层级线：铅笔画的细线，低对比、不抢正文。 */
  --tree-guide-color: color-mix(in srgb, var(--text-color) 20%, transparent);
  --select-text-bg-color: #33496e; --window-border: 1px solid #2c2e33; --caret-color: #ffffff;
  --text-font: -apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", Arial, "PingFang SC", "Hiragino Sans GB", system-ui, sans-serif;
  --monospace: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
  --code-block-bg: #26282c; --code-block-border: #33363c; --inline-code-bg: #2b2e33; --blockquote-border: #3a3d44; --blockquote-color: #a4a8ae;
  --hr-color: #33363c; --table-border-color: #3a3d44; --table-stripe-bg: #232528; --md-char-color: #5b6069; --meta-content-color: #8d929a;
  --mark-bg-color: #5b4f1f; --link-color: #7aa7f7; --tag-color: #7aa7f7; --meta-block-bg: #232528; --kbd-bg: #2b2e33; --kbd-border: #44474e; --h6-color: #a4a8ae;
  --cm-keyword: #c792ea; --cm-number: #f78c6c; --cm-def: #82aaff; --cm-type: #ffcb6b; --cm-property: #82aaff; --cm-operator: #89ddff;
  --cm-comment: #6b7280; --cm-string: #c3e88d; --cm-string-2: #89ddff; --cm-meta: #ffcb6b; --cm-builtin: #82aaff; --cm-tag: #f07178; --cm-attribute: #ffcb6b; --cm-header: #f07178;
  color-scheme: dark;
}
#write h1, #write h2 { border-bottom: 1px solid #2c2e33; padding-bottom: 0.3em; }
#write h1, #write h2, #write h3, #write h4 { color: #eceef1; }
`,Fe=`/* Graphite — light variant. The same neutral low-saturation blue on paper. */
:root {
  --bg-color: #f5f6f8;
  --text-color: #2a2d31;
  --side-bar-bg-color: #eceef1;
  --control-text-color: #61666d;
  --item-hover-bg-color: rgba(20, 30, 40, 0.05);
  --active-file-bg-color: #e3e7ec;
  --primary-color: #3f6fb5;
  --select-text-bg-color: #cfe0f7;
  --window-border: 1px solid #d9dde3;
  --caret-color: #1f2328;

  --code-block-bg: #eff1f4;
  --code-block-border: #d9dde3;
  --inline-code-bg: #e9ecf0;
  --blockquote-border: #c3c8cf;
  --blockquote-color: #5e646b;
  --hr-color: #d9dde3;
  --table-border-color: #d9dde3;
  --table-stripe-bg: #f0f2f5;
  --md-char-color: #8b939c;
  --meta-content-color: #767d85;
  --mark-bg-color: #f3e2a0;
  --link-color: #3f6fb5;
  --tag-color: #3f6fb5;
  --meta-block-bg: #eff1f4;
  --kbd-bg: #edf0f3;
  --kbd-border: #d4d9df;
  --h6-color: #5e646b;

  --cm-keyword: #a626a4; --cm-number: #986801; --cm-def: #4078c0; --cm-type: #c18401;
  --cm-property: #4078c0; --cm-operator: #0184bc; --cm-comment: #a0a1a7; --cm-string: #50a14f;
  --cm-string-2: #0184bc; --cm-meta: #986801; --cm-builtin: #4078c0; --cm-tag: #e45649;
  --cm-attribute: #986801; --cm-header: #e45649;
  color-scheme: light;
}
#write h1, #write h2, #write h3, #write h4 { color: #23262a; }
#write h1, #write h2 { border-bottom-color: #d9dde3; }
`,Ie=`/* Morz "Terminal" — 终端与文件。
   一切都是等宽字体，标题带 # 前缀，强调色是终端青；暗底、细线、无圆角。 */
/* @settings
name: 终端
id: terminal
settings:
  -
    id: terminal-no-heading-marks
    title: Hide heading # marks
    title.zh: 隐藏标题前的 # 标记
    type: class-toggle
    default: false
  -
    id: primary-color
    title: Accent color
    title.zh: 强调色
    type: variable-themed-color
    default-light: '#0f766e'
    default-dark: '#5eead4'
*/

:root {
  --bg-color: #0e1113;
  --text-color: #d6dde3;
  --side-bar-bg-color: #14181b;
  --control-text-color: #8b979f;
  --item-hover-bg-color: rgba(255, 255, 255, 0.045);
  --active-file-bg-color: rgba(94, 234, 212, 0.09);
  --active-file-border-color: #5eead4;
  --primary-color: #5eead4;
  --select-text-bg-color: rgba(94, 234, 212, 0.24);
  --ui-border-color: #232a2e;
  /* 文件树层级线：画成终端里的短划线（实线层关掉，由 ::after 的虚线层接管）。 */
  --tree-guide-color: transparent;
  /* 层级线用暗灰蓝，不用强调青：它是背景骨架，不该跟提示符抢注意力。 */
  --tree-guide-dash-color: color-mix(in srgb, var(--control-text-color) 34%, transparent);
  --ui-font: "JetBrains Mono", "Cascadia Code", "SF Mono", Consolas, monospace;
  --ui-font-size: 12px;

  --text-font: "JetBrains Mono", "Cascadia Code", "SF Mono", Consolas, monospace;
  --write-font: "JetBrains Mono", "Cascadia Code", "SF Mono", Consolas, monospace;
  --write-font-size: 13.5px;
  --write-line-height: 1.75;
  --write-max-width: 720px;
  --write-padding-x: 36px;
  --monospace: "JetBrains Mono", "Cascadia Code", "SF Mono", Consolas, monospace;

  --link-color: #5eead4;
  --tag-color: #5eead4;
  --inline-code-bg: rgba(255, 255, 255, 0.05);
  /* 代码块按 cmd 窗口配：比页面底更黑、边框硬一点，无圆角。 */
  --code-block-bg: #0a0d0f;
  --code-block-border: #2b343a;
  --code-block-color: #d6dde3;
  --blockquote-border: #e6c07b;
  --blockquote-color: #8b979f;
  --hr-color: #232a2e;
  --table-border-color: #232a2e;
  --table-stripe-bg: rgba(255, 255, 255, 0.03);
  --md-char-color: #5a666d;
  --meta-content-color: #5a666d;
  --meta-block-bg: #14181b;
  --mark-bg-color: rgba(230, 192, 123, 0.28);
  --kbd-bg: #1a1f22;
  --kbd-border: #2c353a;
  --h6-color: #8b979f;
}

#write h1, #write h2, #write h3, #write h4, #write h5 { color: #eef3f6; font-weight: 600; letter-spacing: -0.01em; }
#write h1 { font-size: 1.9em; line-height: 1.35; }
#write h2 { font-size: 1.12em; }
#write h3 { font-size: 1em; }
#write h4 { font-size: 0.96em; }
#write h5 { font-size: 0.92em; }
#write h6 { font-size: 0.88em; }
/* 终端里标题本身就带着 # ——补回来，和源码一致 */
#write h1::before { content: "# "; color: var(--md-char-color); font-weight: 400; }
#write h2::before { content: "## "; color: var(--md-char-color); font-weight: 400; }
#write h3::before { content: "### "; color: var(--md-char-color); font-weight: 400; }

#write a {
  color: var(--link-color); text-decoration: none;
  background: rgba(94, 234, 212, 0.08); border-bottom: 1px solid rgba(94, 234, 212, 0.35);
  padding: 0 2px;
}
#write a:hover { background: rgba(94, 234, 212, 0.16); }

#write blockquote { font-style: normal; border-left-width: 2px; padding-left: 14px; }
/* 只在引用第一行放一个提示符，像 shell 里的 > 。
   导出用 p:first-child 定位，自动适配后不会落到每一行上。 */
#write blockquote:not(.md-alert) > p:first-child::before { content: "> "; color: #e6c07b; }
#write .md-quote:not(.md-alert).md-quote-first::before { content: "> "; color: #e6c07b; }

#write code { color: #e6c07b; }
#write pre.md-fences { border-radius: 0; color: #d6dde3; }
#write pre.md-fences code { color: inherit; }
#write hr { height: 0; border-top: 1px solid var(--hr-color); background: none; }
#write table th { background: rgba(255, 255, 255, 0.04); font-weight: 600; }

/* 界面：文件和状态栏都用等宽字，状态栏像一行终端输出 */
.titlebar { background: var(--bg-color); border-bottom-color: var(--ui-border-color); }
.sidebar { border-right-color: var(--ui-border-color); }
.statusbar { background: #14181b; border-top-color: var(--ui-border-color); color: var(--control-text-color); letter-spacing: 0.05em; }

/* 文件树层级线：短划线节奏（3px 实 / 6px 空）。周期 9px 能整除文件树行高
   （27px，触屏 36px），所以行与行之间不会断节；线的位置与实线版一致，
   压在折叠箭头中线上。 */
.tree-row::after {
  content: "";
  position: absolute;
  inset: 0 auto 0 0;
  width: 100%;
  pointer-events: none;
  background-image: repeating-linear-gradient(
    to right,
    var(--tree-guide-dash-color) 0 1px,
    transparent 1px 16px
  );
  background-position: 30.5px 0;
  background-size: max(0px, calc((var(--tree-depth, 0) - 1) * 16px)) 100%;
  background-repeat: no-repeat;
  -webkit-mask-image: repeating-linear-gradient(to bottom, #000 0 3px, transparent 3px 9px);
  mask-image: repeating-linear-gradient(to bottom, #000 0 3px, transparent 3px 9px);
}

/* 代码块：像一台 cmd 窗口——无圆角、黑色窗口底、顶部一条标题栏，
   右上角显示 >_ 提示符 + 语言 + 复制按钮。 */
.md-live .md-code-first,
.md-live .md-code-first.md-code-last,
.md-live .md-fences.md-code-first,
.md-live .md-fences.md-code-last { border-radius: 0 !important; }
.md-live #write .cm-line.md-fences.md-code-line { border-color: var(--code-block-border); }
/* 窗口底部也留出与顶部相称的内边距。 */
.md-live #write .cm-line.md-fences.md-code-last { padding-bottom: 14px !important; }
.md-live #write .cm-line.md-fences.md-code-header-line {
  background: #161c20;
  border-bottom: 1px solid var(--code-block-border);
}
/* 代码正文与窗口条之间的留白放在**代码区**里（黑色底），不是把标题栏拉厚：
   标题栏保持细条，第一行代码前空出 14px，看起来才是内容离窗框有距离。 */
.md-live .md-code-header-line + .cm-line { padding-top: 14px !important; }
.md-live .md-code-header { top: 8px; }
/* 标题栏左侧的提示符。揭示围栏时这一行会换成 .md-code-fence（没有本类），
   伪元素自动让位给源码，不会压在 \`\`\` 上。 */
/* 语言名在深色标题栏上要读得出来；默认的 --meta-content-color 在窗口条上太暗。 */
.md-live .md-code-lang { color: var(--control-text-color); }
.md-live .md-code-lang:focus { color: var(--text-color); }
.md-live .md-code-header-line::before {
  content: ">_";
  position: absolute;
  left: 14px;
  top: 10px;
  line-height: 16px;
  color: color-mix(in srgb, var(--primary-color) 55%, var(--control-text-color));
  font-family: var(--monospace);
  font-size: 11px;
  letter-spacing: 0.06em;
  opacity: 0.85;
  pointer-events: none;
}

body.terminal-no-heading-marks #write h1::before,
body.terminal-no-heading-marks #write h2::before,
body.terminal-no-heading-marks #write h3::before { content: none; }
`,Le=`/* Terminal — light variant. A daylight terminal: same mono type and teal prompt. */
:root {
  --bg-color: #f7f9fa;
  --text-color: #1d2a2e;
  --side-bar-bg-color: #eef2f4;
  --control-text-color: #52646a;
  --item-hover-bg-color: rgba(20, 50, 55, 0.045);
  --active-file-bg-color: rgba(15, 118, 110, 0.1);
  --active-file-border-color: #0f766e;
  --primary-color: #0f766e;
  --select-text-bg-color: rgba(15, 118, 110, 0.18);
  --ui-border-color: #cfd9dd;

  --link-color: #0f766e;
  --tag-color: #0f766e;
  --inline-code-bg: #e3eaec;
  --code-block-bg: #eef2f4;
  --code-block-border: #cfd9dd;
  --blockquote-border: #b08a4e;
  --blockquote-color: #4b5c62;
  --hr-color: #cfd9dd;
  --table-border-color: #cfd9dd;
  --table-stripe-bg: #f0f4f5;
  --md-char-color: #7a8a90;
  --meta-content-color: #6a7a80;
  --meta-block-bg: #eef2f4;
  --mark-bg-color: #f0e2a0;
  --kbd-bg: #eef2f4;
  --kbd-border: #cfd9dd;
  --h6-color: #4b5c62;

  --cm-keyword: #a626a4; --cm-number: #986801; --cm-def: #4078c0; --cm-type: #c18401;
  --cm-property: #4078c0; --cm-operator: #0184bc; --cm-comment: #a0a1a7; --cm-string: #50a14f;
  --cm-string-2: #0184bc; --cm-meta: #986801; --cm-builtin: #4078c0; --cm-tag: #e45649;
  --cm-attribute: #986801; --cm-header: #e45649;
  color-scheme: light;
}
#write h1, #write h2, #write h3, #write h4, #write h5 { color: #142024; }
#write a { background: rgba(15, 118, 110, 0.07); border-bottom-color: rgba(15, 118, 110, 0.3); }
#write a:hover { background: rgba(15, 118, 110, 0.14); }
#write blockquote:not(.md-alert) > p:first-child::before,
#write .md-quote:not(.md-alert).md-quote-first::before { color: #8a5a10; }
#write code { color: #8a5a10; }
#write pre.md-fences { color: #1d2a2e; }
#write table th { background: rgba(15, 118, 110, 0.05); }
.statusbar { background: #eef2f4; color: var(--control-text-color); }
`;function Re(e){return i()===`zh`?e.name:e.nameEn??e.name}var ze={github:`fjord`,whitey:`fjord`,pixyll:`fjord`,newsprint:`broadsheet`,cards:`index`};function Be(e){return ze[e]??e}var Ve=[{id:`paper`,name:`墨与纸`,nameEn:`Paper & Ink`,css:we,darkCss:Te,modes:[`light`,`dark`],builtin:!0,default:!0},{id:`fjord`,name:`峡湾`,nameEn:`Fjord`,css:Se,darkCss:Ce,modes:[`light`,`dark`],builtin:!0},{id:`index`,name:`索引卡`,nameEn:`Index Card`,css:Ee,darkCss:De,modes:[`light`,`dark`],builtin:!0},{id:`broadsheet`,name:`报刊`,nameEn:`Broadsheet`,css:Oe,darkCss:ke,modes:[`light`,`dark`],builtin:!0},{id:`plain`,name:`素读`,nameEn:`Plain`,css:Ae,darkCss:je,modes:[`light`,`dark`],builtin:!0},{id:`night`,name:`夜色`,nameEn:`Night`,css:Me,lightCss:Ne,modes:[`light`,`dark`],builtin:!0},{id:`graphite`,name:`石墨`,nameEn:`Graphite`,css:Pe,lightCss:Fe,modes:[`light`,`dark`],builtin:!0},{id:`terminal`,name:`终端`,nameEn:`Terminal`,css:Ie,lightCss:Le,modes:[`light`,`dark`],builtin:!0}];function j(e,t){let n=t===`dark`?e.darkCss:e.lightCss;return n?`${e.css}\n${n}`:e.css}var M=new WeakMap;function N(e,t){let n=/(?:\.theme-dark|\[data-appearance\s*=\s*["']?dark)/i.test(e),r=/(?:\.theme-light|\[data-appearance\s*=\s*["']?light)/i.test(e);return!(n&&!r&&t!==`dark`||r&&!n&&t!==`light`)}function P(e,t,n){for(let r of Array.from(e))if(r instanceof CSSStyleRule){if(N(r.selectorText,t))for(let e=0;e<r.style.length;e++){let t=r.style[e];t.startsWith(`--`)&&n.set(t,r.style.getPropertyValue(t).trim())}let e=r.cssRules;e?.length&&P(e,t,n)}else if(r instanceof CSSMediaRule){if(/print/.test(r.conditionText)||/prefers-color-scheme\s*:\s*dark/i.test(r.conditionText)&&t!==`dark`||/prefers-color-scheme\s*:\s*light/i.test(r.conditionText)&&t!==`light`)continue;P(r.cssRules,t,n)}else typeof CSSSupportsRule<`u`&&r instanceof CSSSupportsRule&&P(r.cssRules,t,n)}function F(e,t,n=0){return n>8||!e.includes(`var(`)?e:F(e.replace(/var\(\s*(--[\w-]+)\s*(?:,\s*([^()]*))?\)/g,(e,n,r)=>t.get(n)??r?.trim()??e),t,n+1)}function I(e,t,n){for(let n of t){let t=e.get(n);if(!t)continue;let r=F(t,e).trim();if(r&&!r.includes(`var(`))return r}return n}function He(e,t){let n=M.get(e);n||(n=new Map,M.set(e,n));let r=n.get(t);if(r)return r;let i=t===`dark`?{background:`#202020`,text:`#c6c6c6`,accent:`#2d82cc`}:{background:`#ffffff`,text:`#1b2430`,accent:`#468eeb`};try{let r=new CSSStyleSheet;r.replaceSync(J(j(e,t)));let a=new Map;P(r.cssRules,t,a);let o={background:I(a,[`--bg-color`,`--background-primary`],i.background),text:I(a,[`--text-color`,`--text-normal`],i.text),accent:I(a,[`--primary-color`,`--interactive-accent`,`--text-accent`,`--color-accent`],i.accent)};return n.set(t,o),o}catch{return n.set(t,i),i}}function Ue(e){let t=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e.trim());if(t){let e=t[1].length===3?t[1].split(``).map(e=>e+e).join(``):t[1],n=parseInt(e.slice(0,2),16),r=parseInt(e.slice(2,4),16),i=parseInt(e.slice(4,6),16);return(n*299+r*587+i*114)/1e3<128}let n=/^rgba?\(([^)]+)\)/i.exec(e);if(n){let[e,t,r]=n[1].split(`,`).map(Number);return(e*299+t*587+r*114)/1e3<128}return!1}function L(e){if(e.modes?.length)return e.modes;if(e.darkCss||e.lightCss)return[`light`,`dark`];let t=e.css.toLowerCase();return/data-appearance\s*=\s*["']?dark|\.theme-dark|prefers-color-scheme\s*:\s*dark/.test(t)||/data-appearance\s*=\s*["']?light|\.theme-light|prefers-color-scheme\s*:\s*light/.test(t)?[`light`,`dark`]:[Ue(/--bg-color\s*:\s*([^;]+)/.exec(t)?.[1]?.trim()??`#fff`)?`dark`:`light`]}function We(e,t){return L(e).includes(t)}var R=`
:root {
  --bg-color: var(--background-primary, #ffffff);
  --text-color: var(--text-normal, #333333);
  --side-bar-bg-color: var(--background-secondary, #fafafa);
  --control-text-color: var(--text-muted, #666666);
  --item-hover-bg-color: var(--background-modifier-hover, rgba(128, 128, 128, 0.12));
  --active-file-bg-color: var(--background-modifier-active-hover, var(--background-secondary-alt, rgba(128, 128, 128, 0.16)));
  --active-file-border-color: var(--interactive-accent, var(--text-accent, #4183c4));
  --primary-color: var(--interactive-accent, var(--text-accent, #4183c4));
  --select-text-bg-color: var(--text-selection, rgba(65, 131, 196, 0.22));
  --ui-border-color: var(--background-modifier-border, rgba(128, 128, 128, 0.22));
  --text-font: var(--font-text, var(--font-text-theme, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif));
  --write-font: var(--font-text, var(--font-text-theme, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif));
  --ui-font: var(--font-interface, var(--font-default, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif));
  --monospace: var(--font-monospace, var(--font-monospace-theme, ui-monospace, Consolas, monospace));
  --write-line-height: var(--line-height-normal, 1.6);
  --write-font-size: var(--font-text-size, 16px);
  --link-color: var(--text-accent, #2d82cc);
  --tag-color: var(--text-accent, #468eeb);
  --inline-code-bg: var(--code-background, #f3f4f4);
  --inline-code-color: var(--code-normal, var(--text-normal, #c05621));
  --code-block-bg: var(--code-background, #f8f8f8);
  --code-block-color: var(--code-normal, var(--text-normal, inherit));
  --blockquote-border: var(--interactive-accent, #468eeb);
  --blockquote-color: var(--text-muted, #777777);
  --hr-color: var(--background-modifier-border, #e7e7e7);
  --table-border-color: var(--background-modifier-border, #dfe2e5);
  --table-header-bg: var(--table-header-background, transparent);
  --table-stripe-bg: var(--table-row-background-hover, #f8f8f8);
  --meta-content-color: var(--text-muted, #777777);
  --meta-block-bg: var(--background-secondary, #f5f5f5);
  --mark-bg-color: var(--text-highlight-bg, #ffef9e);
  --caret-color: var(--text-accent, var(--text-color));
  --task-done-color: var(--text-faint, var(--text-muted, inherit));
}
`,Ge=/^(?::root|html|body|\.theme-dark|\.theme-light)(?:[.:#[]|$)/i;function z(e,t,n){for(let r of Array.from(e))if(r instanceof CSSStyleRule){if(N(r.selectorText,t)&&r.selectorText.split(`,`).some(e=>Ge.test(e.trim())))for(let e=0;e<r.style.length;e++){let t=r.style[e];t.startsWith(`--`)&&n.add(t)}let e=r.cssRules;e?.length&&z(e,t,n)}else if(r instanceof CSSMediaRule){if(/print/.test(r.conditionText)||/prefers-color-scheme\s*:\s*dark/i.test(r.conditionText)&&t!==`dark`||/prefers-color-scheme\s*:\s*light/i.test(r.conditionText)&&t!==`light`)continue;z(r.cssRules,t,n)}else typeof CSSSupportsRule<`u`&&r instanceof CSSSupportsRule&&z(r.cssRules,t,n)}var B=new WeakMap;function V(e,t){let n=new Set;try{let r=new CSSStyleSheet;r.replaceSync(J(e)),z(r.cssRules,t,n)}catch{}return n}function Ke(e,t){let n=B.get(e);n||(n=new Map,B.set(e,n));let r=n.get(t);if(r)return r;let i=V(j(e,t),t);return n.set(t,i),i}function qe(e){let t=[],n=(n,r)=>{e.has(n)||t.push(`  ${n}: ${r};`)};return n(`--bg-color`,`var(--background-primary, #ffffff)`),n(`--text-color`,`var(--text-normal, #333333)`),n(`--side-bar-bg-color`,`var(--background-secondary, #fafafa)`),n(`--ui-bg`,`var(--bg-color, var(--background-primary, #ffffff))`),n(`--ui-strong`,`var(--text-color, var(--text-normal, #333333))`),n(`--ui-text`,`var(--control-text-color, var(--text-color, var(--text-muted, #666666)))`),n(`--ui-panel`,`var(--side-bar-bg-color, var(--background-secondary, #fafafa))`),n(`--ui-hover`,`var(--item-hover-bg-color, var(--background-modifier-hover, rgba(128, 128, 128, 0.12)))`),n(`--ui-active`,`var(--active-file-bg-color, var(--background-modifier-active-hover, var(--background-secondary-alt, rgba(128, 128, 128, 0.16))))`),n(`--ui-border`,`var(--ui-border-color, var(--background-modifier-border, rgba(128, 128, 128, 0.22)))`),n(`--primary-color`,`var(--interactive-accent, var(--text-accent, #4183c4))`),n(`--text-font`,`var(--font-text, var(--font-text-theme, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif))`),n(`--write-font`,`var(--font-text, var(--font-text-theme, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif))`),n(`--ui-font`,`var(--font-interface, var(--font-default, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif))`),n(`--monospace`,`var(--font-monospace, var(--font-monospace-theme, ui-monospace, Consolas, monospace))`),n(`--write-line-height`,`var(--line-height-normal, var(--line-height-main, 1.6))`),t.length?`body {\n${t.join(`
`)}\n}\n`:``}function Je(e,t,n){if(!e.external)return``;let r=new Set(Ke(e,t));if(n)for(let e of V(n,t))r.add(e);return qe(r)}var H={h1:`.md-h1`,h2:`.md-h2`,h3:`.md-h3`,h4:`.md-h4`,h5:`.md-h5`,h6:`.md-h6`,p:`.md-p`,blockquote:`.md-quote`,pre:`.md-fences`,code:`.md-code`,a:`.md-link`,strong:`.md-strong`,b:`.md-strong`,em:`.md-em`,i:`.md-em`,del:`.md-del`,s:`.md-del`,mark:`.md-mark`,hr:`.md-hr-widget`,li:`.md-li`,kbd:`.md-kbd`,u:`.md-u`,sup:`.md-sup`,sub:`.md-sub`,table:`.md-table`},Ye=RegExp(`(^|[\\s>+~(,])(${Object.keys(H).join(`|`)})(?![\\w-])`,`g`),U=new Set([`.md-h1`,`.md-h2`,`.md-h3`,`.md-h4`,`.md-h5`,`.md-h6`,`.md-p`,`.md-quote`,`.md-fences`,`.md-li`,`.md-alert`]),Xe=/^\.md-alert-(?:note|abstract|info|todo|tip|success|question|warning|failure|danger|bug|example|quote|important|caution)$/,W=(e,t)=>t&&(U.has(e)||Xe.test(e))?`.cm-line${e}`:e,Ze=/(^|[\s>+~(,])(?:\.markdown-preview-view|\.markdown-preview-sizer|\.markdown-preview-section|\.markdown-preview-container|\.markdown-preview-pusher|\.markdown-rendered|\.markdown-reading-view|\.markdown-source-view|\.cm-s-obsidian|\.cm-scroller|\.cm-content|\.view-content|\.workspace-leaf-content|\.workspace-leaf|\.is-live-preview|\.is-readable-line-width|\.mod-cm6)(?![\w-])/g,Qe=[[/\.HyperMD-quote(?![\w-])/g,`.md-quote`],[/\.cm-quote(?![\w-])/g,`.md-quote`],[/\.HyperMD-codeblock(?![\w-])/g,`.md-fences`],[/\.cm-inline-code(?![\w-])/g,`.md-code`],[/\.HyperMD-list-line(?![\w-])/g,`.md-li`],[/\.cm-hmd-list-indent(?![\w-])/g,`.md-li`],[/\.cm-formatting-list(?![\w-])/g,`.md-li`],[/\.cm-link(?![\w-])/g,`.md-link`],[/\.cm-url(?![\w-])/g,`.md-link-url`],[/\.cm-hmd-internal-link(?![\w-])/g,`.md-link`],[/\.internal-link(?![\w-])/g,`.md-link`],[/\.external-link(?![\w-])/g,`.md-link`],[/\.cm-strong(?![\w-])/g,`.md-strong`],[/\.cm-em(?![\w-])/g,`.md-em`],[/\.cm-strikethrough(?![\w-])/g,`.md-del`],[/\.cm-highlight(?![\w-])/g,`.md-mark`],[/\.cm-tag(?![\w-])/g,`.md-tag`],[/\.tag(?![\w-])/g,`.md-tag`],[/\.cm-kbd(?![\w-])/g,`.md-kbd`],[/\.callout-title-inner(?![\w-])/g,`.md-alert-text`],[/\.callout-title(?![\w-])/g,`.md-alert-text`],[/\.callout(?![\w-])/g,`.md-alert`]];function $e(e,t){let n=new Set,r=e.replace(/\.CodeMirror-lines|\.CodeMirror-code|\.CodeMirror\b/g,()=>(n.add(`.md-fences`),`.md-fences`));r=r.replace(/#typora-sidebar\b/g,`#sidebar`).replace(/(^|[\s>+~,])content(?![\w-])/g,`$1.editor-pane`),r=r.replace(/\.callout\[data-callout\s*=\s*["']?([\w-]+)["']?\]/g,(e,r)=>{let i=`.md-alert-${r.toLowerCase()}`;return n.add(i),W(i,t)}),r=r.replace(Ze,`$1`),r=r.replace(/\.(?:HyperMD-header|cm-header)-([1-6])(?![\w-])/g,(e,r)=>{let i=`.md-h${r}`;return n.add(i),W(i,t)});for(let[e,i]of Qe)r=r.replace(e,()=>(n.add(i),W(i,t)));if(r=r.replace(Ye,(e,r,i)=>{let a=H[i];return n.add(a),r+W(a,t)}),!n.size)return null;r=r.replace(/\.md-fences\s+\.md-code/g,`.md-fences`);let i=/(^|[\s>+~,])(?:html|body|:root|\.theme-dark|\.theme-light)(?![\w-])/.test(r),a=r.split(`,`).map(e=>{let t=e.trim();if(!t)return``;if(i||t.includes(`#write`)||t.includes(`.md-live`))return t;if(!/\.md-alert(?![\w-])|\.md-alert-/.test(t))return`.md-live ${t}`;let n=`.md-live #write ${t}`,r=t.split(/[\s>+~]+/).pop()??``;return t.includes(`.cm-line`)&&r.includes(`.md-alert`)?`${n}, ${n}.md-quote-first`:n}).filter(Boolean).join(`, `);return a?{selector:a,targets:n}:null}var et=new Set([`display`,`position`,`float`,`width`,`max-width`,`min-width`,`height`,`max-height`,`page-break-before`,`page-break-after`,`page-break-inside`,`break-before`,`break-after`,`break-inside`,`overflow`,`overflow-x`,`overflow-y`,`white-space`]);function tt(e,t,n={top:!1,bottom:!1}){let r=[...t].some(e=>U.has(e)||e.startsWith(`.md-alert-`)),i=t.has(`.md-fences`),a=t.has(`.md-quote`),o=[];for(let s=0;s<e.length;s++){let c=e[s],l=e.getPropertyValue(c);if(!l)continue;let u=e.getPropertyPriority(c)?` !important`:``;if(!(r&&et.has(c))){if(c.startsWith(`margin`)){if(!r){o.push(`${c}:${l}${u}`);continue}let e=t.has(`.md-p`);c===`margin-top`&&!i&&!(e&&n.top)&&o.push(`padding-top:${l}${u}`),c===`margin-bottom`&&!i&&!(e&&n.bottom)&&o.push(`padding-bottom:${l}${u}`)}else i&&(c.startsWith(`border`)||c.startsWith(`padding`)||c===`box-shadow`)||a&&(c.startsWith(`border-top`)||c.startsWith(`border-bottom`)||c===`padding-top`||c===`padding-bottom`)||(!t.has(`.md-li`)||!c.startsWith(`padding-left`)&&c!==`text-indent`&&c!==`list-style`&&c!==`list-style-type`)&&o.push(`${c}:${l}${u}`)}}return o.join(`;`)}function G(e){let t={top:!1,bottom:!1};for(let n of Array.from(e)){if(n instanceof CSSStyleRule){if(!/\.cm-line\.md-p(?![\w-])/.test(n.selectorText))continue;n.style.getPropertyValue(`padding-top`)&&(t.top=!0),n.style.getPropertyValue(`padding-bottom`)&&(t.bottom=!0)}else if(n instanceof CSSMediaRule){if(/print/.test(n.conditionText)&&!/screen/.test(n.conditionText))continue;K(t,G(n.cssRules))}else typeof CSSSupportsRule<`u`&&n instanceof CSSSupportsRule&&K(t,G(n.cssRules));if(t.top&&t.bottom)break}return t}function K(e,t){e.top=e.top||t.top,e.bottom=e.bottom||t.bottom}function q(e,t,n){let r=``;for(let i of Array.from(e))if(i instanceof CSSStyleRule){let e=$e(i.selectorText,t);if(!e)continue;let a=tt(i.style,e.targets,n);a&&(r+=`${e.selector}{${a}}\n`)}else if(i instanceof CSSMediaRule){if(/print/.test(i.conditionText)&&!/screen/.test(i.conditionText))continue;let e=q(i.cssRules,t,n);e&&(r+=`@media ${i.conditionText}{${e}}\n`)}else if(typeof CSSSupportsRule<`u`&&i instanceof CSSSupportsRule){let e=q(i.cssRules,t,n);e&&(r+=`@supports ${i.conditionText}{${e}}\n`)}return r}function J(e){return e.replace(/@include-when-export[^;]*;/g,``).replace(/@import\s+url\(\s*["']?(?!https:)[^)]*\)\s*;/g,``)}function nt(e,t=!1,n=`light`){try{let r=J(e).replace(/@import[^;]+;/g,``),i=rt(r,n),a=new CSSStyleSheet;a.replaceSync(it(r,i));let o=G(a.cssRules);return q(a.cssRules,t,o)}catch{return``}}function rt(e,t){let n=new Map;try{let r=new CSSStyleSheet;r.replaceSync(e),P(r.cssRules,t,n)}catch{}return n}function it(e,t){let n=(e,r=0)=>r>5||!e.includes(`var(`)?e:n(e.replace(/var\(\s*(--[\w-]+)\s*(?:,\s*([^()]*))?\)/g,(e,n,r)=>t.get(n)??r?.trim()??e),r+1);return n(e)}async function Y(){return await s.get(`themes`)??[]}async function at(e){let t=(await Y()).filter(t=>t.id!==e.id);t.push({...e,builtin:!1}),await s.set(`themes`,t)}async function ot(e){await s.set(`themes`,(await Y()).filter(t=>t.id!==e))}async function st(e){let t=e.find(e=>e.name.toLowerCase().endsWith(`.css`));if(!t)throw Error(`Choose a theme .css file (and optionally its asset files).`);let n=await t.text(),r=new Map;for(let n of e)n!==t&&r.set(n.name.toLowerCase(),n);let i=[...n.matchAll(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g)];for(let e of i){let t=e[2];if(/^(data:|https?:|#)/.test(t))continue;let i=t.split(/[/\\]/).pop().split(/[?#]/)[0].toLowerCase(),a=r.get(i);if(!a)continue;let o=await new Promise(e=>{let t=new FileReader;t.onload=()=>e(String(t.result)),t.readAsDataURL(a)});n=n.split(e[0]).join(`url("${o}")`)}let a=t.name.replace(/\.css$/i,``),o=a.replace(/[-_]+/g,` `).replace(/\b\w/g,e=>e.toUpperCase());return{id:`custom-`+a.toLowerCase().replace(/[^a-z0-9]+/g,`-`),name:o,css:J(n),builtin:!1}}async function ct(e){let t=await st(e);return await at(t),t}var lt=null,ut=null,dt=``;function ft(e){let t=document.createElement(`div`);t.style.color=e,document.body.append(t);let n=getComputedStyle(t).color.match(/[\d.]+/g)?.map(Number)??[255,255,255];t.remove();let[r,i,a]=n.map(e=>{let t=e/255;return t<=.03928?t/12.92:((t+.055)/1.055)**2.4});return .2126*r+.7152*i+.0722*a}function pt(e){let t=document.createElement(`div`);t.style.color=e,document.body.append(t);let n=getComputedStyle(t).color;t.remove();let r=n.match(/[\d.]+/g)?.map(Number)??[];if(r.length<3||r.length>3&&r[3]===0)return null;let i=n.startsWith(`color(`)?255:1;return`#${r.slice(0,3).map(e=>Math.round(e*i).toString(16).padStart(2,`0`)).join(``)}`}var mt=new WeakMap;function ht(e,t,n){let r=mt.get(e);r||(r=new Map,mt.set(e,r));let i=r.get(t);if(i!==void 0)return i;let a=nt(n,e.external===!0,t);return r.set(t,a),a}function gt(e,t=``,n=`light`){lt??=document.head.appendChild(Object.assign(document.createElement(`style`),{id:`morz-theme`})),ut??=document.head.appendChild(Object.assign(document.createElement(`style`),{id:`morz-user-css`}));let i=j(e,n),s=Je(e,n,t);lt.textContent=`${A}\n${R}\n${s}\n/* theme: ${e.name} (${n}) */\n${J(i)}\n/* live editor adaptation */\n${ht(e,n,i)}`,ut.textContent=t?`${t}\n${nt(t,!1,n)}`:``,document.documentElement.dataset.theme=e.id,document.documentElement.dataset.appearance=n;for(let e of[document.documentElement,document.body])e.classList.toggle(`theme-dark`,n===`dark`),e.classList.toggle(`theme-light`,n===`light`);let c=getComputedStyle(document.body).getPropertyValue(`--bg-color`).trim()||`#fff`;document.documentElement.style.backgroundColor=c;let l=ft(c)<.3;l!==(n===`dark`)&&(document.documentElement.dataset.appearance=l?`dark`:`light`),document.documentElement.style.colorScheme=l?`dark`:`light`,document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,c);try{let e=getComputedStyle(document.body).backgroundColor,t=/rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(e),n=t?`#${[t[1],t[2],t[3]].map(e=>Number(e).toString(16).padStart(2,`0`)).join(``)}`:c.startsWith(`#`)?c:``,r=window.MorzInsets;n&&r?.setBackground?.(n,l)}catch{}let u=pt(c);return a&&u&&u!==dt&&(dt=u,r(async()=>{let{invoke:e}=await import(`./core-x6oYNWRS.js`).then(e=>e.i);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url).then(({invoke:e})=>e(`set_window_background`,{color:u})).catch(()=>{})),o(l?`dark`:`light`),l}function _t(){return`#write .md-alert{--md-alert-color:#8a8f98;color:var(--text-color);background:color-mix(in srgb, var(--md-alert-color) var(--md-alert-tint,7%), transparent);border:0;border-radius:var(--md-alert-radius,8px);padding:2px 15px 2px 12px;margin:1.1em 0}
#write .md-alert>.md-alert-text-container{margin:0 -15px .5em -12px;padding:6px 15px 4px 12px;border-radius:var(--md-alert-radius,8px) var(--md-alert-radius,8px) 0 0;background:color-mix(in srgb, var(--md-alert-color) calc(var(--md-alert-tint,7%) + 6%), transparent)}
#write .md-alert-text{font-weight:600;color:var(--md-alert-color)}
#write .md-alert .md-alert-icon{width:1.05em;height:1.05em;vertical-align:-.16em;margin-right:.4em;color:var(--md-alert-color)}
${Object.values(l).map(e=>`#write .md-alert-${e.kind}{--md-alert-color:${e.color};}`).join(`
`)}`}function vt(e){return e===`dark`?`#write{--pele-bg:var(--bg-color,#1e1e1e);--pele-fg:var(--text-color,#dadada);--pele-line:var(--text-color,#dadada);--pele-muted:#9a9a9a;--pele-muted:color-mix(in srgb, var(--text-color,#dadada) 58%, var(--bg-color,#1e1e1e));--pele-surface:#2f2f2f;--pele-surface:color-mix(in srgb, var(--text-color,#dadada) 14%, var(--bg-color,#1e1e1e));--pele-surface-alt:#3a3a3a;--pele-surface-alt:color-mix(in srgb, var(--text-color,#dadada) 20%, var(--bg-color,#1e1e1e));--pele-border:#707070;--pele-border:color-mix(in srgb, var(--text-color,#dadada) 42%, var(--bg-color,#1e1e1e));--pele-accent:var(--primary-color,#5b7bd5);--pele-error:#e45756;--pele-critical:#e45756;--pele-font:var(--text-font,var(--write-font,sans-serif));--pele-font-mono:var(--monospace,monospace);--pele-radius:4px;--pele-series-1:#9d8cff;--pele-series-2:#6aa5ff;--pele-series-3:#45d0c0;--pele-series-4:#7fc87f;--pele-series-5:#e8bc55;--pele-series-6:#ef8a79;--pele-series-7:#d98fd1;--pele-series-8:#a3aab6}`:`#write{--pele-bg:var(--bg-color,#fff);--pele-fg:var(--text-color,#1f1f1f);--pele-line:var(--text-color,#1f1f1f);--pele-muted:#6e6e6e;--pele-muted:color-mix(in srgb, var(--text-color,#1f1f1f) 62%, var(--bg-color,#fff));--pele-surface:#f3f3f3;--pele-surface:color-mix(in srgb, var(--text-color,#1f1f1f) 5%, var(--bg-color,#fff));--pele-surface-alt:#e6e6e6;--pele-surface-alt:color-mix(in srgb, var(--text-color,#1f1f1f) 11%, var(--bg-color,#fff));--pele-border:#8a8a8a;--pele-border:color-mix(in srgb, var(--text-color,#1f1f1f) 46%, var(--bg-color,#fff));--pele-accent:var(--primary-color,#5b7bd5);--pele-error:#e45756;--pele-critical:#e45756;--pele-font:var(--text-font,var(--write-font,sans-serif));--pele-font-mono:var(--monospace,monospace);--pele-radius:4px;--pele-series-1:#7b6cd9;--pele-series-2:#4d8ff0;--pele-series-3:#33b6a8;--pele-series-4:#67b168;--pele-series-5:#d9a53a;--pele-series-6:#e0705e;--pele-series-7:#c66fbe;--pele-series-8:#8a919f}`}function yt(e,t=``,n=`light`){let r=Je(e,n,t);return`${A}\n${_t()}\n${vt(n)}\n${R}\n${r}\n#write{background-color:transparent;background-image:linear-gradient(transparent,transparent),none;background-size:cover;background-position:center;}\n${J(j(e,n))}\n${e.exportExtra??``}\n${t}`}var bt=e({THEME_COLOR_VARS:()=>xt,defaultPreferences:()=>X,loadPreferences:()=>Et,normalizePdfMargins:()=>$,normalizeZoom:()=>Q,savePreferences:()=>Dt}),xt=[`--bg-color`,`--text-color`,`--primary-color`,`--side-bar-bg-color`,`--select-text-bg-color`],X={theme:`paper`,themeFolder:``,appearance:`auto`,fontSize:16,bodyFont:``,codeFont:``,uiFont:``,lineWidth:`normal`,lineHeight:0,zoom:1,firstLineIndent:!1,linkPreviewMode:`ctrl`,autoSave:!0,historyLimit:50,historyDays:7,restoreSession:!0,spellcheck:i()===`en`,autoPairBrackets:!0,autoPairMarkdown:!0,codeBlockLineNumbers:!1,codeBlockWrap:!0,headingEnterList:!1,pasteTidy:!0,blockHandle:!1,blockHandleDrag:!1,headingMarkers:!1,inlineTitle:!1,attachmentInsert:`ask`,blockMenuRecent:[],slashTrigger:`/`,slashCommands:[],pinnedTabs:{},tabSize:2,focusMode:!1,readingMode:!1,readingHideImages:!1,typewriterMode:!1,vimMode:!1,typewriterLine:50,showStatusBar:!0,statusbarPath:!1,statusbarUnresolved:!0,privacyStartupReport:!1,privacyUsageStats:!0,statusbarLayout:`full`,propertiesCollapsed:!0,propertiesHidden:!1,showFormatBar:`auto`,toolbar:x(),toolbarMobile:x(!0),toolbarOutline:b(),toolbarOutlineMobile:b(!0),sidebarVisible:!0,sidebarTab:`files`,sidebarPanelPlacement:{outline:`right`,recent:`left`},sidebarOutlineVisible:!1,sidebarRecentVisible:!0,showFileCounts:!1,folderContextMenu:!0,treeHiddenTypes:[],fileSort:`name`,sidebarSplit:!1,fileListSubfolders:!1,externalChange:`ask`,linkFormat:`markdown`,imageInsert:`assets`,imageFolder:`./assets`,imageOptimize:`auto`,imageQuality:82,imageMaxEdge:2560,imageRename:`keep`,imageRenameTemplate:`{date}-{name}`,imageCustomWidth:0,imageFrontMatterKey:``,readingSpeed:230,pdfPageSize:`A4`,pdfMargin:18,pdfMargins:{top:18,right:18,bottom:18,left:18},pdfTheme:``,pdfAuthor:``,pdfHeader:``,pdfFooter:``,pdfPageBreakH1:!1,pdfYamlOverride:!1,pdfExtraHtml:``,pdfOpenAfterExport:!1,exportIncludeTheme:!0,exportHeadingNumbers:!1,imageExportWidth:920,imageExportWatermark:!0,docxLinkMode:`relative`,exportTemplate:`default`,exportTemplatePdf:``,exportTemplateDocx:``,templateAgency:``,templateDocNumber:``,tableOverflow:`wrap`,customCss:``,themeSettings:{},themeColors:{},outlinePanel:!1,rightPanel:!1,rightPanelTab:`calendar`,rightPanelWidth:260,rightPanelLayout:null,plugins:!1,pluginStatusItems:{},perfWatchdog:!0,pluginIndexes:[],pluginFolder:``,pluginViewMode:`auto`,downloadSource:`auto`,customMirror:``,autoCheckUpdates:!0,autoDownloadUpdates:!0,lastUpdateCheck:0,keymap:{},dailyFolder:`Daily`,dailyFormat:`YYYY-MM-DD`,dailyMode:`outline`,shareTarget:`daily`,dailyTemplate:``,inboxWorkspaceId:``,inboxWorkspaceRef:``,inboxWorkspaceName:``,inboxWorkspaceKind:``,inboxNoteMode:`daily`,inboxNotePath:`收集箱.md`,calendarWeekStart:`monday`,calendarShowWeekNumbers:!1,calendarShowLunar:!0,outlineCollapsed:`auto`,outlinePosition:`left`,outlineTickLength:`uniform`,mcpManifest:!1,uriWrite:!1,captureShortcut:``,summonShortcut:``,captureTaskMode:!1,runInBackground:!1,diagramEngine:`pele`},Z=`morz.preferences`,St=`morz.layout.rightPanelCollapsed`,Ct=`morz.layout.lineHeightFollowTheme`,wt=`morz.web-theme-default`,Tt=`morz.mobile-following-off`;function Q(e){let t=Number(e);return Number.isFinite(t)?Math.min(2,Math.max(.6,Math.round(t*10)/10)):1}function $(e,t){let n=e&&typeof e==`object`?e:{},r=Number.isFinite(Number(t))?Number(t):18,i=e=>{let t=Number(n[e]);return Math.min(50,Math.max(0,Math.round(Number.isFinite(t)?t:r)))};return{top:i(`top`),right:i(`right`),bottom:i(`bottom`),left:i(`left`)}}function Et(){try{let e=JSON.parse(localStorage.getItem(Z)||`{}`),t={...X,keymap:{...X.keymap}};for(let n of Object.keys(X))e[n]!==void 0&&typeof e[n]==typeof X[n]&&(t[n]=e[n]);localStorage.getItem(St)||(t.rightPanel=!1,localStorage.setItem(St,`1`)),localStorage.getItem(Ct)||(t.lineHeight===1.6&&(t.lineHeight=0),localStorage.setItem(Ct,`1`)),t.readingMode=!1,t.zoom=Q(t.zoom),t.pdfMargins=$(t.pdfMargins,t.pdfMargin),localStorage.getItem(wt)||(typeof window<`u`&&`__TAURI_INTERNALS__`in window||(t.theme=`fjord`),localStorage.setItem(wt,`1`)),t.treeHiddenTypes=(Array.isArray(t.treeHiddenTypes)?t.treeHiddenTypes:[]).filter(e=>c.includes(e)),t.toolbar=S(t.toolbar),t.toolbarMobile=S(t.toolbarMobile,!0),localStorage.getItem(Tt)||(t.toolbarMobile.following.enabled=!1,localStorage.setItem(Tt,`1`)),t.toolbarOutline=S(t.toolbarOutline,!1,`outline`),t.toolbarOutlineMobile=S(t.toolbarOutlineMobile,!0,`outline`),t.slashTrigger=T(t.slashTrigger),t.slashCommands=E(t.slashCommands,t.slashTrigger),(!t.rightPanelTab||t.rightPanelTab===`backlinks`)&&(t.rightPanelTab=`calendar`),(!Number.isFinite(t.rightPanelWidth)||t.rightPanelWidth<120)&&(t.rightPanelWidth=X.rightPanelWidth),t.statusbarLayout!==`full`&&(t.statusbarLayout=`editor`),t.outlineCollapsed!==`rail`&&t.outlineCollapsed!==`icon`&&(t.outlineCollapsed=`auto`);let n=e.outlineStyle;try{if(n===`floating`&&!localStorage.getItem(`morz.outline.merged`)){t.outlineCollapsed=`icon`;let e={};try{e=JSON.parse(localStorage.getItem(`morz.outline.rail.state`)||`{}`)}catch{}localStorage.setItem(`morz.outline.rail.state`,JSON.stringify({...e,pinned:!0,closed:!1,hidden:!1})),delete t.outlineStyle,localStorage.setItem(Z,JSON.stringify(t))}n&&localStorage.setItem(`morz.outline.merged`,`1`)}catch{}e.inboxMode===`current`&&(t.inboxWorkspaceId=``,t.inboxWorkspaceRef=``,t.inboxWorkspaceName=``,t.inboxWorkspaceKind=``),t.inboxNoteMode=t.inboxNoteMode===`fixed`?`fixed`:`daily`,t.linkPreviewMode=t.linkPreviewMode===`off`?`off`:`ctrl`,t.inboxWorkspaceKind=[`library`,`desktop`,`saf`,`browser`].includes(t.inboxWorkspaceKind)?t.inboxWorkspaceKind:``,t.inboxWorkspaceName=String(t.inboxWorkspaceName||``).trim().slice(0,120);let r=O(String(t.inboxNotePath||``));t.inboxNotePath=(r||`收集箱`)+(/\.md$/i.test(r||`收集箱`)?``:`.md`),t.tableOverflow===`scroll`&&!t.tableOverflowExplicit&&(t.tableOverflow=`wrap`),t.theme=Be(t.theme);let i=t.pinnedTabs,a={};if(i&&typeof i==`object`)for(let[e,t]of Object.entries(i)){if(!e||!Array.isArray(t))continue;let n=new Set;for(let r of t){if(typeof r!=`string`)continue;let t=O(r);t&&!n.has(t)&&(n.add(t),(a[e]??=[]).push(t))}}t.pinnedTabs=a;let o=e.sidebarPanelPlacement,s=e.rightPanelLayout,l=e=>!!s?.regions?.some(t=>(t.tabs??[]).includes(e)),u=e=>e===`left`||e===`right`||e===`hidden`,d;return o&&typeof o==`object`?(d={outline:u(o.outline)?o.outline:`right`,recent:u(o.recent)?o.recent:`left`},s&&(d.outline===`right`&&!l(`outline`)&&(d.outline=`hidden`),d.recent===`right`&&!l(`recent`)&&(d.recent=`hidden`))):d={outline:t.sidebarOutlineVisible?`left`:s?l(`outline`)?`right`:`hidden`:`right`,recent:t.sidebarRecentVisible?`left`:s&&l(`recent`)?`right`:`hidden`},t.sidebarPanelPlacement=d,t.sidebarOutlineVisible=d.outline===`left`,t.sidebarRecentVisible=d.recent===`left`,t}catch{return{...X,keymap:{},slashCommands:[]}}}function Dt(e){try{localStorage.setItem(Z,JSON.stringify(e))}catch{}}export{ue as A,ge as C,T as D,E,re as F,d as I,ee as L,se as M,ae as N,pe as O,ne as P,u as R,be as S,he as T,Re as _,bt as a,me as b,Ve as c,ot as d,yt as f,L as g,st as h,Q as i,oe as j,f as k,J as l,at as m,X as n,Dt as o,ct as p,Et as r,gt as s,xt as t,Y as u,We as v,O as w,xe as x,He as y};