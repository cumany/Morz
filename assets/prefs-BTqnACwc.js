const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./core-x6oYNWRS.js","./rolldown-runtime-BCiCTKAo.js"])))=>i.map(i=>d[i]);
import{r as e}from"./rolldown-runtime-BCiCTKAo.js";import{Dn as t,E as n,Mn as r,Nr as i,Pn as a,X as o,br as s,hr as c,kr as l,ot as u,wn as d,x as f}from"./stats-I7XggtVz.js";var p=[`top`,`fixed`,`following`];function m(e,t,n){let r=!1;for(let i of p){let a=n&&i===t;e[i].enabled!==a&&(e[i].enabled=a,r=!0)}return r}function ee(e,t){return m(e,t,!e[t].enabled)}function te(e,t=!1){let n=p.filter(t=>e[t].enabled);if(n.length<=1)return;let r=t?n.includes(`fixed`)?`fixed`:n[0]:n.includes(`top`)?`top`:n[0];for(let t of p)e[t].enabled=t===r}var ne=e=>e===`top`?i(`顶部`,`Top`):e===`fixed`?i(`底部`,`Bottom`):i(`浮动`,`Floating`),h=e=>e===`outline`?i(`大纲`,`Outline`):i(`默认`,`Default`),g=`morz.toolbarProfile`;function _(){try{return localStorage.getItem(g)===`outline`?`outline`:`default`}catch{return`default`}}function re(e){try{localStorage.setItem(g,e)}catch{}}function v(e){return y(e.prefs,_())}function y(e,t=`default`){return t===`outline`?s?e.toolbarOutlineMobile:e.toolbarOutline:s?e.toolbarMobile:e.toolbar}var b=e=>({type:`command`,id:e}),x=()=>({type:`submenu-item`,submenu:{type:`submenu`,name:i(`标题`,`Heading`),icon:`heading`,items:[b(`para.h1`),b(`para.h2`),b(`para.h3`),b(`para.h4`),b(`para.h5`),b(`para.h6`),{type:`separator`},b(`para.paragraph`)]}});function S(){return[b(`edit.undo`),b(`edit.redo`),{type:`separator`},x(),b(`fmt.strong`),b(`fmt.emphasis`),b(`fmt.strike`),b(`fmt.highlight`),b(`fmt.code`),b(`fmt.link`),{type:`separator`},b(`para.bulletList`),b(`para.orderedList`),b(`para.taskList`),b(`para.outdent`),b(`para.indent`),b(`para.callout`),b(`para.quote`),b(`edit.softBreak`),{type:`separator`},b(`para.table`),b(`para.code`),b(`para.math`),b(`fmt.imageLocal`),{type:`submenu-item`,submenu:{type:`submenu`,name:`更多`,icon:`more`,items:[b(`fmt.underline`),b(`fmt.superscript`),b(`fmt.subscript`),b(`fmt.inlineMath`),b(`fmt.comment`),b(`fmt.clear`),{type:`separator`},b(`para.hr`),b(`para.footnote`),b(`para.toc`),b(`para.yaml`),{type:`separator`},b(`edit.emoji`),b(`edit.find`),b(`view.mode`),{type:`separator`},{type:`submenu-item`,submenu:{type:`submenu`,name:i(`整理`,`Tidy`),icon:`sparkles`,items:[b(`format.typography`),b(`format.trimLineEnds`),b(`format.collapseBlankLines`),b(`format.removeBlankLines`),b(`format.padTables`)]}},b(`view.focus`),b(`view.fullscreen`)]}}]}function C(){return[b(`edit.undo`),b(`edit.redo`),b(`fmt.clear`),b(`para.h2`),b(`para.h3`),{type:`submenu-item`,submenu:{type:`submenu`,name:i(`标题`,`Heading`),icon:`heading`,items:[b(`para.h1`),b(`para.h4`),b(`para.h5`),b(`para.h6`),{type:`separator`},b(`para.paragraph`)]}},b(`fmt.strong`),b(`fmt.emphasis`),b(`fmt.highlight`),b(`para.table`),b(`fmt.imageLocal`),b(`para.toc`),b(`para.bulletList`),b(`para.orderedList`),b(`para.taskList`),b(`para.callout`),b(`para.quote`),{type:`submenu-item`,submenu:{type:`submenu`,name:i(`格式`,`Format`),icon:`type`,items:[b(`fmt.strike`),b(`fmt.code`),b(`fmt.superscript`),b(`fmt.subscript`),b(`fmt.inlineMath`),b(`para.footnote`),b(`para.hr`),b(`para.math`),b(`fmt.underline`),b(`fmt.link`)]}},b(`fmt.comment`),b(`para.yaml`),b(`edit.emoji`),b(`para.code`),b(`view.focus`),b(`view.fullscreen`),{type:`command`,id:`view.readingMode`,pinnedRight:!0}]}function w(){return[{type:`command`,id:`edit.undo`,pinned:!0},{type:`command`,id:`edit.redo`,pinned:!0},b(`fmt.strong`),b(`para.bulletList`),b(`fmt.imageLocal`),x(),{type:`submenu-item`,submenu:{type:`submenu`,name:i(`格式`,`Format`),icon:`type`,items:[b(`fmt.emphasis`),b(`fmt.strike`),b(`fmt.highlight`),b(`fmt.code`),b(`fmt.link`),b(`para.callout`),b(`para.quote`),b(`edit.softBreak`),b(`para.taskList`),b(`fmt.plain`),b(`fmt.clear`)]}},{type:`submenu-item`,submenu:{type:`submenu`,name:i(`插入`,`Insert`),icon:`plus`,items:[b(`para.table`),b(`para.code`),b(`para.math`),{type:`separator`},b(`para.hr`),b(`para.footnote`),b(`edit.emoji`),b(`view.commandPalette`)]}}]}function T(){return[b(`fmt.strong`),b(`fmt.emphasis`),b(`fmt.strike`),b(`fmt.highlight`),b(`fmt.code`),b(`fmt.link`),{type:`separator`},{type:`submenu-item`,submenu:{type:`submenu`,name:i(`格式`,`Format`),icon:`type`,items:[b(`fmt.underline`),b(`fmt.superscript`),b(`fmt.subscript`),b(`fmt.inlineMath`),b(`fmt.comment`),b(`fmt.clear`)]}},{type:`submenu-item`,submenu:{type:`submenu`,name:i(`插入`,`Insert`),icon:`plus`,items:[b(`para.table`),b(`para.code`),b(`para.math`),{type:`separator`},b(`para.hr`),b(`para.footnote`),b(`para.toc`),b(`edit.emoji`)]}}]}function E(){return[b(`fmt.strong`),b(`fmt.emphasis`),b(`fmt.highlight`),b(`fmt.link`),{type:`submenu-item`,submenu:{type:`submenu`,name:i(`格式`,`Format`),icon:`type`,items:[b(`fmt.strike`),b(`fmt.code`),b(`fmt.inlineMath`),b(`fmt.comment`),b(`fmt.clear`)]}}]}function D(e=!1){let t={type:`submenu-item`,submenu:{type:`submenu`,name:i(`文字`,`Text`),icon:`type`,items:[b(`fmt.strong`),b(`fmt.emphasis`),b(`fmt.strike`),b(`fmt.code`),b(`fmt.highlight`),b(`fmt.link`),b(`fmt.plain`)]}};return[b(`edit.undo`),b(`edit.redo`),b(`para.quote`),t,x(),b(`para.indent`),b(`para.outdent`),b(`list.newSibling`),b(`list.newChild`),b(`fmt.imageLocal`),b(`edit.softBreak`),b(`list.fold`),b(`list.unfold`),b(`outline.zoomIn`)]}function O(e=!1){return{top:{enabled:!1,items:D(e)},fixed:{enabled:!0,items:D(e)},following:{enabled:!1,items:[]},iconSize:18,layout:`left`,fixedStyle:`formatbar`,background:``}}function k(e=!1){return{top:{enabled:!e,items:e?w():C()},fixed:{enabled:e,items:e?w():S()},following:{enabled:!1,items:e?E():T()},iconSize:18,layout:`left`,fixedStyle:`formatbar`,background:``}}function ie(e){return JSON.parse(JSON.stringify(e))}function ae(e,t=!1,n=`default`){return ie(n===`outline`?D(t):t?e===`following`?E():w():e===`top`?C():e===`following`?T():S())}function A(e,t=!1,n=`default`){let r=n===`outline`?O(t):k(t),i=e&&typeof e==`object`?e:{},a=e=>{let t=i[e],n=t&&typeof t==`object`?t:{};return{enabled:typeof n.enabled==`boolean`?n.enabled:r[e].enabled,items:oe(n.items,r[e].items)}},o=i.centered,s=i.layout===`left`||i.layout===`center`||i.layout===`full`?i.layout:o===!0?`center`:`left`,c={top:a(`top`),fixed:a(`fixed`),following:a(`following`),iconSize:typeof i.iconSize==`number`&&Number.isFinite(i.iconSize)?Math.min(28,Math.max(14,i.iconSize)):r.iconSize,layout:s,fixedStyle:i.fixedStyle===`standard`?`standard`:`formatbar`,background:typeof i.background==`string`?i.background.trim():r.background};return te(c,t),c}function oe(e,t){if(!Array.isArray(e))return ie(t);let n=[];for(let t of e){if(!t||typeof t!=`object`)continue;let e=t,r=e.pinnedRight===!0?{pinnedRight:!0}:e.pinned===!0?{pinned:!0}:{};if(e.type===`separator`)n.push({type:`separator`});else if(e.type===`command`&&typeof e.id==`string`&&e.id){let t={type:`command`,id:e.id,...r};typeof e.icon==`string`&&e.icon&&(t.icon=e.icon),n.push(t)}else if(e.type===`custom`&&e.command&&typeof e.command==`object`){let t=e.command;typeof t.id==`string`&&typeof t.name==`string`&&n.push({type:`custom`,command:t,...r})}else if(e.type===`submenu-item`&&e.submenu&&typeof e.submenu==`object`){let t=e.submenu;if(typeof t.name!=`string`||!t.name)continue;n.push({type:`submenu-item`,...r,submenu:{type:t.type===`row`?`row`:`submenu`,name:t.name,...typeof t.icon==`string`&&t.icon?{icon:t.icon}:{},items:oe(t.items,[])}})}}return n}function se(e){return e.replace(/[\uFF01-\uFF5E]/g,e=>String.fromCharCode(e.charCodeAt(0)-65248))}function j(e){if(typeof e!=`string`)return`/`;let t=Array.from(e.trim());if(!t.length)return`/`;let n=se(t[0]);return/[\s\p{L}\p{N}]/u.test(n)?`/`:n}function ce(e,t=`/`){if(!Array.isArray(e))return[];let n=j(t),r=new Map;for(let t of e){if(!t||typeof t!=`object`)continue;let e=t,i=typeof e.trigger==`string`?e.trigger.trim():``;for(;i.startsWith(n);)i=i.slice(n.length).trim();if(!i||i.length>32||/\s/.test(i)||i.includes(n))continue;let a=typeof e.command==`string`?e.command.trim():``;if(!a||a.length>200)continue;let o=typeof e.name==`string`?e.name.trim().slice(0,60):``,s=i.toLowerCase(),c=r.get(s),l=o?{trigger:i,command:a,name:o}:{trigger:i,command:a};(c||r.size<50)&&r.set(s,l)}return[...r.values()]}var le=/[\s([{（【《「『〈“‘"'`]/u;function ue(e){return e===`/`?[`/`,`、`]:[e]}function de(e,t){let n=j(t);if(!e)return null;let r=se(e),i=ue(n),a=-1;for(let e of i){let t=r.lastIndexOf(e);t>a&&(a=t)}if(a<0)return null;let o=a===0?``:r[a-1];if(a>0&&!le.test(o))return null;let s=r.slice(a+1);return s.length>40||/\s/.test(s)||i.some(e=>s.includes(e))?null:{from:a,query:s}}function M(e,t){if(!e)return!1;let n=0;for(let r of t){let t=e.indexOf(r,n);if(t<0)return!1;n=t+r.length}return!0}function fe(e,t){let n=t.trim().toLowerCase();if(!n)return 0;let r=e.trigger.toLowerCase(),i=e.label.toLowerCase(),a=e.commandId.toLowerCase(),o=e.pinyin?.[0]?.toLowerCase()??``,s=e.pinyin?.[1]?.toLowerCase()??``,c=null,l=(e,t,r,i)=>{if(!e)return;let a=e===n?t:e.startsWith(n)?r:e.includes(n)?i:null;a!==null&&(c===null||a>c)&&(c=a)};return l(r,1e3,900,500),l(i,980,880,760),l(o,960,860,620),l(s,940,840,600),l(a,800,700,400),c===null?n.length<2?null:M(o,n)?320:M(s,n)?300:M(i,n)?280:M(r,n)?240:M(a,n)?160:null:c}function pe(e){return typeof e==`string`&&e.trim().length>0&&!/[\\/]/.test(e)&&e!==`.`&&e!==`..`}function me(e){if(!Array.isArray(e))return[];let t=new Set,n=[];for(let r of e){if(!pe(r))continue;let e=r.toLocaleLowerCase();t.has(e)||(t.add(e),n.push(r))}return n}function he(e){if(!Array.isArray(e))return[];let t=[],n=new Set;for(let r of e){if(typeof r!=`string`)continue;let e=o(r);e&&!n.has(e)&&(n.add(e),t.push(e))}return t}function ge(e){return me(e)}function _e(e){let t={};if(!e||typeof e!=`object`||Array.isArray(e))return t;for(let[n,r]of Object.entries(e)){let e=he(r);e.length&&(t[n]=e)}return t}function ve(e,t){let n=new Set(t.treeHiddenFolderNames.map(e=>e.toLocaleLowerCase())),r=new Set((t.treeHiddenFolderPaths[e]??[]).map(o).filter(Boolean)),i=n.size>0||r.size>0;return{isPathHidden(e){if(!i)return!1;let t=o(e);if(!t)return!1;let a=``;for(let e of t.split(`/`))if(a=a?`${a}/${e}`:e,r.has(a)||n.size&&n.has(e.toLocaleLowerCase()))return!0;return!1}}}function ye(e,t){return e===t||e.startsWith(`${t}/`)}var N=`/* Morz base content styles (the equivalent of 参考编辑器's base.css). Applies to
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
/* 任务四态与编辑器 CheckboxWidget / TaskStateWidget 同步：
   进行中（半填充橙框）、已取消（灰框横杠 + 删除线）；待办/已完成沿用主题 checkbox，
   保留自定义主题对 input[type=checkbox] 的形状与配色。 */
#write .task-list-item[data-task-state="done"] { color: var(--task-done-color, inherit); }
#write .task-list-item[data-task-state="cancelled"] {
  color: var(--task-done-color, var(--meta-content-color, #8a8f98));
  text-decoration: line-through;
  opacity: 0.65;
}
#write .task-list-item-checkbox[data-task-state="doing"],
#write .task-list-item-checkbox[data-task-state="cancelled"] {
  -webkit-appearance: none;
  appearance: none;
  box-sizing: border-box;
  width: 1.02em;
  height: 1.02em;
  padding: 2px;
  border: 1.5px solid currentColor;
  border-radius: 0.25em;
  background-color: transparent;
  background-origin: content-box;
  background-clip: content-box;
  background-repeat: no-repeat;
  vertical-align: -0.16em;
  print-color-adjust: exact;
  -webkit-print-color-adjust: exact;
}
#write .task-list-item-checkbox[data-task-state="doing"] {
  color: var(--task-state-doing, #d97706);
  background-image: linear-gradient(90deg, currentColor 0 50%, transparent 50%);
}
#write .task-list-item-checkbox[data-task-state="cancelled"] {
  color: var(--task-state-cancelled, #9ca3af);
  background-image: linear-gradient(currentColor, currentColor);
  background-size: 60% 2px;
  background-position: center;
}
/* Logseq 状态词（TODO / DOING / DONE / CANCELED）徽章 */
#write .md-task-state {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  margin-right: 0.35em;
  padding: 0 6px;
  border-radius: 999px;
  font-size: 0.78em;
  font-weight: 700;
  letter-spacing: 0.04em;
  line-height: 1.55;
  vertical-align: 0.08em;
  background: rgba(127, 127, 127, 0.14);
  background: color-mix(in srgb, currentColor 14%, transparent);
  print-color-adjust: exact;
  -webkit-print-color-adjust: exact;
}
#write .md-task-state svg { width: 12px; height: 12px; flex: none; }
#write .md-task-state.is-open { color: var(--task-state-open, #64748b); }
#write .md-task-state.is-doing { color: var(--task-state-doing, #d97706); }
#write .md-task-state.is-done { color: var(--task-state-done, #16a34a); }
#write .md-task-state.is-cancelled { color: var(--task-state-cancelled, #9ca3af); }
#write .md-task-state.is-cancelled .md-task-state-word { text-decoration: line-through; }
#write code { font-family: var(--monospace); font-size: 0.9em; background: var(--inline-code-bg, #f3f4f4); color: var(--inline-code-color, var(--primary-color, #d14)); padding: 0.12em 0.35em; border-radius: 4px; }
#write pre.md-fences { font-family: var(--monospace); font-size: 0.9em; line-height: 1.5; background: var(--code-block-bg, #f8f8f8); border: 1px solid var(--code-block-frame, var(--code-block-border, #e7eaed)); border-radius: var(--code-block-radius, 3px); padding: 8px 1em; overflow-x: auto; white-space: pre-wrap; break-inside: avoid; }
#write pre.md-fences code { background: transparent; padding: 0; font-size: 1em; color: inherit; }
/* 代码块标题（\`\`\`lang title="…"）：阅读/导出时贴在代码块上方，与编辑器头部一致。 */
#write .md-code-block { margin: 1em 0; break-inside: avoid; }
#write .md-code-block-title {
  padding: 7px 1em 5px; border: 1px solid var(--code-block-frame, var(--code-block-border, #e7eaed)); border-bottom: 0;
  border-radius: var(--code-block-radius, 3px) var(--code-block-radius, 3px) 0 0;
  background: var(--code-block-header-bg, var(--code-block-bg, #f8f8f8));
  color: var(--code-block-title-color, var(--meta-content-color, #777));
  font-family: var(--text-font); font-size: 0.88em; font-weight: var(--code-block-title-weight, 600); line-height: 1.4;
  box-shadow: inset 0 -1px 0 var(--code-block-header-border, transparent);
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
`,be=`/* Morz "Fjord" — 峡湾。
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
  -
    id: morz-caret-off
    title: Disable theme cursor
    title.zh: 关闭主题光标美化
    type: class-toggle
    default: false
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
  --caret-color: var(--primary-color);
  /* 峡湾光标：冷蓝笔锋，轻微加粗；不加光晕，避免闪烁重绘。 */
  --caret-width: 2px;
  --caret-blink: 1.2s;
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
`,xe=`/* Fjord — dark variant. Same blue accent and Inter typography, deep fjord water. */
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
`,Se=`/* Morz "Paper & Ink" — 墨与纸。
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
  -
    id: morz-caret-off
    title: Disable theme cursor
    title.zh: 关闭主题光标美化
    type: class-toggle
    default: false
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
  /* 代码块：去掉外框线，用浅一档的标题栏和圆角分出层次。 */
  --code-block-frame: transparent;
  --code-block-radius: 10px;
  --code-block-header-bg: var(--code-block-bg);
  --code-block-header-border: rgba(60, 45, 25, 0.04);
  --code-block-title-color: #352e26;
  --code-block-title-weight: 600;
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

#write pre.md-fences { border-radius: var(--code-block-radius, 10px); }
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
  /* 朱砂笔锋：比默认略粗、闪烁稍慢；主题设置里可关闭。
     不加 box-shadow 光晕：WebView 在每次闪烁重绘时成本明显。 */
  --caret-width: 2px;
  --caret-blink: 1.25s;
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
`,Ce=`/* Paper & Ink — dark variant. Warm ink-black paper, same vermilion and sans-serif body. */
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
  --code-block-frame: transparent;
  --code-block-radius: 10px;
  --code-block-header-bg: var(--code-block-bg);
  --code-block-header-border: rgba(255, 235, 210, 0.035);
  --code-block-title-color: #eadfce;
  --code-block-title-weight: 600;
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
`,we=`/* Morz "Index" — 索引卡。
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
  -
    id: morz-caret-off
    title: Disable theme cursor
    title.zh: 关闭主题光标美化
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
  --select-text-bg-color: #c9963f;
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
  --card-tab-h3: #4f6b4a;
  --caret-color: var(--card-tab);
  /* 索引标签色的笔锋：略粗、慢半拍；不加光晕，避免闪烁重绘。 */
  --caret-width: 2px;
  --caret-blink: 1.3s;
  --card-shadow: 0 1px 0 rgba(0, 0, 0, 0.05), 0 12px 34px rgba(40, 32, 20, 0.12);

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

/* 卡片本身：编辑器里 #write 就是 .cm-content，导出时是一个 div，两种形态都成立。
   注意：背景不能直接画在 .cm-content 上——CodeMirror 的选区层 z-index 是 -2，
   会被不透明背景整个盖住（表现就是“选不中文字，只能拖动”）。卡片背景改用
   ::before 的负 z-index 层，落在选区层后面；导出容器仍直接上背景。 */
#write {
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 2px;
  box-shadow: var(--card-shadow);
}
#write.cm-content {
  background: transparent;
  border-color: transparent;
  box-shadow: none;
  position: relative;
}
#write.cm-content::before {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  /* 纸面只覆盖正文卡片自身；边注排在纸面外的留白区，不扩宽纸面也不改正文宽度 */
  left: 0;
  right: 0;
  z-index: -3;
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 2px;
  box-shadow: var(--card-shadow);
  pointer-events: none;
}
#write.cm-content { margin: 26px auto 40px; padding-bottom: 30vh; }
#write { margin: 26px auto 40px; }

/* 分屏：两栏共用一张索引卡，而不是各画一张卡片。
   卡片从标签条下方开始，工具栏落在卡片顶部；中间用标题色带做淡化分割。 */
.editor-groups.is-split[data-orientation="horizontal"]::before {
  content: "";
  position: absolute;
  inset: 41px clamp(12px, 2vw, 24px) 0;
  z-index: 0;
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 2px;
  box-shadow: var(--card-shadow);
  pointer-events: none;
}
.editor-groups.is-split[data-orientation="horizontal"] .editor-group { z-index: 1; }
/* 工具栏不再自己铺一层底色，直接落在共用卡片上 */
.editor-groups.is-split[data-orientation="horizontal"] .toolbar-bar { background: transparent; }
/* 组内正文卡片退成透明，文字落在共用卡片上 */
.editor-groups.is-split[data-orientation="horizontal"] #write.cm-content {
  background: transparent;
  border-color: transparent;
  box-shadow: none;
}
.editor-groups.is-split[data-orientation="horizontal"] #write.cm-content::before { display: none; }
/* 全页看板等插件视图也落在共用卡片上：不要另铺一层界面底色盖住索引卡。 */
.editor-groups.is-split[data-orientation="horizontal"] .plugin-view:has(.dash-home-host) { background: transparent; }
.editor-groups.is-split[data-orientation="horizontal"] .plugin-view:has(.dash-home-host) .plugin-view-header,
.editor-groups.is-split[data-orientation="horizontal"] .plugin-view:has(.dash-home-host) .plugin-view-body.dash-home-host,
.editor-groups.is-split[data-orientation="horizontal"] .plugin-view:has(.dash-home-host) .dash-home {
  background: transparent;
}
/* 中间分割线：索引卡标签色的短横排，悬停时连成实线 */
.editor-groups.is-split[data-orientation="horizontal"] .editor-split-resizer::before {
  background: repeating-linear-gradient(to bottom,
    color-mix(in srgb, var(--card-tab) 42%, transparent) 0 6px,
    transparent 6px 12px);
  opacity: 0.9;
}
.editor-groups.is-split[data-orientation="horizontal"] .editor-split-resizer:hover::before {
  background: var(--card-tab);
  opacity: 0.8;
}

/* 桌面：两层很淡的斑，别做成一整块均匀的米色 */
.editor-pane {
  background-image:
    radial-gradient(circle at 20% 30%, rgba(255, 255, 255, 0.22) 0 40%, transparent 41%),
    radial-gradient(circle at 78% 70%, rgba(0, 0, 0, 0.035) 0 35%, transparent 36%);
  background-size: 420px 420px, 380px 380px;
}

#write h1 { font-size: 1.95em; font-weight: 600; line-height: 1.3; letter-spacing: -0.01em; }
/* 索引标签：每级标题左边一条色带。
   用内容盒定位的背景色带，而不是 border-left：实时预览的标题行上下 padding
   不对称，border 会跟着整个行盒偏移，看起来比文字偏上；背景按内容行盒垂直居中。 */
#write h2 {
  font-size: 1.05em; font-weight: 600; padding-left: 13px;
  background-image: linear-gradient(var(--card-tab), var(--card-tab));
  background-repeat: no-repeat;
  background-origin: content-box;
  background-position: -13px 0;
  background-size: 3px 100%;
}
#write h3 {
  font-size: 1em; font-weight: 600; padding-left: 11px;
  background-image: linear-gradient(var(--card-tab-h3), var(--card-tab-h3));
  background-repeat: no-repeat;
  background-origin: content-box;
  background-position: -11px 0;
  background-size: 2px 100%;
}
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

body.index-no-bars #write h2, body.index-no-bars #write h3 { background-image: none; padding-left: 0; }
`,Te=`/* Index Card — dark variant. A warm charcoal card box, same terracotta tabs. */
:root {
  --bg-color: #171512;
  --text-color: #e6dfd2;
  --side-bar-bg-color: #201c17;
  --control-text-color: #b9ae9b;
  --item-hover-bg-color: rgba(255, 230, 190, 0.055);
  --active-file-bg-color: #2b251d;
  --active-file-border-color: #d08a6a;
  --primary-color: #d08a6a;
  --select-text-bg-color: #8a5a3a;
  --ui-border-color: rgba(230, 210, 175, 0.18);

  --card-bg: #24201a;
  --card-2: #2b261e;
  --card-border: #3d362b;
  --card-tab: #d08a6a;
  --card-tab-h3: #8fae86;
  --card-shadow: 0 1px 0 rgba(0, 0, 0, 0.3), 0 12px 34px rgba(0, 0, 0, 0.4);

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
#write {
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.3), 0 12px 34px rgba(0, 0, 0, 0.4);
}
.editor-pane {
  background-image:
    radial-gradient(circle at 20% 30%, rgba(255, 240, 220, 0.035) 0 40%, transparent 41%),
    radial-gradient(circle at 78% 70%, rgba(0, 0, 0, 0.28) 0 35%, transparent 36%);
}
#write a:hover { background: #322b22; }
#write code { color: #e3b18f; }
/* 状态栏与正文卡片同底色 */
.statusbar { background: var(--card-bg); color: var(--control-text-color); border-top-color: var(--card-border); }
.titlebar { background: var(--card-2); border-bottom-color: rgba(230, 210, 175, 0.12); }
`,Ee=`/* Morz "Broadsheet" — 报刊。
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
  -
    id: morz-caret-off
    title: Disable theme cursor
    title.zh: 关闭主题光标美化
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
  /* 印刷笔锋：略粗、慢一点闪；不加光晕，避免闪烁时重绘开销。 */
  --caret-width: 2.5px;
  --caret-blink: 1.45s;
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
`,De=`/* Broadsheet — dark variant. 夜版新闻纸：Clay 式暖黑底、陶土橙强调；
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
`,Oe=`/* Morz "Plain" — 素读。
   只服务阅读的单色主题：明面是暖灰纸、暗面是冷板岩，全程只有黑白两色，
   强调色就是墨色本身（浅色 #273639 墨青，深色 #cfd9d8 纸灰）——没有彩色点缀。
   界面只有两种底色——侧栏、顶栏、状态栏、右栏、工作区同属界面层（#e7e2db），
   笔记正文是一张暖灰纸（#eeeae4）。深色版方向一致：界面层 #182123，纸面 #1e2729。
   正文按长文阅读调：行高 1.8、段距 1.1em、正文色 #1f2424，加粗只到 600。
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
    default-light: '#273639'
    default-dark: '#cfd9d8'
  -
    id: morz-caret-off
    title: Disable theme cursor
    title.zh: 关闭主题光标美化
    type: class-toggle
    default: false
*/

:root {
  --bg-color: #eeeae4;
  --text-color: #1f2424;
  --side-bar-bg-color: #e7e2db;
  --control-text-color: #5f635d;
  --item-hover-bg-color: rgba(31, 36, 36, 0.05);
  --active-file-bg-color: #dad5cd;
  --active-file-border-color: #273639;
  --primary-color: #273639;
  --caret-color: var(--primary-color);
  /* 素读：细一点、慢一点，不加光晕，保持安静；主题设置里可关闭。 */
  --caret-width: 1.5px;
  --caret-blink: 1.7s;
  --caret-glow: none;
  --select-text-bg-color: #b3ccc5;
  --ui-border-color: #dcd6ce;
  --ui-font-size: 13px;

  --text-font: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Helvetica Neue", Arial, system-ui, sans-serif;
  --write-font: var(--text-font);
  --write-font-size: 16.5px;
  --write-line-height: 1.8;
  --write-padding-x: 32px;
  --monospace: "JetBrains Mono", "Cascadia Code", "SF Mono", Consolas, monospace;

  /* 阅读版式的几个色：细线、引用底、代码底、纸面边框。 */
  --plain-card-border: rgba(31, 36, 36, 0.10);
  --plain-card-shadow: 0 1px 2px rgba(31, 36, 36, 0.04), 0 8px 28px rgba(31, 36, 36, 0.06);
  --plain-rule: #e2dcd4;
  --plain-quote-fill: #e9e4dd;
  --plain-quote-rule: #94a4a2;
  --plain-code-fill: #e9e4dd;
  --plain-code-border: #ded8d0;
  --plain-heading-mark: #a4afac;
  --plain-link-hover: rgba(39, 54, 57, 0.07);

  --link-color: #273639;
  --tag-color: #5c605a;
  --tag-background: #e5e0d9;
  --inline-code-bg: var(--plain-code-fill);
  --code-block-bg: var(--plain-code-fill);
  --code-block-border: var(--plain-code-border);
  --blockquote-border: var(--plain-quote-rule);
  --blockquote-color: #4d5350;
  --hr-color: var(--plain-rule);
  --table-border-color: var(--plain-rule);
  --table-stripe-bg: transparent;
  --md-char-color: #9b9c94;
  --meta-content-color: #666a62;
  --meta-block-bg: #e7e2db;
  --mark-bg-color: #e6dfc2;
  --kbd-bg: #e7e2db;
  --kbd-border: #d5cfc6;
  --task-done-color: #8b8f87;
  /* 打印/导出仍是一整页白纸：整页暖底打印既费墨又偏色。 */
  --print-bg: #ffffff;
}

/* 两种底色：界面层（侧栏/顶栏/状态栏/右栏/工具栏/工作区）同色，
   笔记正文是一张浮在其中的纸（学索引卡的分层，但不带卡片标签）。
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
   边框、圆角与阴影只给编辑器里的纸，导出/打印仍是一整页白纸。
   背景不能直接画在 .cm-content 上：CodeMirror 选区层 z-index 为 -2，会被不透明
   背景盖住（表现为选不中文字、拖动变成移动文本）。纸面改用 ::before 负 z-index 层。 */
#write { background: var(--bg-color); }
#write.cm-content {
  margin: 22px auto 40px;
  background: transparent;
  border-color: transparent;
  box-shadow: none;
  position: relative;
}
#write.cm-content::before {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  /* 纸面只覆盖正文纸张自身；边注排在纸面外的留白区，不扩宽纸面也不改正文宽度 */
  left: 0;
  right: 0;
  z-index: -3;
  background: var(--bg-color);
  border: 1px solid var(--plain-card-border);
  border-radius: 10px;
  box-shadow: var(--plain-card-shadow);
  pointer-events: none;
}

/* 分屏：两栏共用一张纸，不再各漂一张卡片；中间只留一条淡线。 */
.editor-groups.is-split[data-orientation="horizontal"]::before {
  content: "";
  position: absolute;
  inset: 41px clamp(12px, 2vw, 24px) 0;
  z-index: 0;
  background: var(--bg-color);
  border: 1px solid var(--plain-card-border);
  border-radius: 10px;
  box-shadow: var(--plain-card-shadow);
  pointer-events: none;
}
.editor-groups.is-split[data-orientation="horizontal"] .editor-group { z-index: 1; }
.editor-groups.is-split[data-orientation="horizontal"] .toolbar-bar { background: transparent; }
.editor-groups.is-split[data-orientation="horizontal"] #write.cm-content {
  background: transparent;
  border-color: transparent;
  box-shadow: none;
}
.editor-groups.is-split[data-orientation="horizontal"] #write.cm-content::before { display: none; }
/* 全页看板等插件视图也落在共用卡片上：不要另铺一层界面底色盖住纸面。 */
.editor-groups.is-split[data-orientation="horizontal"] .plugin-view:has(.dash-home-host) { background: transparent; }
.editor-groups.is-split[data-orientation="horizontal"] .plugin-view:has(.dash-home-host) .plugin-view-header,
.editor-groups.is-split[data-orientation="horizontal"] .plugin-view:has(.dash-home-host) .plugin-view-body.dash-home-host,
.editor-groups.is-split[data-orientation="horizontal"] .plugin-view:has(.dash-home-host) .dash-home {
  background: transparent;
}
.editor-groups.is-split[data-orientation="horizontal"] .editor-split-resizer::before {
  background: var(--plain-card-border);
  opacity: 0.9;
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
`,ke=`/* Plain — dark variant. 同一种单色气质，仍然是两种底色：
   界面层（侧栏/顶栏/状态栏/右栏/工作区）#182123，笔记纸面 #1e2729（板岩底）。
   纸面比界面亮一档，像灯下的一张纸；正文色 #d8e0e0，强调只到纸灰 #cfd9d8。 */
:root {
  --bg-color: #1e2729;
  --text-color: #d8e0e0;
  --side-bar-bg-color: #182123;
  --control-text-color: #a7b1b1;
  --item-hover-bg-color: rgba(216, 224, 224, 0.055);
  --active-file-bg-color: #273234;
  --active-file-border-color: #cfd9d8;
  --primary-color: #cfd9d8;
  --select-text-bg-color: #3d5f60;
  --ui-border-color: rgba(216, 224, 224, 0.10);

  --plain-card-border: rgba(216, 224, 224, 0.075);
  --plain-card-shadow: 0 1px 2px rgba(0, 0, 0, 0.24), 0 8px 28px rgba(0, 0, 0, 0.36);
  --plain-rule: #303b3d;
  --plain-quote-fill: #232d2f;
  --plain-quote-rule: #46585a;
  --plain-code-fill: #232d2f;
  --plain-code-border: #303b3d;
  --plain-heading-mark: #5a6b6c;
  --plain-link-hover: rgba(207, 217, 216, 0.09);

  --link-color: #cfd9d8;
  --tag-color: #b9c3c3;
  --tag-background: #273234;
  --blockquote-color: #b9c3c3;
  --md-char-color: #6f7f80;
  --meta-content-color: #9aa8a8;
  --meta-block-bg: #1b2426;
  --mark-bg-color: #484a2e;
  --kbd-bg: #263032;
  --kbd-border: #364244;
  --task-done-color: #7d8a8a;
  --print-bg: #1e2729;
  color-scheme: dark;
}
`,Ae=`/* Morz "Night" — 夜色。蓝灰暗底、纸白正文，强调色是月光蓝。 */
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
  -
    id: morz-caret-off
    title: Disable theme cursor
    title.zh: 关闭主题光标美化
    type: class-toggle
    default: false
*/

:root {
  --bg-color: #363b40; --text-color: #b8bfc6; --side-bar-bg-color: #2e3033; --control-text-color: #b7b7b7;
  --item-hover-bg-color: #70717d; --active-file-bg-color: #4a4f55; --active-file-border-color: #b8bfc6;
  --primary-color: #a3d5fe; --window-border: 1px solid #555; --select-text-bg-color: #4a89dc; --caret-color: #ffffff;
  /* 夜色光标：纸白略粗、偏快的呼吸；不加光晕，避免闪烁重绘。 */
  --caret-width: 2px;
  --caret-blink: 1.1s;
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
`,je=`/* Night — light variant. Same moonlight blue, now on a cool paper white. */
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
`,Me=`/* Morz "Graphite" — 石墨。中性深灰、低饱和蓝，长时间写作不刺眼。 */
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
  -
    id: morz-caret-off
    title: Disable theme cursor
    title.zh: 关闭主题光标美化
    type: class-toggle
    default: false
*/

:root {
  --bg-color: #1e1f22; --text-color: #d7d9dd; --side-bar-bg-color: #18191b; --control-text-color: #a4a8ae;
  --item-hover-bg-color: rgba(255, 255, 255, 0.06); --active-file-bg-color: #2c3038; --primary-color: #7aa7f7;
  /* 文件树层级线：铅笔画的细线，低对比、不抢正文。 */
  --tree-guide-color: color-mix(in srgb, var(--text-color) 20%, transparent);
  --select-text-bg-color: #33496e; --window-border: 1px solid #2c2e33; --caret-color: #ffffff;
  /* 石墨光标：细白的铅笔尖，节奏稳定；不加光晕。 */
  --caret-width: 2px;
  --caret-blink: 1.15s;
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
`,Ne=`/* Graphite — light variant. The same neutral low-saturation blue on paper. */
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
`,Pe=`/* Morz "Terminal" — 终端与文件。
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
  -
    id: morz-caret-off
    title: Disable theme cursor
    title.zh: 关闭主题光标美化
    type: class-toggle
    default: false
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
  --caret-color: #5eead4;
  /* 终端光标：更粗、更快的提示符节奏；不加光晕，避免闪烁重绘。 */
  --caret-width: 3px;
  --caret-blink: 0.95s;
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
  --code-block-radius: 0px;
  --code-block-header-bg: #161c20;
  --code-block-header-border: transparent;
  --code-block-title-color: #eef3f6;
  --code-block-title-weight: 600;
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
  background: var(--code-block-header-bg);
  border-bottom: 1px solid var(--code-block-border);
}
/* 代码正文与窗口条之间的留白放在**代码区**里（黑色底），不是把标题栏拉厚：
   标题栏保持细条，第一行代码前空出 14px，看起来才是内容离窗框有距离。 */
.md-live .md-code-header-line + .cm-line { padding-top: 14px !important; }
/* 标题栏左侧留给 >_ 提示符，标题从提示符右侧开始，不再互相盖住。 */
.md-live .md-code-header { top: 8px; left: 34px; }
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
`,Fe=`/* Terminal — light variant. A daylight terminal: same mono type and teal prompt. */
:root {
  --bg-color: #f7f9fa;
  --text-color: #1d2a2e;
  --side-bar-bg-color: #eef2f4;
  --control-text-color: #52646a;
  --item-hover-bg-color: rgba(20, 50, 55, 0.045);
  --active-file-bg-color: rgba(15, 118, 110, 0.1);
  --active-file-border-color: #0f766e;
  --primary-color: #0f766e;
  --caret-color: #0f766e;
  --select-text-bg-color: rgba(15, 118, 110, 0.18);
  --ui-border-color: #cfd9dd;

  --link-color: #0f766e;
  --tag-color: #0f766e;
  --inline-code-bg: #e3eaec;
  --code-block-bg: #eef2f4;
  --code-block-border: #cfd9dd;
  --code-block-color: #1d2a2e;
  --code-block-radius: 0px;
  --code-block-header-bg: #e3eaed;
  --code-block-header-border: transparent;
  --code-block-title-color: #142024;
  --code-block-title-weight: 600;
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
`,P=`morz-plugin-theme-aliases`;function Ie(){if(typeof document>`u`||!document.body)return``;let e=getComputedStyle(document.body),t=(...t)=>{for(let n of t){let t=e.getPropertyValue(n).trim();if(t)return t}return``},n=t(`--ui-bg`,`--bg-color`)||`#fff`,r=t(`--ui-panel`,`--side-bar-bg-color`)||n,i=t(`--ui-text`,`--text-color`)||`#333`,a=t(`--ui-strong`,`--text-color`)||i,o=t(`--ui-muted`,`--meta-content-color`)||i,s=t(`--ui-accent`,`--primary-color`)||`#4183c4`,c=t(`--ui-on-accent`)||`#fff`,l=t(`--ui-border`,`--ui-border-color`)||`rgba(128, 128, 128, 0.22)`,u=t(`--ui-border-strong`)||l,d=t(`--ui-hover`,`--item-hover-bg-color`)||`rgba(128, 128, 128, 0.08)`,f=t(`--ui-active`,`--active-file-bg-color`)||d,p=t(`--ui-shadow`)||`0 10px 30px rgba(0, 0, 0, 0.16), 0 2px 6px rgba(0, 0, 0, 0.08)`,m=t(`--ui-font`)||`system-ui, sans-serif`,ee=t(`--text-font`,`--ui-font`)||m,te=t(`--monospace`,`--ui-mono`)||`ui-monospace, Consolas, monospace`,ne=t(`--write-font-size`)||`16px`,h=t(`--ui-danger`)||`#e93147`,g=t(`--task-state-done`)||`#16a34a`,_=t(`--task-state-doing`)||`#d97706`,re=t(`--mark-bg-color`)||`#ffef9e`,v=t(`--code-block-bg`,`--inline-code-bg`)||d,y=t(`--code-block-color`,`--code-normal`,`--text-normal`)||i,b=t(`--link-color`,`--primary-color`)||s,x=t(`--table-border-color`)||l,S=t(`--table-header-bg`)||`transparent`,C=t(`--table-stripe-bg`)||`transparent`,w=t(`--scrollbar-thumb`)||`rgba(128, 128, 128, 0.32)`,T=t(`--scrollbar-thumb-hover`)||w,E=`color-mix(in srgb, ${s} 22%, transparent)`;return`:where(:root) {\n${[[`--background-primary`,n],[`--background-primary-alt`,n],[`--background-secondary`,r],[`--background-secondary-alt`,r],[`--background-modifier-border`,l],[`--background-modifier-border-hover`,u],[`--background-modifier-border-focus`,s],[`--background-modifier-hover`,d],[`--background-modifier-active-hover`,f],[`--background-modifier-form-field`,n],[`--background-modifier-box-shadow`,p],[`--background-modifier-cover`,`rgba(0, 0, 0, 0.35)`],[`--background-modifier-error`,h],[`--background-modifier-error-hover`,h],[`--background-modifier-success`,g],[`--text-normal`,i],[`--text-muted`,o],[`--text-faint`,o],[`--text-strong`,a],[`--text-accent`,s],[`--text-accent-hover`,s],[`--text-on-accent`,c],[`--text-selection`,E],[`--text-highlight-bg`,re],[`--text-error`,h],[`--text-success`,g],[`--text-warning`,_],[`--interactive-normal`,n],[`--interactive-hover`,d],[`--interactive-accent`,s],[`--interactive-accent-hover`,s],[`--interactive-success`,g],[`--interactive-error`,h],[`--divider-color`,l],[`--scrollbar-bg`,`transparent`],[`--scrollbar-thumb-bg`,w],[`--scrollbar-active-thumb-bg`,T],[`--font-interface`,m],[`--font-text`,ee],[`--font-default`,m],[`--font-monospace`,te],[`--font-text-size`,ne],[`--font-ui-small`,`12px`],[`--font-ui-medium`,`13px`],[`--font-ui-large`,`15px`],[`--link-color`,b],[`--link-color-hover`,s],[`--link-external-color`,b],[`--link-unresolved-color`,o],[`--tag-color`,s],[`--tag-background`,`color-mix(in srgb, ${s} 14%, transparent)`],[`--tag-background-hover`,`color-mix(in srgb, ${s} 22%, transparent)`],[`--code-background`,v],[`--code-normal`,y],[`--table-border-color`,x],[`--table-header-background`,S],[`--table-row-background-hover`,C],[`--checkbox-color`,s],[`--checkbox-color-hover`,s],[`--checkbox-border-color`,l],[`--clickable-icon-radius`,`5px`],[`--radius-s`,`4px`],[`--radius-m`,`6px`],[`--radius-l`,`10px`],[`--radius-xl`,`14px`],[`--size-4-1`,`4px`],[`--size-4-2`,`8px`],[`--size-4-3`,`12px`],[`--size-4-4`,`16px`],[`--size-4-5`,`20px`],[`--size-4-6`,`24px`],[`--size-4-8`,`32px`],[`--icon-xs`,`14px`],[`--icon-s`,`16px`],[`--icon-m`,`18px`],[`--icon-l`,`20px`],[`--icon-xl`,`24px`],[`--shadow-s`,`0 1px 2px rgba(0, 0, 0, 0.08)`],[`--shadow-m`,`0 3px 12px rgba(0, 0, 0, 0.12)`],[`--shadow-l`,p],[`--color-accent`,s],[`--color-red`,`#e93147`],[`--color-orange`,`#ec7500`],[`--color-yellow`,`#e0ac00`],[`--color-green`,`#08b94e`],[`--color-cyan`,`#00bfbc`],[`--color-blue`,`#086ddd`],[`--color-purple`,`#7852ee`],[`--color-pink`,`#d53984`],[`--nav-item-color`,i],[`--nav-item-color-hover`,a],[`--nav-item-background-hover`,d],[`--nav-item-background-active`,f],[`--nav-item-color-active`,a],[`--titlebar-background`,r],[`--titlebar-text-color`,a],[`--tab-background-active`,n],[`--tab-text-color`,o],[`--tab-text-color-active`,a]].map(([e,t])=>`  ${e}: ${t};`).join(`
`)}\n}\n`}function Le(){if(typeof document>`u`||!document.body||!document.head)return;let e=Ie();if(!e)return;let t=document.getElementById(P);t||(t=document.createElement(`style`),t.id=P,document.head.append(t)),t.textContent!==e&&(t.textContent=e)}function Re(e){return l()===`zh`?e.name:e.nameEn??e.name}var ze={github:`fjord`,whitey:`fjord`,pixyll:`fjord`,newsprint:`broadsheet`,cards:`index`};function Be(e){return ze[e]??e}var F=[{id:`paper`,name:`墨与纸`,nameEn:`Paper & Ink`,css:Se,darkCss:Ce,modes:[`light`,`dark`],builtin:!0,default:!0},{id:`fjord`,name:`峡湾`,nameEn:`Fjord`,css:be,darkCss:xe,modes:[`light`,`dark`],builtin:!0},{id:`index`,name:`索引卡`,nameEn:`Index Card`,css:we,darkCss:Te,modes:[`light`,`dark`],builtin:!0},{id:`broadsheet`,name:`报刊`,nameEn:`Broadsheet`,css:Ee,darkCss:De,modes:[`light`,`dark`],builtin:!0},{id:`plain`,name:`素读`,nameEn:`Plain`,css:Oe,darkCss:ke,modes:[`light`,`dark`],builtin:!0},{id:`night`,name:`夜色`,nameEn:`Night`,css:Ae,lightCss:je,modes:[`light`,`dark`],builtin:!0},{id:`graphite`,name:`石墨`,nameEn:`Graphite`,css:Me,lightCss:Ne,modes:[`light`,`dark`],builtin:!0},{id:`terminal`,name:`终端`,nameEn:`Terminal`,css:Pe,lightCss:Fe,modes:[`light`,`dark`],builtin:!0}];function I(e,t){let n=t===`dark`?e.darkCss:e.lightCss;return n?`${e.css}\n${n}`:e.css}var L=new WeakMap;function Ve(e,t){let n=/(?:\.theme-dark|\[data-appearance\s*=\s*["']?dark)/i.test(e),r=/(?:\.theme-light|\[data-appearance\s*=\s*["']?light)/i.test(e);return!(n&&!r&&t!==`dark`||r&&!n&&t!==`light`)}function He(e){return/(?:^|[\s,>+~(])(?:html|body|:root|#morz|#write|\.theme-dark|\.theme-light)(?![\w-])/.test(e)}function R(e,t,n,r){for(let i of Array.from(e))if(i instanceof CSSStyleRule){if(Ve(i.selectorText,t)){let e=He(i.selectorText);for(let t=0;t<i.style.length;t++){let a=i.style[t];a.startsWith(`--`)&&(n.set(a,i.style.getPropertyValue(a).trim()),r&&e&&r.add(a))}}let e=i.cssRules;e?.length&&R(e,t,n,r)}else if(i instanceof CSSMediaRule){if(/print/.test(i.conditionText)||/prefers-color-scheme\s*:\s*dark/i.test(i.conditionText)&&t!==`dark`||/prefers-color-scheme\s*:\s*light/i.test(i.conditionText)&&t!==`light`)continue;R(i.cssRules,t,n,r)}else typeof CSSSupportsRule<`u`&&i instanceof CSSSupportsRule&&R(i.cssRules,t,n,r)}function Ue(e,t,n=0){return n>8||!e.includes(`var(`)?e:Ue(e.replace(/var\(\s*(--[\w-]+)\s*(?:,\s*([^()]*))?\)/g,(e,n,r)=>t.get(n)??r?.trim()??e),t,n+1)}function z(e,t,n){for(let n of t){let t=e.get(n);if(!t)continue;let r=Ue(t,e).trim();if(r&&!r.includes(`var(`))return r}return n}function We(e,t){let n=L.get(e);n||(n=new Map,L.set(e,n));let r=n.get(t);if(r)return r;let i=t===`dark`?{background:`#202020`,text:`#c6c6c6`,accent:`#2d82cc`}:{background:`#ffffff`,text:`#1b2430`,accent:`#468eeb`};try{let r=new CSSStyleSheet;r.replaceSync(G(I(e,t)));let a=new Map;R(r.cssRules,t,a);let o={background:z(a,[`--bg-color`,`--background-primary`],i.background),text:z(a,[`--text-color`,`--text-normal`],i.text),accent:z(a,[`--primary-color`,`--interactive-accent`,`--text-accent`,`--color-accent`],i.accent)};return n.set(t,o),o}catch{return n.set(t,i),i}}function Ge(e){let t=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e.trim());if(t){let e=t[1].length===3?t[1].split(``).map(e=>e+e).join(``):t[1],n=parseInt(e.slice(0,2),16),r=parseInt(e.slice(2,4),16),i=parseInt(e.slice(4,6),16);return(n*299+r*587+i*114)/1e3<128}let n=/^rgba?\(([^)]+)\)/i.exec(e);if(n){let[e,t,r]=n[1].split(`,`).map(Number);return(e*299+t*587+r*114)/1e3<128}return!1}function Ke(e){if(e.modes?.length)return e.modes;if(e.darkCss||e.lightCss)return[`light`,`dark`];let t=e.css.toLowerCase();return/data-appearance\s*=\s*["']?dark|\.theme-dark|prefers-color-scheme\s*:\s*dark/.test(t)||/data-appearance\s*=\s*["']?light|\.theme-light|prefers-color-scheme\s*:\s*light/.test(t)?[`light`,`dark`]:[Ge(/--bg-color\s*:\s*([^;]+)/.exec(t)?.[1]?.trim()??`#fff`)?`dark`:`light`]}function qe(e,t){return Ke(e).includes(t)}var Je=`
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
`,Ye=/^(?::root|html|body|\.theme-dark|\.theme-light)(?:[.:#[]|$)/i;function B(e,t,n){for(let r of Array.from(e))if(r instanceof CSSStyleRule){if(Ve(r.selectorText,t)&&r.selectorText.split(`,`).some(e=>Ye.test(e.trim())))for(let e=0;e<r.style.length;e++){let t=r.style[e];t.startsWith(`--`)&&n.add(t)}let e=r.cssRules;e?.length&&B(e,t,n)}else if(r instanceof CSSMediaRule){if(/print/.test(r.conditionText)||/prefers-color-scheme\s*:\s*dark/i.test(r.conditionText)&&t!==`dark`||/prefers-color-scheme\s*:\s*light/i.test(r.conditionText)&&t!==`light`)continue;B(r.cssRules,t,n)}else typeof CSSSupportsRule<`u`&&r instanceof CSSSupportsRule&&B(r.cssRules,t,n)}var Xe=new WeakMap;function Ze(e,t){let n=new Set;try{let r=new CSSStyleSheet;r.replaceSync(G(e)),B(r.cssRules,t,n)}catch{}return n}function Qe(e,t){let n=Xe.get(e);n||(n=new Map,Xe.set(e,n));let r=n.get(t);if(r)return r;let i=Ze(I(e,t),t);return n.set(t,i),i}function $e(e){let t=[],n=(n,r)=>{e.has(n)||t.push(`  ${n}: ${r};`)};return n(`--bg-color`,`var(--background-primary, #ffffff)`),n(`--text-color`,`var(--text-normal, #333333)`),n(`--side-bar-bg-color`,`var(--background-secondary, #fafafa)`),n(`--ui-bg`,`var(--bg-color, var(--background-primary, #ffffff))`),n(`--ui-strong`,`var(--text-color, var(--text-normal, #333333))`),n(`--ui-text`,`var(--control-text-color, var(--text-color, var(--text-muted, #666666)))`),n(`--ui-panel`,`var(--side-bar-bg-color, var(--background-secondary, #fafafa))`),n(`--ui-hover`,`var(--item-hover-bg-color, var(--background-modifier-hover, rgba(128, 128, 128, 0.12)))`),n(`--ui-active`,`var(--active-file-bg-color, var(--background-modifier-active-hover, var(--background-secondary-alt, rgba(128, 128, 128, 0.16))))`),n(`--ui-border`,`var(--ui-border-color, var(--background-modifier-border, rgba(128, 128, 128, 0.22)))`),n(`--primary-color`,`var(--interactive-accent, var(--text-accent, #4183c4))`),n(`--text-font`,`var(--font-text, var(--font-text-theme, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif))`),n(`--write-font`,`var(--font-text, var(--font-text-theme, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif))`),n(`--ui-font`,`var(--font-interface, var(--font-default, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif))`),n(`--monospace`,`var(--font-monospace, var(--font-monospace-theme, ui-monospace, Consolas, monospace))`),n(`--write-line-height`,`var(--line-height-normal, var(--line-height-main, 1.6))`),t.length?`body {\n${t.join(`
`)}\n}\n`:``}function et(e,t,n){if(!e.external)return``;let r=new Set(Qe(e,t));if(n)for(let e of Ze(n,t))r.add(e);return $e(r)}var tt={h1:`.md-h1`,h2:`.md-h2`,h3:`.md-h3`,h4:`.md-h4`,h5:`.md-h5`,h6:`.md-h6`,p:`.md-p`,blockquote:`.md-quote`,pre:`.md-fences`,code:`.md-code`,a:`.md-link`,strong:`.md-strong`,b:`.md-strong`,em:`.md-em`,i:`.md-em`,del:`.md-del`,s:`.md-del`,mark:`.md-mark`,hr:`.md-hr-widget`,li:`.md-li`,kbd:`.md-kbd`,u:`.md-u`,sup:`.md-sup`,sub:`.md-sub`,table:`.md-table`},nt=RegExp(`(^|[\\s>+~(,])(${Object.keys(tt).join(`|`)})(?![\\w-])`,`g`),V=new Set([`.md-h1`,`.md-h2`,`.md-h3`,`.md-h4`,`.md-h5`,`.md-h6`,`.md-p`,`.md-quote`,`.md-fences`,`.md-li`,`.md-alert`]),rt=/^\.md-alert-(?:note|abstract|info|todo|tip|success|question|warning|failure|danger|bug|example|quote|important|caution)$/,H=(e,t)=>t&&(V.has(e)||rt.test(e))?`.cm-line${e}`:e,it=/(^|[\s>+~(,])(?:\.markdown-preview-view|\.markdown-preview-sizer|\.markdown-preview-section|\.markdown-preview-container|\.markdown-preview-pusher|\.markdown-rendered|\.markdown-reading-view|\.markdown-source-view|\.cm-s-obsidian|\.cm-scroller|\.cm-content|\.view-content|\.workspace-leaf-content|\.workspace-leaf|\.is-live-preview|\.is-readable-line-width|\.mod-cm6)(?![\w-])/g,at=[[/\.HyperMD-quote(?![\w-])/g,`.md-quote`],[/\.cm-quote(?![\w-])/g,`.md-quote`],[/\.HyperMD-codeblock(?![\w-])/g,`.md-fences`],[/\.cm-inline-code(?![\w-])/g,`.md-code`],[/\.HyperMD-list-line(?![\w-])/g,`.md-li`],[/\.cm-hmd-list-indent(?![\w-])/g,`.md-li`],[/\.cm-formatting-list(?![\w-])/g,`.md-li`],[/\.cm-link(?![\w-])/g,`.md-link`],[/\.cm-url(?![\w-])/g,`.md-link-url`],[/\.cm-hmd-internal-link(?![\w-])/g,`.md-link`],[/\.internal-link(?![\w-])/g,`.md-link`],[/\.external-link(?![\w-])/g,`.md-link`],[/\.cm-strong(?![\w-])/g,`.md-strong`],[/\.cm-em(?![\w-])/g,`.md-em`],[/\.cm-strikethrough(?![\w-])/g,`.md-del`],[/\.cm-highlight(?![\w-])/g,`.md-mark`],[/\.cm-tag(?![\w-])/g,`.md-tag`],[/\.tag(?![\w-])/g,`.md-tag`],[/\.cm-kbd(?![\w-])/g,`.md-kbd`],[/\.callout-title-inner(?![\w-])/g,`.md-alert-text`],[/\.callout-title(?![\w-])/g,`.md-alert-text`],[/\.callout(?![\w-])/g,`.md-alert`]];function ot(e,t){let n=new Set,r=e.replace(/\.CodeMirror-lines|\.CodeMirror-code|\.CodeMirror\b/g,()=>(n.add(`.md-fences`),`.md-fences`));r=r.replace(/#typora-sidebar\b/g,`#sidebar`).replace(/(^|[\s>+~,])content(?![\w-])/g,`$1.editor-pane`),r=r.replace(/\.callout\[data-callout\s*=\s*["']?([\w-]+)["']?\]/g,(e,r)=>{let i=`.md-alert-${r.toLowerCase()}`;return n.add(i),H(i,t)}),r=r.replace(it,`$1`),r=r.replace(/\.(?:HyperMD-header|cm-header)-([1-6])(?![\w-])/g,(e,r)=>{let i=`.md-h${r}`;return n.add(i),H(i,t)});for(let[e,i]of at)r=r.replace(e,()=>(n.add(i),H(i,t)));if(r=r.replace(nt,(e,r,i)=>{let a=tt[i];return n.add(a),r+H(a,t)}),!n.size)return null;r=r.replace(/\.md-fences\s+\.md-code/g,`.md-fences`);let i=/(^|[\s>+~,])(?:html|body|:root|\.theme-dark|\.theme-light)(?![\w-])/.test(r),a=r.split(`,`).map(e=>{let t=e.trim();if(!t)return``;if(i||t.includes(`#write`)||t.includes(`.md-live`))return t;if(!/\.md-alert(?![\w-])|\.md-alert-/.test(t))return`.md-live ${t}`;let n=`.md-live #write ${t}`,r=t.split(/[\s>+~]+/).pop()??``;return t.includes(`.cm-line`)&&r.includes(`.md-alert`)?`${n}, ${n}.md-quote-first`:n}).filter(Boolean).join(`, `);return a?{selector:a,targets:n}:null}var st=new Set([`display`,`position`,`float`,`width`,`max-width`,`min-width`,`height`,`max-height`,`page-break-before`,`page-break-after`,`page-break-inside`,`break-before`,`break-after`,`break-inside`,`overflow`,`overflow-x`,`overflow-y`,`white-space`]),ct=new Set(`margin.padding.border.border-top.border-right.border-bottom.border-left.border-color.border-style.border-width.border-radius.background.font.list-style.outline.text-decoration.transition.animation.flex.flex-flow.grid.grid-area.grid-column.grid-row.grid-template.gap.columns.column-rule.inset.place-items.place-content.place-self.scroll-margin.scroll-padding`.split(`.`));function lt(e){let t=e.cssText,n=[],r=0,i=``,a=0;for(let e=0;e<t.length;e++){let o=t[e];i?o===i&&t[e-1]!==`\\`&&(i=``):o===`"`||o===`'`?i=o:o===`(`?r++:o===`)`?r=Math.max(0,r-1):o===`;`&&r===0&&(n.push(t.slice(a,e)),a=e+1)}n.push(t.slice(a));let o=[];return n.forEach((e,t)=>{let n=e.indexOf(`:`);if(n<0)return;let r=e.slice(0,n).trim().toLowerCase(),i=e.slice(n+1).trim();if(!r||!i)return;let a=/!\s*important\s*$/i.test(i);a&&(i=i.replace(/!\s*important\s*$/i,``).trim()),o.push({property:r,value:i,priority:a?` !important`:``,index:t})}),o}function ut(e,t){if(!ct.has(e))return!1;let n=[...t].some(e=>V.has(e)||e.startsWith(`.md-alert-`)),r=t.has(`.md-fences`),i=t.has(`.md-quote`);return!(n&&e===`margin`||r&&(e.startsWith(`border`)||e===`padding`||e===`box-shadow`)||i&&(e.startsWith(`border`)||e===`padding`)||t.has(`.md-li`)&&(e===`padding`||e.startsWith(`list-style`)))}var dt={margin:/^margin-/,padding:/^padding-/,border:/^border-(?:top|right|bottom|left|color|style|width|image)(?:-|$)/,"border-top":/^border-top-/,"border-right":/^border-right-/,"border-bottom":/^border-bottom-/,"border-left":/^border-left-/,"border-color":/^border-(?:top|right|bottom|left)-color$/,"border-style":/^border-(?:top|right|bottom|left)-style$/,"border-width":/^border-(?:top|right|bottom|left)-width$/,"border-radius":/^border-(?:top-left|top-right|bottom-right|bottom-left)-radius$/,background:/^background-/,font:/^(?:font-|line-height$)/,"list-style":/^list-style-/,outline:/^outline-/,"text-decoration":/^text-decoration-/,transition:/^transition-/,animation:/^animation-/,flex:/^flex-(?:grow|shrink|basis)$/,"flex-flow":/^(?:flex-direction|flex-wrap)$/,grid:/^grid-/,"grid-area":/^(?:grid-row|grid-column)-/,"grid-column":/^grid-column-/,"grid-row":/^grid-row-/,"grid-template":/^grid-template-/,gap:/^(?:row-gap|column-gap)$/,columns:/^column-(?:width|count)$/,"column-rule":/^column-rule-/,inset:/^(?:top|right|bottom|left)$/,"place-items":/^(?:align-items|justify-items)$/,"place-content":/^(?:align-content|justify-content)$/,"place-self":/^(?:align-self|justify-self)$/,"scroll-margin":/^scroll-margin-/,"scroll-padding":/^scroll-padding-/};function ft(e,t){let n=dt[e.property];return t.some(t=>t.index>e.index&&(t.property===e.property||n?.test(t.property)))}function pt(e,t){for(let n of e.matchAll(/var\(\s*(--[\w-]+)/g))if(!t.has(n[1]))return!1;return!0}function mt(e,t,n,r){if(!e)return``;let i=e.getPropertyValue(t);return!i.includes(`var(`)||!pt(i,r)||n&&!e.getPropertyPriority(t)?``:i}function ht(e,t,n={top:!1,bottom:!1},r,i=new Set){let a=[...t].some(e=>V.has(e)||e.startsWith(`.md-alert-`)),o=t.has(`.md-fences`),s=t.has(`.md-quote`),c=[];for(let l=0;l<e.length;l++){let u=e[l],d=mt(r,u,e.getPropertyPriority(u)!==``,i)||e.getPropertyValue(u);if(!d)continue;let f=e.getPropertyPriority(u)?` !important`:``;if(!(a&&st.has(u))){if(u.startsWith(`margin`)){if(!a){c.push(`${u}:${d}${f}`);continue}let e=t.has(`.md-p`);u===`margin-top`&&!o&&!(e&&n.top)&&c.push(`padding-top:${d}${f}`),u===`margin-bottom`&&!o&&!(e&&n.bottom)&&c.push(`padding-bottom:${d}${f}`)}else o&&(u.startsWith(`border`)||u.startsWith(`padding`)||u===`box-shadow`)||s&&(u.startsWith(`border-top`)||u.startsWith(`border-bottom`)||u===`padding-top`||u===`padding-bottom`)||(!t.has(`.md-li`)||!u.startsWith(`padding-left`)&&u!==`text-indent`&&u!==`list-style`&&u!==`list-style-type`)&&c.push(`${u}:${d}${f}`)}}if(r){let e=lt(r);for(let n of e)n.value.includes(`var(`)&&pt(n.value,i)&&(n.property.startsWith(`--`)||ut(n.property,t)&&(ft(n,e)||c.push(`${n.property}:${n.value}${n.priority}`)))}return c.join(`;`)}function U(e){let t={top:!1,bottom:!1};for(let n of Array.from(e)){if(n instanceof CSSStyleRule){if(!/\.cm-line\.md-p(?![\w-])/.test(n.selectorText))continue;n.style.getPropertyValue(`padding-top`)&&(t.top=!0),n.style.getPropertyValue(`padding-bottom`)&&(t.bottom=!0)}else if(n instanceof CSSMediaRule){if(/print/.test(n.conditionText)&&!/screen/.test(n.conditionText))continue;gt(t,U(n.cssRules))}else typeof CSSSupportsRule<`u`&&n instanceof CSSSupportsRule&&gt(t,U(n.cssRules));if(t.top&&t.bottom)break}return t}function gt(e,t){e.top=e.top||t.top,e.bottom=e.bottom||t.bottom}function W(e,t,n,r,i){let a=``;return Array.from(e).forEach((e,o)=>{let s=r?.[o];if(e instanceof CSSStyleRule){let r=ot(e.selectorText,t);if(!r)return;let o=s instanceof CSSStyleRule?s.style:void 0,c=ht(e.style,r.targets,n,o,i);c&&(a+=`${r.selector}{${c}}\n`);let l=e.style.getPropertyValue(`color`)||o?.getPropertyValue(`color`)||``;if(l){let t=e.style.getPropertyPriority(`color`)?` !important`:``;[...r.targets].some(e=>/^\.md-h[1-6]$/.test(e))&&(a+=`.md-source #write .cm-header:not(.cm-meta){color:${l}${t}}\n`),r.targets.has(`.md-code`)&&!r.targets.has(`.md-fences`)&&(a+=`.md-source #write .md-source-code{color:${l}${t}}\n`)}}else if(e instanceof CSSMediaRule){if(/print/.test(e.conditionText)&&!/screen/.test(e.conditionText))return;let r=W(e.cssRules,t,n,s instanceof CSSMediaRule?s.cssRules:void 0,i);r&&(a+=`@media ${e.conditionText}{${r}}\n`)}else if(typeof CSSSupportsRule<`u`&&e instanceof CSSSupportsRule){let r=W(e.cssRules,t,n,s instanceof CSSSupportsRule?s.cssRules:void 0,i);r&&(a+=`@supports ${e.conditionText}{${r}}\n`)}}),a}function G(e){return e.replace(/@include-when-export[^;]*;/g,``).replace(/@import\s+url\(\s*["']?(?!https:)[^)]*\)\s*;/g,``)}function _t(e,t=!1,n=`light`){try{let r=G(e).replace(/@import[^;]+;/g,``),i=new Set,a=vt(r,n,i),o=new CSSStyleSheet;o.replaceSync(yt(r,a));let s=new CSSStyleSheet;s.replaceSync(r);let c=U(o.cssRules);return W(o.cssRules,t,c,s.cssRules,i)}catch{return``}}function vt(e,t,n){let r=new Map;try{let i=new CSSStyleSheet;i.replaceSync(e),R(i.cssRules,t,r,n)}catch{}return r}function yt(e,t){let n=(e,r=0)=>r>5||!e.includes(`var(`)?e:n(e.replace(/var\(\s*(--[\w-]+)\s*(?:,\s*([^()]*))?\)/g,(e,n,r)=>t.get(n)??r?.trim()??e),r+1);return n(e)}var K=`morz.theme.active.v1`,bt=`morz.theme.boot.v1`,q=new WeakMap;function xt(e){let{preview:t,changelog:n,...r}=e;return{...r,builtin:!1}}function St(e,t){let{preview:n,changelog:r,...i}=e;return{...i,css:I(e,t),darkCss:void 0,lightCss:void 0,modes:[t],builtin:!1}}function Ct(e){if(!e||F.some(t=>t.id===e))return null;try{let t=localStorage.getItem(K);if(!t)return null;let n=JSON.parse(t);if(!n||n.version!==1)return null;let r=n.theme;if(!r||typeof r.id!=`string`||r.id!==e||typeof r.name!=`string`||typeof r.css!=`string`||r.darkCss!==void 0&&typeof r.darkCss!=`string`||r.lightCss!==void 0&&typeof r.lightCss!=`string`||r.modes!==void 0&&(!Array.isArray(r.modes)||r.modes.some(e=>e!==`light`&&e!==`dark`)))return null;let i={...r,builtin:!1};return q.set(i,n.minimal?n.mode===`dark`?`dark`:`light`:`full`),i}catch{return null}}function wt(e,t){try{if(!e||e.builtin||!e.id){localStorage.removeItem(K);return}let n=q.get(e);if(n===`full`||n===t)return;try{let t={version:1,theme:xt(e)};localStorage.setItem(K,JSON.stringify(t)),q.set(e,`full`);return}catch{}let r={version:1,theme:St(e,t),minimal:!0,mode:t};localStorage.setItem(K,JSON.stringify(r)),q.set(e,t)}catch{try{localStorage.removeItem(K)}catch{}}}function Tt(e,t,n,r){if(e&&t)try{let i={version:1,id:e,background:t,foreground:n,dark:r};localStorage.setItem(bt,JSON.stringify(i))}catch{}}function Et(e,t){return e===t||e.id===t.id&&e.name===t.name&&e.nameEn===t.nameEn&&e.css===t.css&&e.darkCss===t.darkCss&&e.lightCss===t.lightCss&&e.external===t.external&&e.exportExtra===t.exportExtra&&(e.modes??[]).join(`,`)===(t.modes??[]).join(`,`)}async function J(){return await f.get(`themes`)??[]}async function Dt(e){let t=(await J()).filter(t=>t.id!==e.id);t.push({...e,builtin:!1}),await f.set(`themes`,t)}async function Ot(e){await f.set(`themes`,(await J()).filter(t=>t.id!==e))}async function kt(e){let t=e.find(e=>e.name.toLowerCase().endsWith(`.css`));if(!t)throw Error(`Choose a theme .css file (and optionally its asset files).`);let n=await t.text(),r=new Map;for(let n of e)n!==t&&r.set(n.name.toLowerCase(),n);let i=[...n.matchAll(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g)];for(let e of i){let t=e[2];if(/^(data:|https?:|#)/.test(t))continue;let i=t.split(/[/\\]/).pop().split(/[?#]/)[0].toLowerCase(),a=r.get(i);if(!a)continue;let o=await new Promise(e=>{let t=new FileReader;t.onload=()=>e(String(t.result)),t.readAsDataURL(a)});n=n.split(e[0]).join(`url("${o}")`)}let a=t.name.replace(/\.css$/i,``),o=a.replace(/[-_]+/g,` `).replace(/\b\w/g,e=>e.toUpperCase());return{id:`custom-`+a.toLowerCase().replace(/[^a-z0-9]+/g,`-`),name:o,css:G(n),builtin:!1}}async function At(e){let t=await kt(e);return await Dt(t),t}var jt=null,Mt=null,Nt=``;function Pt(e){let t=document.createElement(`div`);t.style.color=e,document.body.append(t);let n=getComputedStyle(t).color.match(/[\d.]+/g)?.map(Number)??[255,255,255];t.remove();let[r,i,a]=n.map(e=>{let t=e/255;return t<=.03928?t/12.92:((t+.055)/1.055)**2.4});return .2126*r+.7152*i+.0722*a}function Ft(e){let t=document.createElement(`div`);t.style.color=e,document.body.append(t);let n=getComputedStyle(t).color;t.remove();let r=n.match(/[\d.]+/g)?.map(Number)??[];if(r.length<3||r.length>3&&r[3]===0)return null;let i=n.startsWith(`color(`)?255:1;return`#${r.slice(0,3).map(e=>Math.round(e*i).toString(16).padStart(2,`0`)).join(``)}`}function It(e){let t=e.match(/[\d.]+/g)?.map(Number)??[];if(t.length<3)return null;let n=e.trim().startsWith(`color(`)?255:1;return{r:t[0]*n,g:t[1]*n,b:t[2]*n,a:t.length>3?Math.max(0,Math.min(1,t[3])):1}}function Lt(e){let t=document.createElement(`div`);t.style.cssText=`position:fixed;left:-9999px;top:0;width:0;height:0;visibility:hidden;pointer-events:none;`,t.style.backgroundColor=e,document.body.append(t);let n=getComputedStyle(t).backgroundColor;return t.remove(),It(n)}function Rt(e,t){let n=e.a;return{r:Math.round(e.r*n+t.r*(1-n)),g:Math.round(e.g*n+t.g*(1-n)),b:Math.round(e.b*n+t.b*(1-n)),a:1}}function zt(){if(typeof document>`u`||!document.body)return;let e=document.documentElement;if(e.style.removeProperty(`--ui-popover-bg`),getComputedStyle(document.body).getPropertyValue(`--ui-popover-bg`).trim())return;let t=Lt(`var(--ui-bg)`);if(!t)return;let n=Lt(`var(--ui-panel)`),r=e.dataset.appearance===`dark`?{r:30,g:31,b:34,a:1}:{r:255,g:255,b:255,a:1},i;i=t.a>=.999?t:t.a>0?Rt(t,n&&n.a>=.999?n:r):n&&n.a>0?n.a>=.999?n:Rt(n,r):r,e.style.setProperty(`--ui-popover-bg`,`rgb(${i.r}, ${i.g}, ${i.b})`)}var Bt=new WeakMap;function Vt(e,t,n){let r=Bt.get(e);r||(r=new Map,Bt.set(e,r));let i=r.get(t);if(i!==void 0)return i;let a=_t(n,e.external===!0,t);return r.set(t,a),a}function Ht(e,t=``,n=`light`){jt??=document.head.appendChild(Object.assign(document.createElement(`style`),{id:`morz-theme`})),Mt??=document.head.appendChild(Object.assign(document.createElement(`style`),{id:`morz-user-css`}));let i=I(e,n),a=et(e,n,t);jt.textContent=`${N}\n${Je}\n${a}\n/* theme: ${e.name} (${n}) */\n${G(i)}\n/* live editor adaptation */\n${Vt(e,n,i)}`,Mt.textContent=t?`${t}\n${_t(t,!1,n)}`:``,document.documentElement.dataset.theme=e.id,document.documentElement.dataset.appearance=n;for(let e of[document.documentElement,document.body])e.classList.toggle(`theme-dark`,n===`dark`),e.classList.toggle(`theme-light`,n===`light`);let o=getComputedStyle(document.body).getPropertyValue(`--bg-color`).trim()||`#fff`;document.documentElement.style.backgroundColor=o;let s=(()=>{let e=document.createElement(`div`);e.style.color=o,document.body.append(e);let t=It(getComputedStyle(e).color);return e.remove(),!t||t.a<=0})()?n===`dark`:Pt(o)<.3;s!==(n===`dark`)&&(document.documentElement.dataset.appearance=s?`dark`:`light`),document.documentElement.style.colorScheme=s?`dark`:`light`,document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,o);try{let e=getComputedStyle(document.body).backgroundColor,t=/rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(e),n=t?`#${[t[1],t[2],t[3]].map(e=>Number(e).toString(16).padStart(2,`0`)).join(``)}`:o.startsWith(`#`)?o:``,r=window.MorzInsets;n&&r?.setBackground?.(n,s)}catch{}let l=Ft(o);return c&&l&&l!==Nt&&(Nt=l,r(async()=>{let{invoke:e}=await import(`./core-x6oYNWRS.js`).then(e=>e.i);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url).then(({invoke:e})=>e(`set_window_background`,{color:l})).catch(()=>{})),u(s?`dark`:`light`),zt(),Le(),s}function Ut(){return`#write .md-alert{--md-alert-color:#8a8f98;color:var(--text-color);background:color-mix(in srgb, var(--md-alert-color) var(--md-alert-tint,7%), transparent);border:0;border-radius:var(--md-alert-radius,8px);padding:2px 15px 2px 12px;margin:1.1em 0}
#write .md-alert>.md-alert-text-container{margin:0 -15px .5em -12px;padding:6px 15px 4px 12px;border-radius:var(--md-alert-radius,8px) var(--md-alert-radius,8px) 0 0;background:color-mix(in srgb, var(--md-alert-color) calc(var(--md-alert-tint,7%) + 6%), transparent)}
#write .md-alert-text{font-weight:600;color:var(--md-alert-color)}
#write .md-alert .md-alert-icon{width:1.05em;height:1.05em;vertical-align:-.16em;margin-right:.4em;color:var(--md-alert-color)}
${Object.values(t).map(e=>`#write .md-alert-${e.kind}{--md-alert-color:${e.color};}`).join(`
`)}`}function Wt(e){return e===`dark`?`#write{--pele-bg:var(--bg-color,#1e1e1e);--pele-fg:var(--text-color,#dadada);--pele-line:var(--text-color,#dadada);--pele-muted:#9a9a9a;--pele-muted:color-mix(in srgb, var(--text-color,#dadada) 58%, var(--bg-color,#1e1e1e));--pele-surface:#2f2f2f;--pele-surface:color-mix(in srgb, var(--text-color,#dadada) 14%, var(--bg-color,#1e1e1e));--pele-surface-alt:#3a3a3a;--pele-surface-alt:color-mix(in srgb, var(--text-color,#dadada) 20%, var(--bg-color,#1e1e1e));--pele-border:#707070;--pele-border:color-mix(in srgb, var(--text-color,#dadada) 42%, var(--bg-color,#1e1e1e));--pele-accent:var(--primary-color,#5b7bd5);--pele-error:#e45756;--pele-critical:#e45756;--pele-font:var(--text-font,var(--write-font,sans-serif));--pele-font-mono:var(--monospace,monospace);--pele-radius:4px;--pele-series-1:#9d8cff;--pele-series-2:#6aa5ff;--pele-series-3:#45d0c0;--pele-series-4:#7fc87f;--pele-series-5:#e8bc55;--pele-series-6:#ef8a79;--pele-series-7:#d98fd1;--pele-series-8:#a3aab6}`:`#write{--pele-bg:var(--bg-color,#fff);--pele-fg:var(--text-color,#1f1f1f);--pele-line:var(--text-color,#1f1f1f);--pele-muted:#6e6e6e;--pele-muted:color-mix(in srgb, var(--text-color,#1f1f1f) 62%, var(--bg-color,#fff));--pele-surface:#f3f3f3;--pele-surface:color-mix(in srgb, var(--text-color,#1f1f1f) 5%, var(--bg-color,#fff));--pele-surface-alt:#e6e6e6;--pele-surface-alt:color-mix(in srgb, var(--text-color,#1f1f1f) 11%, var(--bg-color,#fff));--pele-border:#8a8a8a;--pele-border:color-mix(in srgb, var(--text-color,#1f1f1f) 46%, var(--bg-color,#fff));--pele-accent:var(--primary-color,#5b7bd5);--pele-error:#e45756;--pele-critical:#e45756;--pele-font:var(--text-font,var(--write-font,sans-serif));--pele-font-mono:var(--monospace,monospace);--pele-radius:4px;--pele-series-1:#7b6cd9;--pele-series-2:#4d8ff0;--pele-series-3:#33b6a8;--pele-series-4:#67b168;--pele-series-5:#d9a53a;--pele-series-6:#e0705e;--pele-series-7:#c66fbe;--pele-series-8:#8a919f}`}function Gt(e,t=``,n=`light`){let r=et(e,n,t);return`${N}\n${Ut()}\n${Wt(n)}\n${Je}\n${r}\n#write{background-color:transparent;background-image:linear-gradient(transparent,transparent),none;background-size:cover;background-position:center;}\n${G(I(e,n))}\n${e.exportExtra??``}\n${t}`}var Kt=e({THEME_COLOR_VARS:()=>qt,defaultPreferences:()=>Y,loadPreferences:()=>on,normalizeParagraphSpacing:()=>rn,normalizePdfMargins:()=>an,normalizeZoom:()=>Q,savePreferences:()=>$}),qt=[`--bg-color`,`--text-color`,`--control-text-color`,`--primary-color`,`--side-bar-bg-color`,`--select-text-bg-color`],Y={theme:`paper`,themeFolder:``,appearance:`auto`,fontSize:16,bodyFont:``,codeFont:``,uiFont:``,lineWidth:`normal`,lineHeight:0,paragraphSpacing:0,zoom:1,firstLineIndent:!1,linkPreviewMode:`ctrl`,autoSave:!0,historyLimit:50,historyDays:7,restoreSession:!0,startupView:`session`,startupDashboardPath:``,blankView:`default`,blankDashboardPath:``,spellcheck:l()===`en`,autoPairBrackets:!0,autoPairMarkdown:!0,autoPairChinese:!1,typographyLive:!1,cornerQuotes:!1,smartPunctuation:!1,chineseMarkdownShortcuts:!1,codeBlockLineNumbers:!1,showLineNumbers:!1,codeBlockWrap:!0,headingEnterList:!1,pasteTidy:!0,blockHandle:!1,blockHandleDrag:!1,marqueeSelection:!1,headingMarkers:!0,inlineTitle:!0,inlineTitleMeta:!1,attachmentInsert:`ask`,htmlOpenWith:`preview`,blockMenuRecent:[],highlightColor:``,slashTrigger:`/`,slashCommands:[],pinnedTabs:{},tabSize:2,focusMode:!1,viewMode:`live`,readingMode:!1,readingHideImages:!1,mobileReaderPageTurn:!0,typewriterMode:!1,highlightActiveLine:!1,justifyText:!0,mobileReadingMode:!1,vimMode:!1,typewriterLine:50,insertDateFormat:`YYYY-MM-DD`,insertTimeFormat:`HH:mm`,showStatusBar:!0,statusbarPath:!1,statusbarUnresolved:!0,privacyStartupReport:!1,privacyUsageStats:!0,statusbarLayout:`full`,propertiesCollapsed:!0,propertiesHidden:!1,showFormatBar:`auto`,toolbar:k(),toolbarMobile:k(!0),toolbarOutline:O(),toolbarOutlineMobile:O(!0),sidebarVisible:!0,sidebarTab:`files`,sidebarPanelPlacement:{files:`left`,search:`left`,tags:`left`,outline:`right`,recent:`left`,links:`right`},sidebarOutlineVisible:!1,sidebarRecentVisible:!0,showFileCounts:!1,folderContextMenu:!0,treeHiddenTypes:[],treeHiddenFolderNames:[],treeHiddenFolderPaths:{},fileSort:`name`,fileSortDirection:`asc`,folderOrder:`auto`,sidebarSplit:!1,sidebarSplitLayout:`columns`,fileListSubfolders:!1,nameFields:`title`,treeNameMode:`filename`,syncTitleOnRename:!0,externalChange:`ask`,linkFormat:`markdown`,imageInsert:`assets`,imageFolder:`./assets`,imageOptimize:`auto`,imageQuality:82,imageMaxEdge:2560,imageOptimizeExclude:`tiff, gif`,imageRename:`keep`,imageRenameTemplate:`{date}-{name}`,clipboardImageRename:`pasted`,clipboardImageRenameTemplate:n,imageCustomWidth:0,imageFrontMatterKey:``,readingSpeed:230,pdfPageSize:`A4`,pdfMargin:18,pdfMargins:{top:18,right:18,bottom:18,left:18},pdfTheme:``,pdfAuthor:``,pdfHeader:``,pdfFooter:``,pdfPageBreakH1:!1,pdfYamlOverride:!1,pdfExtraHtml:``,pdfOpenAfterExport:!1,exportIncludeTheme:!0,exportHeadingNumbers:!1,imageExportWidth:920,imageExportWatermark:!0,docxLinkMode:`relative`,exportTemplate:`default`,exportTemplatePdf:``,exportTemplateDocx:``,templateAgency:``,templateDocNumber:``,tableOverflow:`wrap`,customCss:``,themeSettings:{},themeColors:{},outlinePanel:!1,rightPanel:!1,rightPanelTab:`calendar`,rightPanelWidth:260,rightPanelLayout:null,plugins:!1,pluginStatusItems:{},perfWatchdog:!0,pluginIndexes:[],pluginFolder:``,pluginViewMode:`auto`,downloadSource:`auto`,customMirror:``,autoCheckUpdates:!0,autoDownloadUpdates:!0,lastUpdateCheck:0,keymap:{},dailyFolder:`Daily`,dailyFormat:`YYYY-MM-DD`,dailyMode:`outline`,shareTarget:`daily`,dailyTemplate:``,inboxWorkspaceId:``,inboxWorkspaceRef:``,inboxWorkspaceName:``,inboxWorkspaceKind:``,inboxNoteMode:`daily`,inboxNotePath:`收集箱.md`,calendarWeekStart:`monday`,calendarShowWeekNumbers:!1,calendarShowLunar:!0,outlineCollapsed:`auto`,outlinePosition:`left`,outlineTickLength:`uniform`,outlineHover:`tip`,outlineWrapTitles:!0,treeWrapNames:!0,mcpManifest:!1,uriWrite:!1,captureShortcut:``,summonShortcut:``,captureTaskMode:!1,runInBackground:!1,diagramEngine:`pele`},X=`morz.preferences`,Jt=`morz.layout.rightPanelCollapsed`,Yt=`morz.layout.lineHeightFollowTheme`,Z=`morz.web-theme-default`,Xt=`morz.inlineTitle.default-on`,Zt=`morz.mobile-following-off`,Qt=`morz.toolbar.outline-heading`,$t=`morz.toolbar.outline-tools`,en=`morz.toolbar.mindmap-titlebar`,tn=`morz.properties.default-collapsed`,nn=`morz.active-line.mobile-default-off`;function Q(e){let t=Number(e);return Number.isFinite(t)?Math.min(2,Math.max(.6,Math.round(t*10)/10)):1}function rn(e){let t=Number(e);return!Number.isFinite(t)||t<=0?0:Math.min(4,Math.round(t*10)/10)}function an(e,t){let n=e&&typeof e==`object`?e:{},r=Number.isFinite(Number(t))?Number(t):18,i=e=>{let t=Number(n[e]);return Math.min(50,Math.max(0,Math.round(Number.isFinite(t)?t:r)))};return{top:i(`top`),right:i(`right`),bottom:i(`bottom`),left:i(`left`)}}function on(){try{let e=JSON.parse(localStorage.getItem(X)||`{}`),t={...Y,keymap:{...Y.keymap}};for(let n of Object.keys(Y))e[n]!==void 0&&typeof e[n]==typeof Y[n]&&(t[n]=e[n]);if(!localStorage.getItem(Xt)){t.inlineTitle=!0;try{localStorage.setItem(Xt,`1`)}catch{}}if(localStorage.getItem(Jt)||(t.rightPanel=!1,localStorage.setItem(Jt,`1`)),localStorage.getItem(Yt)||(t.lineHeight===1.6&&(t.lineHeight=0),localStorage.setItem(Yt,`1`)),e.fileSortDirection!==`asc`&&e.fileSortDirection!==`desc`&&(t.fileSortDirection=t.fileSort===`name`?`asc`:`desc`),t.folderOrder!==`manual`&&(t.folderOrder=`auto`),t.htmlOpenWith!==`system`&&(t.htmlOpenWith=`preview`),typeof t.nameFields!=`string`&&(t.nameFields=`title`),t.treeNameMode!==`filename`&&t.treeNameMode!==`title`&&t.treeNameMode!==`both`&&(t.treeNameMode=`filename`),t.syncTitleOnRename=t.syncTitleOnRename!==!1,!localStorage.getItem(tn)){t.propertiesCollapsed=!0;try{localStorage.setItem(tn,`1`)}catch{}}t.viewMode!==`source`&&(t.viewMode=`live`),t.readingMode=t.readingMode===!0,t.mobileReaderPageTurn=t.mobileReaderPageTurn!==!1,t.zoom=Q(t.zoom),t.paragraphSpacing=rn(t.paragraphSpacing),t.pdfMargins=an(t.pdfMargins,t.pdfMargin),localStorage.getItem(Z)||(typeof window<`u`&&`__TAURI_INTERNALS__`in window||(t.theme=`fjord`),localStorage.setItem(Z,`1`)),t.treeHiddenTypes=(Array.isArray(t.treeHiddenTypes)?t.treeHiddenTypes:[]).filter(e=>a.includes(e)),t.treeHiddenFolderNames=ge(t.treeHiddenFolderNames),t.treeHiddenFolderPaths=_e(t.treeHiddenFolderPaths),[`list`,`document`,`dashboard`].includes(t.startupView)||(t.startupView=`session`),t.blankView=t.blankView===`dashboard`?`dashboard`:`default`;let n=e=>{let t=String(e??``).trim(),n=/^\[\[([\s\S]+?)\]\]$/.exec(t);n&&(t=n[1].split(`|`)[0].replace(/\\+$/,``).split(`#`)[0].trim());let r=o(t);return r&&!/\.md$/i.test(r)?`${r}.md`:r};if(t.startupDashboardPath=n(t.startupDashboardPath),t.blankDashboardPath=n(t.blankDashboardPath),t.toolbar=A(t.toolbar),t.toolbarMobile=A(t.toolbarMobile,!0),localStorage.getItem(Zt)||(t.toolbarMobile.following.enabled=!1,localStorage.setItem(Zt,`1`)),localStorage.getItem(`morz.active-line.mobile-default`)===`1`&&!localStorage.getItem(nn)){t.highlightActiveLine=!1;try{localStorage.setItem(nn,`1`)}catch{}}if(t.toolbarOutline=A(t.toolbarOutline,!1,`outline`),t.toolbarOutlineMobile=A(t.toolbarOutlineMobile,!0,`outline`),!localStorage.getItem(Qt)){for(let e of[t.toolbarOutline,t.toolbarOutlineMobile])for(let t of[e.top,e.fixed])t.items.some(e=>e.type===`command`&&/^para\.h[1-6]$/.test(e.id))||t.items.push(x());try{localStorage.setItem(Qt,`1`)}catch{}$(t)}if(!localStorage.getItem($t)){let e=(t,n)=>t.some(t=>t.type===`command`?t.id===n:t.type===`submenu-item`&&e(t.submenu.items,n));for(let n of[t.toolbarOutline,t.toolbarOutlineMobile])for(let t of[n.top,n.fixed])if(e(t.items,`para.quote`)||t.items.splice(Math.min(2,t.items.length),0,{type:`command`,id:`para.quote`}),!e(t.items,`fmt.plain`)){let e=t.items.find(e=>e.type===`submenu-item`&&/文字|Text/.test(e.submenu.name));e?e.submenu.items.push({type:`command`,id:`fmt.plain`}):t.items.push({type:`command`,id:`fmt.plain`})}try{localStorage.setItem($t,`1`)}catch{}$(t)}if(!localStorage.getItem(en)){let e=t=>t.filter(e=>e.type!==`command`||e.id!==`view.mindmap`).map(t=>t.type===`submenu-item`?{...t,submenu:{...t.submenu,items:e(t.submenu.items)}}:t);for(let n of[t.toolbarOutline,t.toolbarOutlineMobile])for(let t of[n.top,n.fixed])t.items=e(t.items);try{localStorage.setItem(en,`1`)}catch{}$(t)}d.some(e=>e.name===t.highlightColor)||(t.highlightColor=``),t.slashTrigger=j(t.slashTrigger),t.slashCommands=ce(t.slashCommands,t.slashTrigger),(!t.rightPanelTab||t.rightPanelTab===`backlinks`)&&(t.rightPanelTab=`calendar`),(!Number.isFinite(t.rightPanelWidth)||t.rightPanelWidth<120)&&(t.rightPanelWidth=Y.rightPanelWidth),t.statusbarLayout!==`full`&&(t.statusbarLayout=`editor`),t.outlineCollapsed!==`rail`&&t.outlineCollapsed!==`icon`&&(t.outlineCollapsed=`auto`),t.outlineHover!==`panel`&&(t.outlineHover=`tip`);let r=e.outlineStyle;try{if(r===`floating`&&!localStorage.getItem(`morz.outline.merged`)){t.outlineCollapsed=`icon`;let e={};try{e=JSON.parse(localStorage.getItem(`morz.outline.rail.state`)||`{}`)}catch{}localStorage.setItem(`morz.outline.rail.state`,JSON.stringify({...e,pinned:!0,closed:!1,hidden:!1})),delete t.outlineStyle,localStorage.setItem(X,JSON.stringify(t))}r&&localStorage.setItem(`morz.outline.merged`,`1`)}catch{}e.inboxMode===`current`&&(t.inboxWorkspaceId=``,t.inboxWorkspaceRef=``,t.inboxWorkspaceName=``,t.inboxWorkspaceKind=``),t.inboxNoteMode=t.inboxNoteMode===`fixed`?`fixed`:`daily`,t.linkPreviewMode=t.linkPreviewMode===`off`?`off`:`ctrl`,t.inboxWorkspaceKind=[`library`,`desktop`,`saf`,`browser`].includes(t.inboxWorkspaceKind)?t.inboxWorkspaceKind:``,t.inboxWorkspaceName=String(t.inboxWorkspaceName||``).trim().slice(0,120);let i=o(String(t.inboxNotePath||``));t.inboxNotePath=(i||`收集箱`)+(/\.md$/i.test(i||`收集箱`)?``:`.md`),t.tableOverflow===`scroll`&&!t.tableOverflowExplicit&&(t.tableOverflow=`wrap`),t.theme=Be(t.theme);let s=t.pinnedTabs,c={};if(s&&typeof s==`object`)for(let[e,t]of Object.entries(s)){if(!e||!Array.isArray(t))continue;let n=new Set;for(let r of t){if(typeof r!=`string`)continue;let t=o(r);t&&!n.has(t)&&(n.add(t),(c[e]??=[]).push(t))}}t.pinnedTabs=c;let l=e.sidebarPanelPlacement,u=e.rightPanelLayout,f=e=>!!u?.regions?.some(t=>(t.tabs??[]).includes(e)),p=e=>e===`left`||e===`right`||e===`hidden`,m={files:`left`,search:`left`,tags:`left`,outline:`right`,recent:`left`,links:`right`};if(l&&typeof l==`object`){for(let[e,t]of Object.entries(l))e&&p(t)&&(m[e]=t);u&&(m.outline===`right`&&!f(`outline`)&&(m.outline=`hidden`),m.recent===`right`&&!f(`recent`)&&(m.recent=`hidden`)),`files`in l||(m.files=`left`),`search`in l||(m.search=`left`),`tags`in l||(m.tags=`left`),`links`in l||(m.links=`right`),`outline`in l||(m.outline=t.sidebarOutlineVisible?`left`:u?f(`outline`)?`right`:`hidden`:`right`),`recent`in l||(m.recent=t.sidebarRecentVisible?`left`:u&&f(`recent`)?`right`:`hidden`)}else m.outline=t.sidebarOutlineVisible?`left`:u?f(`outline`)?`right`:`hidden`:`right`,m.recent=t.sidebarRecentVisible?`left`:u&&f(`recent`)?`right`:`hidden`;return t.sidebarPanelPlacement=m,t.sidebarOutlineVisible=m.outline===`left`,t.sidebarRecentVisible=m.recent===`left`,[`pasted`,`date`,`hash`,`template`].includes(t.clipboardImageRename)||(t.clipboardImageRename=`pasted`),(typeof t.clipboardImageRenameTemplate!=`string`||!t.clipboardImageRenameTemplate.trim())&&(t.clipboardImageRenameTemplate=Y.clipboardImageRenameTemplate),t}catch{return{...Y,keymap:{},slashCommands:[]}}}function $(e){try{localStorage.setItem(X,JSON.stringify(e))}catch{}}export{fe as A,p as B,qe as C,ce as D,ye as E,_ as F,ne as I,h as L,ae as M,re as N,j as O,v as P,m as R,Re as S,ve as T,Dt as _,Kt as a,kt as b,F as c,J as d,Ot as f,Et as g,Ct as h,Q as i,y as j,de as k,wt as l,At as m,Y as n,$ as o,Gt as p,on as r,Ht as s,qt as t,G as u,Tt as v,We as w,Ke as x,zt as y,ee as z};