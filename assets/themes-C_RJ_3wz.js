const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./core-x6oYNWRS.js","./rolldown-runtime-BCiCTKAo.js"])))=>i.map(i=>d[i]);
import{Ci as e,dr as t,ei as n,jt as r,k as i,or as a}from"./stats-B-0wfkFY.js";var o=`/* Morz base content styles (the equivalent of 参考编辑器's base.css). Applies to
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
#write .md-image-gallery {
  display: grid; width: var(--gallery-width, 100%); margin: 0.8em auto;
  grid-template-columns: var(--gallery-tracks, repeat(var(--gallery-columns, 2), minmax(0, 1fr)));
  align-items: var(--gallery-align, start); gap: var(--gallery-gap, 8px);
}
#write .md-image-gallery-cell { display: flex; align-items: center; justify-content: center; overflow: hidden; min-width: 0; min-height: 90px; border-radius: var(--image-radius, 4px); background: color-mix(in srgb, var(--text-color, #333) 5%, transparent); }
#write .md-image-gallery-cell img { display: block; max-width: 100%; max-height: 240px; width: 100%; height: auto; object-fit: var(--gallery-fit, contain); }
/* 橱窗裁切：统一格高 + cover 铺满（导出/PDF 与编辑器同一套变量） */
#write .md-image-gallery.is-cover .md-image-gallery-cell { height: var(--gallery-height, 180px); min-height: 0; }
#write .md-image-gallery.is-cover .md-image-gallery-cell img { height: 100%; max-height: none; object-fit: cover; }
/* 拼图按画廊自身的宽度算行高。主图跨两行，分隔线改变列宽时不改变行高。 */
#write .md-image-gallery.is-composed { container-type: inline-size; }
#write .md-image-gallery.is-composed > .md-image-gallery-cell {
  --gallery-row: var(--gallery-height, 180px);
  height: var(--gallery-row); aspect-ratio: auto; min-height: 0;
}
@supports (width: 1cqw) {
  #write .md-image-gallery.is-composed:not(.is-cover) > .md-image-gallery-cell {
    --gallery-row: calc((100cqw - (var(--gallery-columns) - 1) * var(--gallery-gap)) / var(--gallery-columns) * 2 / 3);
  }
}
#write .md-image-gallery.is-composed > .md-image-gallery-cell img {
  width: 100%; height: 100%; max-height: none; object-fit: var(--gallery-fit);
}
#write .md-image-gallery:is(.is-hero-left, .is-hero-right) > .md-image-gallery-cell:first-child {
  grid-row: 1 / span 2; height: calc(2 * var(--gallery-row) + var(--gallery-gap));
}
#write .md-image-gallery.is-hero-right > .md-image-gallery-cell:first-child { grid-column: 2; }
#write .md-image-gallery.is-hero-top > .md-image-gallery-cell:first-child { grid-column: 1 / -1; height: calc(1.5 * var(--gallery-row)); }
/* 五张图分成 3+2 或 2+3。用六条等宽轨道，间距由网格统一扣除。 */
#write .md-image-gallery:is(.is-rows-3-2, .is-rows-2-3) > .md-image-gallery-cell { grid-column: span 2; }
#write .md-image-gallery.is-rows-3-2 > .md-image-gallery-cell:nth-child(n+4),
#write .md-image-gallery.is-rows-2-3 > .md-image-gallery-cell:nth-child(-n+2) { grid-column: span 3; }
#write .md-image-gallery.is-flush > .md-image-gallery-cell,
#write .md-image-gallery.is-flush > .md-image-gallery-cell img { border-radius: 0; }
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
`,s={paper:{base:{css:`/* Morz "Paper & Ink" — 墨与纸。
   暖白纸面、黑体（无衬线）正文、朱印红做强调。层级靠字号与细线，不靠色块。 */

/* @settings
name: 墨与纸
id: paper
settings:
  -
    id: primary-color
    title: Accent color
    title.zh: 强调色（朱印红）
    type: variable-themed-color
    slot: colors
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
  --ui-font-size: 12.5px;
  --caret-color: #a53f2b;
  --caret-width: 2px;
  --caret-blink: 1.25s;
}

`,darkCss:`:root {
  --caret-color: #d0785f;
}
`},colors:{css:`:root {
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
  --tree-guide-color: color-mix(in srgb, var(--text-color) 11%, transparent);
}

.editor-pane {
  background-image:
    radial-gradient(900px 420px at 50% -8%, rgba(165, 63, 43, 0.035), transparent 65%),
    repeating-linear-gradient(90deg, rgba(60, 45, 25, 0.012) 0 1px, transparent 1px 4px);
}
`,darkCss:`:root {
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
  --tree-guide-color: color-mix(in srgb, var(--text-color) 14%, transparent);
  color-scheme: dark;
}

.editor-pane {
  background-image:
    radial-gradient(900px 420px at 50% -8%, rgba(208, 120, 95, 0.045), transparent 65%),
    repeating-linear-gradient(90deg, rgba(255, 220, 180, 0.008) 0 1px, transparent 1px 4px);
}
`},typography:{css:`:root {
  --text-font: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", "Noto Sans CJK SC", "Source Han Sans SC", Arial, sans-serif;
  --write-font: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", "Noto Sans CJK SC", "Source Han Sans SC", Arial, sans-serif;
  --write-font-size: 16.5px;
  --write-line-height: 1.85;
  --write-max-width: 660px;
  --write-padding-x: 28px;
}
`},headings:{css:`/* @settings
name: 墨与纸
id: paper-headings
settings:
  -
    id: paper-section-mark
    title: Section sign before H2
    title.zh: 二级标题前的 § 标记
    slot: headings
    type: class-toggle
    default: true
*/
#write h1 { font-size: 2em; font-weight: 600; line-height: 1.3; letter-spacing: 0.01em; }
#write h2 { font-size: 1.45em; font-weight: 600; line-height: 1.5; letter-spacing: 0.01em; }
/* 标题只用字号与留白分级，不在前面加符号（曾用 § 标 H2，容易显得层级不一致） */
#write h3 { font-size: 1.2em; font-weight: 600; letter-spacing: 0.01em; }
#write h4 { font-size: 1.08em; font-weight: 600; letter-spacing: 0.02em; }
#write h5 { font-size: 1em; font-weight: 600; letter-spacing: 0.02em; }
#write h6 { font-size: 0.92em; font-weight: 600; letter-spacing: 0.02em; }
#write h1 { font-size: 2.05em; }
body.paper-section-mark #write h2::before { content: "§ "; color: var(--primary-color); font-weight: 400; }
body.paper-section-mark #write li h2::before { content: none; }
`},code:{css:`:root {
  --monospace: "JetBrains Mono", "Cascadia Code", Consolas, monospace;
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
}
#write pre.md-fences { border-radius: var(--code-block-radius, 10px); }
#write code { color: #4a443c; }
`,darkCss:`:root {
  --inline-code-bg: #2b221a;
  --code-block-bg: #14100d;
  --code-block-border: #3a3127;
  --code-block-frame: transparent;
  --code-block-radius: 10px;
  --code-block-header-bg: var(--code-block-bg);
  --code-block-header-border: rgba(255, 235, 210, 0.035);
  --code-block-title-color: #eadfce;
  --code-block-title-weight: 600;
  --cm-keyword: #c792ea; --cm-number: #f78c6c; --cm-def: #82aaff; --cm-type: #ffcb6b;
  --cm-property: #82aaff; --cm-operator: #89ddff; --cm-comment: #7b858f; --cm-string: #c3e88d;
  --cm-string-2: #89ddff; --cm-meta: #ffcb6b; --cm-builtin: #82aaff; --cm-tag: #f07178;
  --cm-attribute: #ffcb6b; --cm-header: #f07178;
}
#write code { color: #f0e6d6; }
`},lists:{css:`:root {
  --task-done-color: #8d8780;
}
`,darkCss:`:root {
  --task-done-color: #a29686;
}
`},quote:{css:`:root {
  --blockquote-border: #1a1a1a;
  --blockquote-color: #55504a;
}

#write blockquote, #write .md-quote { border-left-width: 2px; }

#write blockquote { font-style: normal; padding-left: 16px; }

#write blockquote {
  background: rgba(165, 63, 43, 0.035);
  border-radius: 2px;
}
`,darkCss:`:root {
  --blockquote-border: #d0785f;
  --blockquote-color: #c0b3a2;
}

#write blockquote { background: rgba(208, 120, 95, 0.055); }
`},tables:{css:`:root {
  --table-border-color: #ddd7c9;
  --table-stripe-bg: #f6f2e9;
}

#write table th { background: #f4f0e6; font-weight: 600; }

#write table th { letter-spacing: 0.02em; }
`,darkCss:`:root {
  --table-border-color: #3a3127;
  --table-stripe-bg: #221c16;
}

#write table th { background: #241d17; }
`},misc:{css:`:root {
  --link-color: #2f5a8a;
  --tag-color: #a53f2b;
  --hr-color: #ded8ca;
  --md-char-color: #a49d92;
  --meta-content-color: #8d8780;
  --meta-block-bg: #f4f0e6;
  --mark-bg-color: #f3e3b8;
  --kbd-bg: #f0ebe0;
  --kbd-border: #ded8ca;
}

#write a {
  color: var(--link-color); text-decoration: none;
  border-bottom: 1px solid rgba(47, 90, 138, 0.32);
}

#write a:hover { border-bottom-color: var(--link-color); }

#write hr { height: 0; border-top: 1px solid var(--hr-color); background: none; }
`,darkCss:`:root {
  --link-color: #9fc0e4;
  --tag-color: #d0785f;
  --hr-color: #3a3127;
  --md-char-color: #7d7264;
  --meta-content-color: #a29686;
  --meta-block-bg: #241d17;
  --mark-bg-color: #5c4a22;
  --kbd-bg: #2b221a;
  --kbd-border: #3a3127;
}

#write a { border-bottom-color: rgba(159, 192, 228, 0.4); }
`},titlebar:{css:`.titlebar { background: var(--bg-color); }
`},statusbar:{css:`/* 状态栏像页脚的印次行：小字距、大写、弱化颜色。 */
.statusbar { letter-spacing: 0.12em; font-size: 10px; text-transform: uppercase; color: var(--control-text-color); }
`,darkCss:`.statusbar { color: #a29686; }
`}},terminal:{base:{css:`/* Morz "Terminal" — 终端与文件。
   一切都是等宽字体，标题带 # 前缀，强调色是终端青；暗底、细线、无圆角。 */

/* @settings
name: 终端
id: terminal
settings:
  -
    id: primary-color
    title: Accent color
    title.zh: 强调色
    type: variable-themed-color
    slot: colors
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
  --caret-color: #5eead4;
  --caret-width: 3px;
  --caret-blink: 0.95s;
  --ui-font: "JetBrains Mono", "Cascadia Code", "SF Mono", Consolas, monospace;
  --ui-font-size: 12px;
}
`,lightCss:`:root {
  --caret-color: #0f766e;
}
`},colors:{css:`:root {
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
  --tree-guide-color: transparent;
  --tree-guide-dash-color: color-mix(in srgb, var(--control-text-color) 34%, transparent);
}
`,lightCss:`:root {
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
  color-scheme: light;
}
`},typography:{css:`:root {
  --text-font: "JetBrains Mono", "Cascadia Code", "SF Mono", Consolas, monospace;
  --write-font: "JetBrains Mono", "Cascadia Code", "SF Mono", Consolas, monospace;
  --write-font-size: 13.5px;
  --write-line-height: 1.75;
  --write-max-width: 720px;
  --write-padding-x: 36px;
}
`},headings:{css:`:root {
  --h6-color: #8b979f;
}
/* @settings
name: 终端
id: terminal-headings
settings:
  -
    id: terminal-no-heading-marks
    title: Hide heading # marks
    title.zh: 隐藏标题前的 # 标记
    slot: headings
    type: class-toggle
    default: false
*/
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
body.terminal-no-heading-marks #write h1::before,
body.terminal-no-heading-marks #write h2::before,
body.terminal-no-heading-marks #write h3::before { content: none; }
`,lightCss:`:root {
  --h6-color: #4b5c62;
}
#write h1, #write h2, #write h3, #write h4, #write h5 { color: #142024; }
`},code:{css:`:root {
  --monospace: "JetBrains Mono", "Cascadia Code", "SF Mono", Consolas, monospace;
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
}
#write code { color: #e6c07b; }
#write pre.md-fences { border-radius: 0; color: #d6dde3; }
#write pre.md-fences code { color: inherit; }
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
`,lightCss:`:root {
  --inline-code-bg: #e3eaec;
  --code-block-bg: #eef2f4;
  --code-block-border: #cfd9dd;
  --code-block-color: #1d2a2e;
  --code-block-radius: 0px;
  --code-block-header-bg: #e3eaed;
  --code-block-header-border: transparent;
  --code-block-title-color: #142024;
  --code-block-title-weight: 600;
  --cm-keyword: #a626a4; --cm-number: #986801; --cm-def: #4078c0; --cm-type: #c18401;
  --cm-property: #4078c0; --cm-operator: #0184bc; --cm-comment: #a0a1a7; --cm-string: #50a14f;
  --cm-string-2: #0184bc; --cm-meta: #986801; --cm-builtin: #4078c0; --cm-tag: #e45649;
  --cm-attribute: #986801; --cm-header: #e45649;
}
#write code { color: #8a5a10; }
#write pre.md-fences { color: #1d2a2e; }
`},quote:{css:`:root {
  --blockquote-border: #e6c07b;
  --blockquote-color: #8b979f;
}

#write blockquote { font-style: normal; border-left-width: 2px; padding-left: 14px; }

/* 只在引用第一行放一个提示符，像 shell 里的 > 。
   导出用 p:first-child 定位，自动适配后不会落到每一行上。 */
#write blockquote:not(.md-alert) > p:first-child::before { content: "> "; color: #e6c07b; }

#write .md-quote:not(.md-alert).md-quote-first::before { content: "> "; color: #e6c07b; }
`,lightCss:`:root {
  --blockquote-border: #b08a4e;
  --blockquote-color: #4b5c62;
}

#write blockquote:not(.md-alert) > p:first-child::before,
#write .md-quote:not(.md-alert).md-quote-first::before { color: #8a5a10; }
`},tables:{css:`:root {
  --table-border-color: #232a2e;
  --table-stripe-bg: rgba(255, 255, 255, 0.03);
}

#write table th { background: rgba(255, 255, 255, 0.04); font-weight: 600; }
`,lightCss:`:root {
  --table-border-color: #cfd9dd;
  --table-stripe-bg: #f0f4f5;
}

#write table th { background: rgba(15, 118, 110, 0.05); }
`},misc:{css:`:root {
  --link-color: #5eead4;
  --tag-color: #5eead4;
  --hr-color: #232a2e;
  --md-char-color: #5a666d;
  --meta-content-color: #5a666d;
  --meta-block-bg: #14181b;
  --mark-bg-color: rgba(230, 192, 123, 0.28);
  --kbd-bg: #1a1f22;
  --kbd-border: #2c353a;
}

#write a {
  color: var(--link-color); text-decoration: none;
  background: rgba(94, 234, 212, 0.08); border-bottom: 1px solid rgba(94, 234, 212, 0.35);
  padding: 0 2px;
}

#write a:hover { background: rgba(94, 234, 212, 0.16); }

#write hr { height: 0; border-top: 1px solid var(--hr-color); background: none; }
`,lightCss:`:root {
  --link-color: #0f766e;
  --tag-color: #0f766e;
  --hr-color: #cfd9dd;
  --md-char-color: #7a8a90;
  --meta-content-color: #6a7a80;
  --meta-block-bg: #eef2f4;
  --mark-bg-color: #f0e2a0;
  --kbd-bg: #eef2f4;
  --kbd-border: #cfd9dd;
}

#write a { background: rgba(15, 118, 110, 0.07); border-bottom-color: rgba(15, 118, 110, 0.3); }

#write a:hover { background: rgba(15, 118, 110, 0.14); }
`},sidebar:{css:`.sidebar { border-right-color: var(--ui-border-color); }

/* 短划线和实线共用当前目录列与悬停范围。 */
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
  background-position: var(--tree-guide-x, 0px) 0;
  background-size: var(--tree-guide-size, 0px) 100%;
  background-repeat: no-repeat;
  -webkit-mask-image: repeating-linear-gradient(to bottom, #000 0 3px, transparent 3px 9px);
  mask-image: repeating-linear-gradient(to bottom, #000 0 3px, transparent 3px 9px);
}
`},titlebar:{css:`.titlebar { background: var(--bg-color); border-bottom-color: var(--ui-border-color); }
`},statusbar:{css:`/* 状态栏像一行终端输出 */
.statusbar { background: #14181b; border-top-color: var(--ui-border-color); color: var(--control-text-color); letter-spacing: 0.05em; }
`,lightCss:`.statusbar { background: #eef2f4; color: var(--control-text-color); }
`}},fjord:{base:{css:`/* Morz "Fjord" — 峡湾。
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
    slot: colors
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
  --caret-color: var(--primary-color);
  --caret-width: 2px;
  --caret-blink: 1.2s;
}

`,darkCss:`/* 外壳规则已拆到 modules/statusbar-dark.css。 */
`},colors:{css:`:root {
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
}
`,darkCss:`:root {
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
  color-scheme: dark;
}
`},typography:{css:`:root {
  --text-font: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif;
  --write-font: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif;
  --write-font-size: 16px;
  --write-line-height: 1.72;
  --write-max-width: 700px;
  --write-padding-x: 36px;
}

#write p { margin: 0 0 0.95em; }
`},headings:{css:`#write h1 { font-size: 1.9em; font-weight: 650; line-height: 1.25; letter-spacing: -0.012em; margin: 1.3em 0 0.45em; color: #141a20; }

#write h2 { font-size: 1.32em; font-weight: 650; line-height: 1.4; margin: 1.6em 0 0.4em; color: #141a20; }

#write h3 { font-size: 1.08em; font-weight: 600; margin: 1.3em 0 0.3em; }

#write h4 { font-size: 1em; font-weight: 600; letter-spacing: 0.01em; }

#write h5 { font-size: 0.94em; font-weight: 600; letter-spacing: 0.01em; }

#write h6 { font-size: 0.88em; font-weight: 600; letter-spacing: 0.01em; }
`,darkCss:`#write h1, #write h2 { color: #e7eef6; }
`},code:{css:`:root {
  --monospace: "JetBrains Mono", "Cascadia Code", "SF Mono", Consolas, monospace;
  --inline-code-bg: #eaeef3;
  --code-block-bg: #f0f3f7;
  --code-block-border: #dbe2ea;
}

#write code { color: #2a3a48; }

#write pre.md-fences { border-radius: 6px; }
`,darkCss:`:root {
  --inline-code-bg: #202833;
  --code-block-bg: #10151a;
  --code-block-border: #2a3541;
  --cm-keyword: #c792ea;
  --cm-number: #f78c6c;
  --cm-def: #82aaff;
  --cm-type: #ffcb6b;
  --cm-property: #82aaff;
  --cm-operator: #89ddff;
  --cm-comment: #7b858f;
  --cm-string: #c3e88d;
  --cm-string-2: #89ddff;
  --cm-meta: #ffcb6b;
  --cm-builtin: #82aaff;
  --cm-tag: #f07178;
  --cm-attribute: #ffcb6b;
  --cm-header: #f07178;
}

#write code { color: #cfe3f5; }
`},quote:{css:`:root {
  --blockquote-border: #b9c8d6;
  --blockquote-color: #4a5866;
}

#write blockquote { border-left: 3px solid var(--blockquote-border); color: var(--blockquote-color); padding-left: 14px; }
`,darkCss:`:root {
  --blockquote-border: #3b4a5a;
  --blockquote-color: #9ba9b7;
}
`},tables:{css:`:root {
  --table-border-color: #dbe2ea;
  --table-stripe-bg: #f2f5f9;
}

#write table th { background: var(--side-bar-bg-color); font-weight: 600; }
`,darkCss:`:root {
  --table-border-color: #2a3541;
  --table-stripe-bg: #1b222a;
}
`},misc:{css:`:root {
  --link-color: #25638f;
  --tag-color: #2f6f9f;
  --hr-color: #dbe2ea;
  --md-char-color: #94a3b1;
  --meta-content-color: #7b8896;
  --meta-block-bg: #eef1f5;
  --mark-bg-color: #f6e7a8;
  --kbd-bg: #eef1f5;
  --kbd-border: #dbe2ea;
}

#write a { color: var(--link-color); text-decoration: none; }

#write a:hover { text-decoration: underline; text-underline-offset: 2px; }

#write hr { border-top: 1px solid var(--hr-color); }
`,darkCss:`:root {
  --link-color: #8fc3ea;
  --tag-color: #7fb3dc;
  --hr-color: #2a3541;
  --md-char-color: #6f7f8e;
  --meta-content-color: #8b9aa9;
  --meta-block-bg: #1a2129;
  --mark-bg-color: #5a5128;
  --kbd-bg: #202833;
  --kbd-border: #36414d;
}
`},titlebar:{css:`.titlebar { background: var(--bg-color); }
`},statusbar:{css:`/* 状态栏收成一行小字，不抢戏。 */
.statusbar { letter-spacing: 0.02em; color: var(--control-text-color); }
`,darkCss:`.statusbar { color: #8b9aa9; }
`}},index:{base:{css:`/* Morz "Index" — 索引卡。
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
    slot: headings
    default-light: '#b8623f'
    default-dark: '#d08a6a'
  -
    id: morz-caret-off
    title: Disable theme cursor
    title.zh: 关闭主题光标美化
    type: class-toggle
    default: false
*/

:root {
  --caret-color: var(--card-tab, var(--primary-color));
  --caret-width: 2px;
  --caret-blink: 1.3s;
}

`,darkCss:`/* 外壳规则已拆到 modules/titlebar-dark.css 与 modules/statusbar-dark.css。 */
`},colors:{css:`:root {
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
  --card-bg: #f4eee0;
  --card-2: #ece4d2;
  --card-border: #cfc4ae;
  --card-tab: #b8623f;
  --card-tab-h3: #4f6b4a;
  --card-shadow: 0 1px 0 rgba(0, 0, 0, 0.05), 0 12px 34px rgba(40, 32, 20, 0.12);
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
   中间用标题色带做淡化分割；卡面顶部让开每栏的顶部工具栏（41px）。
   工具栏设置在底部或隐藏时顶部槽位高度为 0，卡面必须贴顶，
   否则滚动时文字会穿过顶部 41px 没有背景的区域。 */
.editor-groups.is-split[data-orientation="horizontal"]::before {
  content: "";
  position: absolute;
  inset: 0 clamp(12px, 2vw, 24px) 0;
  z-index: 0;
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 2px;
  box-shadow: var(--card-shadow);
  pointer-events: none;
}

.editor-groups.is-split[data-orientation="horizontal"]:has(.toolbar-top-host:not([hidden]))::before {
  top: 41px;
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
`,darkCss:`:root {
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
`},typography:{css:`:root {
  --text-font: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, system-ui, sans-serif;
  --write-font: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, system-ui, sans-serif;
  --write-font-size: 15.5px;
  --write-line-height: 1.75;
  --write-max-width: 700px;
  --write-padding-x: 46px;
}
`},headings:{css:`:root {
  --card-tab: #b8623f;
  --card-tab-h3: #4f6b4a;
}
/* @settings
name: 索引卡
id: index-headings
settings:
  -
    id: index-no-bars
    title: Hide heading bands
    title.zh: 隐藏标题色带
    slot: headings
    type: class-toggle
    default: false
*/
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

body.index-no-bars #write h2, body.index-no-bars #write h3 { background-image: none; padding-left: 0; }
`,darkCss:`:root {
  --card-tab: #d08a6a;
  --card-tab-h3: #8fae86;
}
`},code:{css:`:root {
  --monospace: "Cascadia Code", "JetBrains Mono", Consolas, monospace;
  --inline-code-bg: #ece4d2;
  --code-block-bg: #20201c;
  --code-block-border: #20201c;
}

#write pre.md-fences { color: #d8d2c4; border-radius: 0; }

#write code { color: #7a4a2f; }

/* 显式给浅色：这里的 code 规则会被适配成整行 .md-fences 的颜色 */
#write pre.md-fences code { color: #d8d2c4; }
`,darkCss:`:root {
  --inline-code-bg: #2b261e;
  --code-block-bg: #0f0e0c;
  --code-block-border: #2f2a22;
  --cm-keyword: #c792ea;
  --cm-number: #f78c6c;
  --cm-def: #82aaff;
  --cm-type: #ffcb6b;
  --cm-property: #82aaff;
  --cm-operator: #89ddff;
  --cm-comment: #8a8072;
  --cm-string: #c3e88d;
  --cm-string-2: #89ddff;
  --cm-meta: #ffcb6b;
  --cm-builtin: #82aaff;
  --cm-tag: #f07178;
  --cm-attribute: #ffcb6b;
  --cm-header: #f07178;
}

#write code { color: #e3b18f; }
`},quote:{css:`:root {
  --blockquote-border: #8a6a2f;
  --blockquote-color: #5b5449;
}

#write blockquote { font-style: normal; background: var(--card-2, var(--side-bar-bg-color)); border-left-width: 3px; padding-left: 14px; padding-right: 14px; }
`,darkCss:`:root {
  --blockquote-border: #b08a4e;
  --blockquote-color: #c9bfae;
}
`},tables:{css:`:root {
  --table-border-color: #cfc4ae;
  --table-stripe-bg: #ece4d2;
}

#write table th { background: var(--card-2, var(--side-bar-bg-color)); font-weight: 600; }
`,darkCss:`:root {
  --table-border-color: #3d362b;
  --table-stripe-bg: #221e18;
}
`},misc:{css:`:root {
  --link-color: #3f5878;
  --tag-color: #b8623f;
  --hr-color: #cfc4ae;
  --md-char-color: #8e8575;
  --meta-content-color: #8e8575;
  --meta-block-bg: #ece4d2;
  --mark-bg-color: #f2e0a8;
  --kbd-bg: #ece4d2;
  --kbd-border: #cfc4ae;
}

/* 双链/链接做成一张小标签 */
#write a {
  color: var(--text-color); text-decoration: none;
  background: var(--card-2, var(--side-bar-bg-color)); border: 1px solid var(--card-border, var(--ui-border-color)); border-radius: 2px;
  padding: 0 4px;
}

#write a:hover { background: #fffaf0; }

#write hr { height: 0; border-top: 1px dashed var(--hr-color); background: none; }
`,darkCss:`:root {
  --link-color: #a9c3df;
  --tag-color: #d08a6a;
  --hr-color: #3d362b;
  --md-char-color: #8a7f6e;
  --meta-content-color: #a89d8b;
  --meta-block-bg: #2b261e;
  --mark-bg-color: #5a4a24;
  --kbd-bg: #2b261e;
  --kbd-border: #3d362b;
}

#write a:hover { background: #322b22; }
`},titlebar:{css:`.titlebar { background: var(--card-2, var(--side-bar-bg-color)); border-bottom-color: rgba(90, 72, 45, 0.18); }
`,darkCss:`.titlebar { background: var(--card-2, var(--side-bar-bg-color)); border-bottom-color: rgba(230, 210, 175, 0.12); }
`},statusbar:{css:`/* 状态栏与正文卡片同底色，不再是一条深色标签 */
.statusbar { background: var(--card-bg, var(--bg-color)); color: var(--control-text-color); border-top-color: var(--card-border, var(--ui-border-color)); letter-spacing: 0.08em; }
`,darkCss:`/* 状态栏与正文卡片同底色 */
.statusbar { background: var(--card-bg, var(--bg-color)); color: var(--control-text-color); border-top-color: var(--card-border, var(--ui-border-color)); }
`}},broadsheet:{base:{css:`/* Morz "Broadsheet" — 报刊。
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
    slot: colors
    default-light: '#d97757'
    default-dark: '#d97757'
  -
    id: morz-caret-off
    title: Disable theme cursor
    title.zh: 关闭主题光标美化
    type: class-toggle
    default: false
*/

:root {
  --caret-color: #d97757;
  --caret-width: 2.5px;
  --caret-blink: 1.45s;
}

`,darkCss:`:root {
  --caret-color: #d97757;
}
`},colors:{css:`:root {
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
  --tree-guide-color: color-mix(in srgb, var(--text-color) 18%, transparent);
  --accent-decor: #d97757;
}
`,darkCss:`:root {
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
  --accent-decor: #d97757;
  color-scheme: dark;
}
`},typography:{css:`:root {
  --text-font: "Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, "Songti SC", "STSong", "Noto Serif CJK SC", "PingFang SC", "Hiragino Sans GB", -apple-system, system-ui, serif;
  --write-font: "Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, "Songti SC", "STSong", "Noto Serif CJK SC", "PingFang SC", "Hiragino Sans GB", -apple-system, system-ui, serif;
  --write-font-size: 15.5px;
  --write-line-height: 1.8;
  --write-max-width: 680px;
  --write-padding-x: 40px;
}

/* Clay 排版基线：字距 0.02em、表格数字、陶土光标。
   组合 #write p 让 live 适配映射存活（纯 #write 会被丢弃）；字距与数字变体可继承。 */
#write, #write p { letter-spacing: 0.02em; font-variant-numeric: tabular-nums; caret-color: var(--accent-decor, var(--primary-color)); }

#write p { hyphens: auto; margin: 0 0 0.9em; }
`,darkCss:`/* 排版基线：与浅色逐条对称；组合 #write p 让 live 适配映射存活。 */
#write, #write p { letter-spacing: 0.02em; font-variant-numeric: tabular-nums; caret-color: var(--accent-decor, var(--primary-color)); }

#write p { hyphens: auto; margin: 0 0 0.9em; }
`},headings:{css:`/* @settings
name: 报刊
id: broadsheet-headings
settings:
  -
    id: broadsheet-no-rules
    title: Hide heading rules
    title.zh: 隐藏标题分隔线
    slot: headings
    type: class-toggle
    default: false
*/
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

body.broadsheet-no-rules #write h1 { border-bottom: 0; }

body.broadsheet-no-rules #write h2 { border-top: 0; padding-top: 0; }
`,darkCss:`#write h1 {
  font-size: 2.25em; font-weight: 600; line-height: 1.15; letter-spacing: -0.015em;
  margin: 1.1em 0 0.45em; padding-bottom: 0.22em; border-bottom: 2px solid var(--text-color);
}

#write h2 {
  font-size: 1.28em; font-weight: 600; line-height: 1.4;
  margin: 1.5em 0 0.35em; padding-top: 0.5em; border-top: 1px solid var(--hr-color);
}

#write h3 { font-size: 1.06em; font-style: italic; font-weight: 600; margin: 1.2em 0 0.25em; }

#write h4, #write h5, #write h6 { font-weight: 600; letter-spacing: 0.02em; }
`},code:{css:`:root {
  --monospace: "JetBrains Mono", "Cascadia Code", Consolas, monospace;
  --inline-code-bg: #efeeeb;
  --inline-code-border: #e0e0dc;
  --inline-code-color: #a8433b;
  --code-block-bg: #fcfcfa;
  --code-block-border: #e6e6e2;
}

#write code {
  font-size: 0.88em; font-weight: 600; color: var(--inline-code-color);
  border: 1px solid var(--inline-code-border); border-radius: 4px; padding: 0.08em 0.3em;
}

#write pre.md-fences code { border: 0; padding: 0; font-weight: inherit; color: inherit; }

/* 实时编辑区里代码围栏是连续行，适配器会丢弃 border/padding/box-shadow
   （见 themes.ts 的 liveDeclarations），所以圆角与阴影只在导出/打印时出现。 */
#write pre.md-fences { border-radius: 10px; box-shadow: 0 1px 3px rgba(28, 26, 23, 0.04); }
`,darkCss:`:root {
  --inline-code-bg: #2a2825;
  --inline-code-border: #3a3833;
  --inline-code-color: #e08b6d;
  --code-block-bg: #171615;
  --code-block-border: #37352f;
  --cm-keyword: #c792ea;
  --cm-number: #f78c6c;
  --cm-def: #82aaff;
  --cm-type: #ffcb6b;
  --cm-property: #82aaff;
  --cm-operator: #89ddff;
  --cm-comment: #7b858f;
  --cm-string: #c3e88d;
  --cm-string-2: #89ddff;
  --cm-meta: #ffcb6b;
  --cm-builtin: #82aaff;
  --cm-tag: #f07178;
  --cm-attribute: #ffcb6b;
  --cm-header: #f07178;
}

#write code {
  font-size: 0.88em; font-weight: 600; color: var(--inline-code-color);
  border: 1px solid var(--inline-code-border); border-radius: 4px; padding: 0.08em 0.3em;
}

#write pre.md-fences code { border: 0; padding: 0; font-weight: inherit; color: inherit; }

/* 同浅色：实时区是连续行，适配器丢弃 border/padding/box-shadow，圆角只在导出时生效。 */
#write pre.md-fences { border-radius: 10px; box-shadow: 0 1px 4px rgba(0, 0, 0, 0.3); }
`},lists:{css:`#write ul li::marker { color: var(--accent-decor, var(--primary-color)); }

#write ol li::marker { color: var(--primary-color); }
`,darkCss:`#write ul li::marker { color: var(--accent-decor, var(--primary-color)); }

#write ol li::marker { color: var(--primary-color); }
`},quote:{css:`:root {
  --quote-bg: #efeeeb;
  --blockquote-border: #d97757;
  --blockquote-color: #373734;
}

#write blockquote {
  border-left: 4px solid var(--accent-decor, var(--primary-color));
  background: var(--quote-bg);
  border-radius: 0 8px 8px 0;
  padding: 0.5em 1.2em;
  color: var(--blockquote-color);
}

#write blockquote p { margin: 0.45em 0; }
`,darkCss:`:root {
  --blockquote-border: #d97757;
  --blockquote-color: #c2bfb4;
  --quote-bg: #262524;
}

#write blockquote {
  border-left: 4px solid var(--accent-decor, var(--primary-color));
  background: var(--quote-bg);
  border-radius: 0 8px 8px 0;
  padding: 0.5em 1.2em;
  color: var(--blockquote-color);
}

#write blockquote p { margin: 0.45em 0; }
`},tables:{css:`:root {
  --table-border-color: #cdcdc9;
  --table-row-line: rgba(28, 26, 23, 0.12);
  --table-hover-bg: rgba(217, 119, 87, 0.05);
  --table-stripe-bg: #f4f4f1;
}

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
`,darkCss:`:root {
  --table-border-color: #45423b;
  --table-row-line: rgba(213, 212, 203, 0.12);
  --table-hover-bg: rgba(217, 119, 87, 0.07);
  --table-stripe-bg: #242322;
}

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
`},misc:{css:`:root {
  --link-color: #ae5630;
  --tag-color: #ae5630;
  --hr-color: #dededc;
  --md-char-color: #a49b8c;
  --meta-content-color: #7d7568;
  --meta-block-bg: #efeeeb;
  --mark-bg-color: #f0e2b6;
  --kbd-bg: #f4f4f1;
  --kbd-border: #dededc;
}

#write a { color: var(--link-color); text-decoration: none; border-bottom: 1px solid transparent; transition: border-color 0.2s ease; }

#write a:hover { border-bottom-color: currentColor; }

#write kbd { border-color: var(--kbd-border); background: var(--kbd-bg); }

#write hr { height: 0; background: transparent; border: 0; border-top: 1px solid var(--hr-color); margin: 2.5em 0; }

#write img { border-radius: 8px; box-shadow: 0 4px 16px rgba(28, 26, 23, 0.08); }
`,darkCss:`:root {
  --link-color: #d97757;
  --tag-color: #d97757;
  --hr-color: #37352f;
  --md-char-color: #8f8577;
  --meta-content-color: #a79c8c;
  --meta-block-bg: #242322;
  --mark-bg-color: #5a4e2a;
  --kbd-bg: #2a2825;
  --kbd-border: #37352f;
}

#write a { color: var(--link-color); text-decoration: none; border-bottom: 1px solid transparent; transition: border-color 0.2s ease; }

#write a:hover { border-bottom-color: currentColor; }

#write kbd { border-color: var(--kbd-border); background: var(--kbd-bg); }

#write hr { height: 0; background: transparent; border: 0; border-top: 1px solid var(--hr-color); margin: 2.5em 0; }

#write img { border-radius: 8px; box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4); }
`},titlebar:{css:`.titlebar { background: var(--bg-color); }
`},statusbar:{css:`/* 界面：像报纸的版口，状态栏用编辑体小字 */
.statusbar { letter-spacing: 0.08em; font-size: 10.5px; color: var(--control-text-color); }
`,darkCss:`.statusbar { color: #a79c8c; }
`}},plain:{base:{css:`/* Morz "Plain" — 素读。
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
    id: primary-color
    title: Accent color
    title.zh: 强调色
    type: variable-themed-color
    slot: colors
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
  --caret-color: var(--primary-color);
  --caret-width: 1.5px;
  --caret-blink: 1.7s;
  --caret-glow: none;
  --ui-font-size: 13px;
}
`},colors:{css:`:root {
  --bg-color: #eeeae4;
  --text-color: #1f2424;
  --side-bar-bg-color: #e7e2db;
  --control-text-color: #5f635d;
  --item-hover-bg-color: rgba(31, 36, 36, 0.05);
  --active-file-bg-color: #dad5cd;
  --active-file-border-color: #273639;
  --primary-color: #273639;
  --select-text-bg-color: #b3ccc5;
  --ui-border-color: #dcd6ce;
  --plain-card-border: rgba(31, 36, 36, 0.10);
  --plain-card-shadow: 0 1px 2px rgba(31, 36, 36, 0.04), 0 8px 28px rgba(31, 36, 36, 0.06);
  --plain-rule: #e2dcd4;
  --print-bg: #ffffff;
}

/* 两种底色：界面层（侧栏/顶栏/状态栏/右栏/工具栏/工作区）同色，
   笔记正文是一张浮在其中的纸（学索引卡的分层，但不带卡片标签）。
   顶栏/状态栏/侧栏的底色在各自外壳槽位模块里；这里保留右栏与编辑器工作区，
   编辑器工作区刷成界面色，纸面只在 #write 上。 */
.right-panel,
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

/* 分屏：两栏共用一张纸，不再各漂一张卡片；中间只留一条淡线。
   顶部有工具栏时纸面让开 41px；工具栏改到底部/隐藏时贴顶，避免滚动文字露出纸面。 */
.editor-groups.is-split[data-orientation="horizontal"]::before {
  content: "";
  position: absolute;
  inset: 0 clamp(12px, 2vw, 24px) 0;
  z-index: 0;
  background: var(--bg-color);
  border: 1px solid var(--plain-card-border);
  border-radius: 10px;
  box-shadow: var(--plain-card-shadow);
  pointer-events: none;
}

.editor-groups.is-split[data-orientation="horizontal"]:has(.toolbar-top-host:not([hidden]))::before {
  top: 41px;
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
`,darkCss:`:root {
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
  --print-bg: #1e2729;
  color-scheme: dark;
}
`},typography:{css:`:root {
  --text-font: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Helvetica Neue", Arial, system-ui, sans-serif;
  --write-font: var(--text-font);
  --write-font-size: 16.5px;
  --write-line-height: 1.8;
  --write-padding-x: 32px;
}

/* 正文：与界面同字号起点，行距和段距按长文阅读放宽。 */
#write {
  color: var(--text-color);
  font-size: calc(var(--write-font-size, 16.5px) * var(--morz-zoom, 1));
  line-height: var(--write-line-height, 1.8);
  letter-spacing: 0;
}

#write p { margin: 0 0 1.1em; line-height: var(--write-line-height, 1.8); letter-spacing: 0; }
`},headings:{css:`/* @settings
name: 素读
id: plain-headings
settings:
  -
    id: plain-no-h1-mark
    title: Hide the H1 top mark
    title.zh: 隐藏 H1 顶部短线
    slot: headings
    type: class-toggle
    default: false
*/
:root {
  --plain-heading-mark: #a4afac;
}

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

/* 实时编辑：Markdown 的空行本身占一行高度，标题再套阅读版式的上留白会显空。
   这里只收紧实时区的上下留白，阅读模式与导出仍用上面的值；H1 短线的位置
   也跟着 padding 一起挪，否则会落进空白里。 */
#write .cm-line.md-h1 { padding-top: 0.7em; padding-bottom: 0.45em; background-position: left 0.25em; }

#write .cm-line.md-h2 { padding-top: 0.65em; padding-bottom: 0.3em; }

#write .cm-line.md-h3 { padding-top: 0.6em; padding-bottom: 0.25em; }

#write .cm-line.md-h4 { padding-top: 0.55em; padding-bottom: 0.25em; }

#write .cm-line.md-h5 { padding-top: 0.5em; padding-bottom: 0.2em; }

#write .cm-line.md-h6 { padding-top: 0.45em; padding-bottom: 0.15em; }

body.plain-no-h1-mark #write h1 { background-image: none; }
`,darkCss:`:root {
  --plain-heading-mark: #5a6b6c;
}
`},code:{css:`:root {
  --monospace: "JetBrains Mono", "Cascadia Code", "SF Mono", Consolas, monospace;
  --plain-code-fill: #e9e4dd;
  --plain-code-border: #ded8d0;
  --inline-code-bg: var(--plain-code-fill);
  --code-block-bg: var(--plain-code-fill);
  --code-block-border: var(--plain-code-border);
}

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
`,darkCss:`:root {
  --plain-code-fill: #232d2f;
  --plain-code-border: #303b3d;
}
`},lists:{css:`/* 列表：缩进比默认浅，项与项之间留一点气。 */
#write ul, #write ol { margin: 0.5em 0 1em; padding-left: 1.25em; }

#write li { line-height: 1.7; }

#write li + li { margin-top: 0.28em; }

#write li > p { margin: 0 0 0.3em; }

:root {
  --task-done-color: #8b8f87;
}
`,darkCss:`:root {
  --task-done-color: #7d8a8a;
}
`},quote:{css:`:root {
  --plain-quote-fill: #e9e4dd;
  --plain-quote-rule: #94a4a2;
  --blockquote-border: var(--plain-quote-rule);
  --blockquote-color: #4d5350;
}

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
`,darkCss:`:root {
  --plain-quote-fill: #232d2f;
  --plain-quote-rule: #46585a;
  --blockquote-color: #b9c3c3;
}
`},tables:{css:`:root {
  --table-border-color: var(--plain-rule, #e2dcd4);
  --table-stripe-bg: transparent;
}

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
  border-bottom: 1px solid var(--table-border-color);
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
`,darkCss:`:root {
  --table-border-color: var(--plain-rule, #303b3d);
}
`},misc:{css:`:root {
  --plain-link-hover: rgba(39, 54, 57, 0.07);
  --link-color: #273639;
  --tag-color: #5c605a;
  --tag-background: #e5e0d9;
  --hr-color: #e2dcd4;
  --md-char-color: #9b9c94;
  --meta-content-color: #666a62;
  --meta-block-bg: #e7e2db;
  --mark-bg-color: #e6dfc2;
  --kbd-bg: #e7e2db;
  --kbd-border: #d5cfc6;
}

/* 加粗只强调到 600：中性风里 700 会显得整页在喊。 */
#write strong, #write b { font-weight: 600; }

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

/* 分隔线、标记、键帽、脚注：都只留一根发丝线或一层浅底。 */
#write hr { height: 0; margin: 2em 0; border: 0; border-top: 1px solid var(--hr-color); background: none; }

#write mark { background: var(--mark-bg-color); color: inherit; }

#write kbd { border-color: var(--kbd-border); background: var(--kbd-bg); }

#write .footnotes { border-top: 1px solid var(--hr-color); margin-top: 1.6em; padding-top: 0.7em; }
`,darkCss:`:root {
  --plain-link-hover: rgba(207, 217, 216, 0.09);
  --link-color: #cfd9d8;
  --tag-color: #b9c3c3;
  --tag-background: #273234;
  --md-char-color: #6f7f80;
  --meta-content-color: #9aa8a8;
  --meta-block-bg: #1b2426;
  --mark-bg-color: #484a2e;
  --kbd-bg: #263032;
  --kbd-border: #364244;
  --hr-color: #303b3d;
}
`},sidebar:{css:`.sidebar { background: var(--side-bar-bg-color); }
`},titlebar:{css:`.titlebar { background: var(--side-bar-bg-color); }
`},statusbar:{css:`.statusbar { background: var(--side-bar-bg-color); }
`}},night:{base:{css:`/* Morz "Night" — 夜色。蓝灰暗底、纸白正文，强调色是月光蓝。 */

/* @settings
name: 夜色
id: night
settings:
  -
    id: primary-color
    title: Accent color
    title.zh: 强调色
    type: variable-themed-color
    slot: colors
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
  --caret-color: #ffffff;
  --caret-width: 2px;
  --caret-blink: 1.1s;
}
`,lightCss:`:root {
  --caret-color: #1f2933;
}
`},colors:{css:`:root {
  --bg-color: #363b40;
  --text-color: #b8bfc6;
  --side-bar-bg-color: #2e3033;
  --control-text-color: #b7b7b7;
  --item-hover-bg-color: #70717d;
  --active-file-bg-color: #4a4f55;
  --active-file-border-color: #b8bfc6;
  --primary-color: #a3d5fe;
  --window-border: 1px solid #555;
  --select-text-bg-color: #4a89dc;
  --search-hit-bg-color: rgba(255, 200, 0, 0.35);
  color-scheme: dark;
}
`,lightCss:`:root {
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
  --search-hit-bg-color: rgba(255, 200, 0, 0.35);
  color-scheme: light;
}
`},typography:{css:`:root {
  --text-font: "Helvetica Neue", Helvetica, Arial, -apple-system, "Segoe UI", "PingFang SC", "Hiragino Sans GB", system-ui, sans-serif;
}
`},headings:{css:`:root {
  --h6-color: #9da5ad;
}

#write h1, #write h2, #write h3, #write h4, #write h5, #write h6 { color: #dedede; }

#write h1 { font-size: 2.2em; border-bottom: 1px solid #474d54; padding-bottom: 0.3em; }

#write h2 { font-size: 1.8em; border-bottom: 1px solid #474d54; padding-bottom: 0.3em; }
`,lightCss:`:root {
  --h6-color: #56616b;
}

#write h1, #write h2, #write h3, #write h4, #write h5, #write h6 { color: #1f2933; }

#write h1, #write h2 { border-bottom-color: #d8dee4; }
`},code:{css:`:root {
  --monospace: ui-monospace, Menlo, Consolas, monospace;
  --code-block-bg: #333639;
  --code-block-border: #4a4f55;
  --inline-code-bg: #4a4f55;
  --cm-keyword: #c792ea;
  --cm-number: #f78c6c;
  --cm-def: #82aaff;
  --cm-type: #ffcb6b;
  --cm-property: #82aaff;
  --cm-operator: #89ddff;
  --cm-comment: #7b858f;
  --cm-string: #c3e88d;
  --cm-string-2: #89ddff;
  --cm-meta: #ffcb6b;
  --cm-builtin: #82aaff;
  --cm-tag: #f07178;
  --cm-attribute: #ffcb6b;
  --cm-header: #f07178;
}
`,lightCss:`:root {
  --code-block-bg: #f0f3f5;
  --code-block-border: #d8dee4;
  --inline-code-bg: #e8ecef;
  --cm-keyword: #a626a4;
  --cm-number: #986801;
  --cm-def: #4078c0;
  --cm-type: #c18401;
  --cm-property: #4078c0;
  --cm-operator: #0184bc;
  --cm-comment: #a0a1a7;
  --cm-string: #50a14f;
  --cm-string-2: #0184bc;
  --cm-meta: #986801;
  --cm-builtin: #4078c0;
  --cm-tag: #e45649;
  --cm-attribute: #986801;
  --cm-header: #e45649;
}
`},quote:{css:`:root {
  --blockquote-border: #474d54;
  --blockquote-color: #9da5ad;
}
`,lightCss:`:root {
  --blockquote-border: #b8c2cb;
  --blockquote-color: #56616b;
}
`},tables:{css:`:root {
  --table-border-color: #474d54;
  --table-stripe-bg: #3d4248;
}

#write table th { background: #3d4248; }
`,lightCss:`:root {
  --table-border-color: #d8dee4;
  --table-stripe-bg: #eef2f5;
}

#write table th { background: #eef2f5; }
`},misc:{css:`:root {
  --hr-color: #474d54;
  --md-char-color: #6c727a;
  --meta-content-color: #8b939b;
  --mark-bg-color: #5c5a3a;
  --link-color: #e0e0e0;
  --tag-color: #a3d5fe;
  --meta-block-bg: #303437;
  --kbd-bg: #44494f;
  --kbd-border: #5b6168;
}

#write strong { color: #dedede; }

#write a { color: #e0e0e0; text-decoration: underline; }
`,lightCss:`:root {
  --hr-color: #d8dee4;
  --md-char-color: #8a959e;
  --meta-content-color: #7a858e;
  --mark-bg-color: #f6e7a8;
  --link-color: #2f6f9f;
  --tag-color: #3577a8;
  --meta-block-bg: #eef1f4;
  --kbd-bg: #edf1f4;
  --kbd-border: #d8dee4;
}

#write strong { color: #1f2933; }

#write a { color: var(--link-color); }
`}},graphite:{base:{css:`/* Morz "Graphite" — 石墨。中性深灰、低饱和蓝，长时间写作不刺眼。 */

/* @settings
name: 石墨
id: graphite
settings:
  -
    id: primary-color
    title: Accent color
    title.zh: 强调色
    type: variable-themed-color
    slot: colors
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
  --caret-color: #ffffff;
  --caret-width: 2px;
  --caret-blink: 1.15s;
}
`,lightCss:`:root {
  --caret-color: #1f2328;
}
`},colors:{css:`:root {
  --bg-color: #1e1f22;
  --text-color: #d7d9dd;
  --side-bar-bg-color: #18191b;
  --control-text-color: #a4a8ae;
  --item-hover-bg-color: rgba(255, 255, 255, 0.06);
  --active-file-bg-color: #2c3038;
  --primary-color: #7aa7f7;
  --tree-guide-color: color-mix(in srgb, var(--text-color) 20%, transparent);
  --select-text-bg-color: #33496e;
  --window-border: 1px solid #2c2e33;
  color-scheme: dark;
}
`,lightCss:`:root {
  --bg-color: #f5f6f8;
  --text-color: #2a2d31;
  --side-bar-bg-color: #eceef1;
  --control-text-color: #61666d;
  --item-hover-bg-color: rgba(20, 30, 40, 0.05);
  --active-file-bg-color: #e3e7ec;
  --primary-color: #3f6fb5;
  --select-text-bg-color: #cfe0f7;
  --window-border: 1px solid #d9dde3;
  color-scheme: light;
}
`},typography:{css:`:root {
  --text-font: -apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", Arial, "PingFang SC", "Hiragino Sans GB", system-ui, sans-serif;
}
`},headings:{css:`:root {
  --h6-color: #a4a8ae;
}

#write h1, #write h2 { border-bottom: 1px solid #2c2e33; padding-bottom: 0.3em; }

#write h1, #write h2, #write h3, #write h4 { color: #eceef1; }
`,lightCss:`:root {
  --h6-color: #5e646b;
}

#write h1, #write h2, #write h3, #write h4 { color: #23262a; }

#write h1, #write h2 { border-bottom-color: #d9dde3; }
`},code:{css:`:root {
  --monospace: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
  --code-block-bg: #26282c;
  --code-block-border: #33363c;
  --inline-code-bg: #2b2e33;
  --cm-keyword: #c792ea;
  --cm-number: #f78c6c;
  --cm-def: #82aaff;
  --cm-type: #ffcb6b;
  --cm-property: #82aaff;
  --cm-operator: #89ddff;
  --cm-comment: #6b7280;
  --cm-string: #c3e88d;
  --cm-string-2: #89ddff;
  --cm-meta: #ffcb6b;
  --cm-builtin: #82aaff;
  --cm-tag: #f07178;
  --cm-attribute: #ffcb6b;
  --cm-header: #f07178;
}
`,lightCss:`:root {
  --code-block-bg: #eff1f4;
  --code-block-border: #d9dde3;
  --inline-code-bg: #e9ecf0;
  --cm-keyword: #a626a4;
  --cm-number: #986801;
  --cm-def: #4078c0;
  --cm-type: #c18401;
  --cm-property: #4078c0;
  --cm-operator: #0184bc;
  --cm-comment: #a0a1a7;
  --cm-string: #50a14f;
  --cm-string-2: #0184bc;
  --cm-meta: #986801;
  --cm-builtin: #4078c0;
  --cm-tag: #e45649;
  --cm-attribute: #986801;
  --cm-header: #e45649;
}
`},quote:{css:`:root {
  --blockquote-border: #3a3d44;
  --blockquote-color: #a4a8ae;
}
`,lightCss:`:root {
  --blockquote-border: #c3c8cf;
  --blockquote-color: #5e646b;
}
`},tables:{css:`:root {
  --table-border-color: #3a3d44;
  --table-stripe-bg: #232528;
}
`,lightCss:`:root {
  --table-border-color: #d9dde3;
  --table-stripe-bg: #f0f2f5;
}
`},misc:{css:`:root {
  --hr-color: #33363c;
  --md-char-color: #5b6069;
  --meta-content-color: #8d929a;
  --mark-bg-color: #5b4f1f;
  --link-color: #7aa7f7;
  --tag-color: #7aa7f7;
  --meta-block-bg: #232528;
  --kbd-bg: #2b2e33;
  --kbd-border: #44474e;
}
`,lightCss:`:root {
  --hr-color: #d9dde3;
  --md-char-color: #8b939c;
  --meta-content-color: #767d85;
  --mark-bg-color: #f3e2a0;
  --link-color: #3f6fb5;
  --tag-color: #3f6fb5;
  --meta-block-bg: #eff1f4;
  --kbd-bg: #edf0f3;
  --kbd-border: #d4d9df;
}
`}}},c=[`colors`,`typography`,`headings`,`code`,`lists`,`quote`,`tables`,`misc`],l=[`sidebar`,`titlebar`,`statusbar`],u=[...c,...l],d=u,f=`shell-bg`,p=`source`,m={sidebar:`.sidebar { background-color: var(--ui-panel) !important; background-image: none !important; }`,titlebar:`.titlebar { background-color: var(--ui-titlebar-bg, var(--ui-bg)) !important; background-image: none !important; }`,statusbar:`.statusbar { background-color: var(--ui-statusbar-bg, var(--ui-bg)) !important; background-image: none !important; }`};function ee(e){return l.filter(t=>!!e[t]).map(e=>m[e]).join(`
`)}var h=[...u,`base`],g=[...c,`base`];function _(e){let t=t=>h.map(n=>e[n]?.[t]).filter(Boolean).join(`
`);return{modules:e,css:t(`css`),lightCss:t(`lightCss`)||void 0,darkCss:t(`darkCss`)||void 0}}function v(e){let t=t=>g.map(n=>e[n]?.[t]).filter(Boolean).join(`
`);return{css:t(`css`),lightCss:t(`lightCss`)||void 0,darkCss:t(`darkCss`)||void 0}}function y(){let e,t=[],n=!0,r;return(i,a,o)=>{if(!i.modules||!o)return i;let s=i.modules.base??{css:i.css,lightCss:i.lightCss,darkCss:i.darkCss},c={},l={},d=[],m=!1;for(let e of u){let t=o[`slot:${e}`],n=t?a.find(n=>n.id===t&&n.modules?.[e]):void 0;n&&n!==i?(c[e]=n.modules[e],l[e]=n.id,d.push(n),m=!0):(d.push(void 0),i.modules[e]&&(c[e]=i.modules[e]))}if(!m)return i;let h=o[f]!==p;if(r&&e===i&&n===h&&t.length===d.length&&t.every((e,t)=>e===d[t]))return r;let g=_({...c,base:s}),y=v({...c,base:s}),b=h?ee(l):``,x=e=>e&&b?`${e}\n${b}`:e,S={...i,css:x(g.css)??g.css,lightCss:x(g.lightCss),darkCss:x(g.darkCss),sources:l,documentCss:y.css,documentLightCss:y.lightCss,documentDarkCss:y.darkCss};return e=i,t=d,n=h,r=S,S}}var b=`morz-plugin-theme-aliases`;function x(){if(typeof document>`u`||!document.body)return``;let e=getComputedStyle(document.body),t=(...t)=>{for(let n of t){let t=e.getPropertyValue(n).trim();if(t)return t}return``},n=t(`--ui-bg`,`--bg-color`)||`#fff`,r=t(`--ui-panel`,`--side-bar-bg-color`)||n,i=t(`--ui-text`,`--text-color`)||`#333`,a=t(`--ui-strong`,`--text-color`)||i,o=t(`--ui-muted`,`--meta-content-color`)||i,s=t(`--ui-accent`,`--primary-color`)||`#4183c4`,c=t(`--ui-on-accent`)||`#fff`,l=t(`--ui-border`,`--ui-border-color`)||`rgba(128, 128, 128, 0.22)`,u=t(`--ui-border-strong`)||l,d=t(`--ui-hover`,`--item-hover-bg-color`)||`rgba(128, 128, 128, 0.08)`,f=t(`--ui-active`,`--active-file-bg-color`)||d,p=t(`--ui-shadow`)||`0 10px 30px rgba(0, 0, 0, 0.16), 0 2px 6px rgba(0, 0, 0, 0.08)`,m=t(`--ui-font`)||`system-ui, sans-serif`,ee=t(`--text-font`,`--ui-font`)||m,h=t(`--monospace`,`--ui-mono`)||`ui-monospace, Consolas, monospace`,g=t(`--write-font-size`)||`16px`,_=t(`--ui-danger`)||`#e93147`,v=t(`--task-state-done`)||`#16a34a`,y=t(`--task-state-doing`)||`#d97706`,b=t(`--mark-bg-color`)||`#ffef9e`,x=t(`--code-block-bg`,`--inline-code-bg`)||d,S=t(`--code-block-color`,`--code-normal`)||t(`--text-color`)||i,C=t(`--link-color`,`--primary-color`)||s,w=t(`--table-border-color`)||l,te=t(`--table-header-bg`)||`transparent`,T=t(`--table-stripe-bg`)||`transparent`,E=t(`--scrollbar-thumb`)||`rgba(128, 128, 128, 0.32)`,D=t(`--scrollbar-thumb-hover`)||E,O=`color-mix(in srgb, ${s} 22%, transparent)`;return`:where(:root) {\n${[[`--background-primary`,n],[`--background-primary-alt`,n],[`--background-secondary`,r],[`--background-secondary-alt`,r],[`--background-modifier-border`,l],[`--background-modifier-border-hover`,u],[`--background-modifier-border-focus`,s],[`--background-modifier-hover`,d],[`--background-modifier-active-hover`,f],[`--background-modifier-form-field`,n],[`--background-modifier-box-shadow`,p],[`--background-modifier-cover`,`rgba(0, 0, 0, 0.35)`],[`--background-modifier-error`,_],[`--background-modifier-error-hover`,_],[`--background-modifier-success`,v],[`--text-normal`,i],[`--text-muted`,o],[`--text-faint`,o],[`--text-strong`,a],[`--text-accent`,s],[`--text-accent-hover`,s],[`--text-on-accent`,c],[`--text-selection`,O],[`--text-highlight-bg`,b],[`--text-error`,_],[`--text-success`,v],[`--text-warning`,y],[`--interactive-normal`,n],[`--interactive-hover`,d],[`--interactive-accent`,s],[`--interactive-accent-hover`,s],[`--interactive-success`,v],[`--interactive-error`,_],[`--divider-color`,l],[`--scrollbar-bg`,`transparent`],[`--scrollbar-thumb-bg`,E],[`--scrollbar-active-thumb-bg`,D],[`--font-interface`,m],[`--font-text`,ee],[`--font-default`,m],[`--font-monospace`,h],[`--font-text-size`,g],[`--font-ui-small`,`12px`],[`--font-ui-medium`,`13px`],[`--font-ui-large`,`15px`],[`--link-color`,C],[`--link-color-hover`,s],[`--link-external-color`,C],[`--link-unresolved-color`,o],[`--tag-color`,s],[`--tag-background`,`color-mix(in srgb, ${s} 14%, transparent)`],[`--tag-background-hover`,`color-mix(in srgb, ${s} 22%, transparent)`],[`--code-background`,x],[`--code-normal`,S],[`--table-border-color`,w],[`--table-header-background`,te],[`--table-row-background-hover`,T],[`--checkbox-color`,s],[`--checkbox-color-hover`,s],[`--checkbox-border-color`,l],[`--clickable-icon-radius`,`5px`],[`--radius-s`,`4px`],[`--radius-m`,`6px`],[`--radius-l`,`10px`],[`--radius-xl`,`14px`],[`--size-4-1`,`4px`],[`--size-4-2`,`8px`],[`--size-4-3`,`12px`],[`--size-4-4`,`16px`],[`--size-4-5`,`20px`],[`--size-4-6`,`24px`],[`--size-4-8`,`32px`],[`--icon-xs`,`14px`],[`--icon-s`,`16px`],[`--icon-m`,`18px`],[`--icon-l`,`20px`],[`--icon-xl`,`24px`],[`--shadow-s`,`0 1px 2px rgba(0, 0, 0, 0.08)`],[`--shadow-m`,`0 3px 12px rgba(0, 0, 0, 0.12)`],[`--shadow-l`,p],[`--color-accent`,s],[`--color-red`,`#e93147`],[`--color-orange`,`#ec7500`],[`--color-yellow`,`#e0ac00`],[`--color-green`,`#08b94e`],[`--color-cyan`,`#00bfbc`],[`--color-blue`,`#086ddd`],[`--color-purple`,`#7852ee`],[`--color-pink`,`#d53984`],[`--nav-item-color`,i],[`--nav-item-color-hover`,a],[`--nav-item-background-hover`,d],[`--nav-item-background-active`,f],[`--nav-item-color-active`,a],[`--titlebar-background`,r],[`--titlebar-text-color`,a],[`--tab-background-active`,n],[`--tab-text-color`,o],[`--tab-text-color-active`,a]].map(([e,t])=>`  ${e}: ${t};`).join(`
`)}\n}\n`}function S(){if(typeof document>`u`||!document.body||!document.head)return;let e=document.getElementById(b);e&&(e.textContent=``);let t=x();t&&(e||(e=document.createElement(`style`),e.id=b,document.head.append(e)),e.textContent!==t&&(e.textContent=t))}function C(t){return e()===`zh`?t.name:t.nameEn??t.name}var w={github:`fjord`,whitey:`fjord`,pixyll:`fjord`,newsprint:`broadsheet`,cards:`index`};function te(e){return w[e]??e}var T=[{id:`paper`,name:`墨与纸`,nameEn:`Paper & Ink`,modes:[`light`,`dark`],builtin:!0,default:!0,..._(s.paper)},{id:`fjord`,name:`峡湾`,nameEn:`Fjord`,modes:[`light`,`dark`],builtin:!0,..._(s.fjord)},{id:`index`,name:`索引卡`,nameEn:`Index Card`,modes:[`light`,`dark`],builtin:!0,..._(s.index)},{id:`broadsheet`,name:`报刊`,nameEn:`Broadsheet`,modes:[`light`,`dark`],builtin:!0,..._(s.broadsheet)},{id:`plain`,name:`素读`,nameEn:`Plain`,modes:[`light`,`dark`],builtin:!0,..._(s.plain)},{id:`night`,name:`夜色`,nameEn:`Night`,modes:[`light`,`dark`],builtin:!0,..._(s.night)},{id:`graphite`,name:`石墨`,nameEn:`Graphite`,modes:[`light`,`dark`],builtin:!0,..._(s.graphite)},{id:`terminal`,name:`终端`,nameEn:`Terminal`,modes:[`light`,`dark`],builtin:!0,..._(s.terminal)}];function E(e,t){let n=t===`dark`?e.darkCss:e.lightCss;return n?`${e.css}\n${n}`:e.css}function D(e){return e.kind===`style`}function O(e,t){if(e.documentCss!==void 0||e.documentLightCss!==void 0||e.documentDarkCss!==void 0){let n=e.documentCss??``,r=t===`dark`?e.documentDarkCss:e.documentLightCss;return r?`${n}\n${r}`:n}if(!e.modules)return E(e,t);let n=v(e.modules),r=t===`dark`?n.darkCss:n.lightCss;return r?`${n.css}\n${r}`:n.css}function k(e){let t=[],n=0,r=0,i=``,a=!1;for(let o=0;o<e.length;o++){let s=e[o];i?a?a=!1:s===`\\`?a=!0:s===i&&(i=``):s===`"`||s===`'`?i=s:s===`(`||s===`[`?r++:s===`)`||s===`]`?r--:s===`,`&&r===0&&(t.push(e.slice(n,o)),n=o+1)}return t.push(e.slice(n)),t.map(e=>e.trim()).filter(Boolean)}var ne=e=>e===`sidebar`||e===`titlebar`||e===`statusbar`||e===`tabbar`||e===`tab`||e===`file-tree`||e===`editor-group-tabs`||e.startsWith(`tree-`)||e.startsWith(`mtree-`)||e.startsWith(`sidebar-`)||e.startsWith(`titlebar-`)||e.startsWith(`tabbar-`)||e.startsWith(`tab-`)||e.startsWith(`status-`);function re(e,t){let n=!1,r=e.replace(/#morz\s+/gi,``).trim().replace(/\.([a-zA-Z][\w-]*)/g,(e,t)=>ne(t)?(n=!0,`.prefs-pv-${t}`):e);if(!n)return null;let i=/^((?:html|body)[^\s>+~,]*)(?=\s|$)/.exec(r);if(i){let e=i[1],n=r.slice(i[0].length).trim();if(!n)return null;let a=/body\.(theme-(?:light|dark))\s*$/.exec(t)?.[1];return a&&e.startsWith(`body`)&&(e+=`.${a}`),`${e} .prefs-theme-preview ${n}`}return`${t}.prefs-theme-preview ${r}`}function ie(e){let t=(e,t)=>{if(!e.trim())return[];let n=J(e).replace(/@import[^;]+;/g,``),r=new CSSStyleSheet;r.replaceSync(n);let i=[];for(let e of Array.from(r.cssRules)){if(!(e instanceof CSSStyleRule)||!e.style.length)continue;let n=k(e.selectorText).filter(e=>/#write(?![\w-])/i.test(e)).map(e=>t+e.replace(/#write(?![\w-])/gi,`.prefs-theme-preview-doc`));n.length&&i.push(`${n.join(`, `)} { ${e.style.cssText} }`)}return i},n=(e,t)=>{if(!e.trim())return[];let n=J(e).replace(/@import[^;]+;/g,``),r=new CSSStyleSheet;r.replaceSync(n);let i=[];for(let e of Array.from(r.cssRules)){if(!(e instanceof CSSStyleRule)||!e.style.length)continue;let n=k(e.selectorText).map(e=>re(e,t)).filter(e=>!!e);n.length&&i.push(`${n.join(`, `)} { ${e.style.cssText} }`)}return i};try{return[...t(`${o}\n${e.css}`,``),...t(e.lightCss??``,`body.theme-light `),...t(e.darkCss??``,`body.theme-dark `),...n(e.css,``),...n(e.lightCss??``,`body.theme-light `),...n(e.darkCss??``,`body.theme-dark `)].join(`
`)}catch{return``}}var A=new WeakMap;function ae(e,t){let n=/(?:\.theme-dark|\[data-appearance\s*=\s*["']?dark)/i.test(e),r=/(?:\.theme-light|\[data-appearance\s*=\s*["']?light)/i.test(e);return!(n&&!r&&t!==`dark`||r&&!n&&t!==`light`)}function oe(e){return/(?:^|[\s,>+~(])(?:html|body|:root|#morz|#write|\.theme-dark|\.theme-light)(?![\w-])/.test(e)}function j(e,t,n,r){for(let i of Array.from(e))if(i instanceof CSSStyleRule){if(ae(i.selectorText,t)){let e=oe(i.selectorText);for(let t=0;t<i.style.length;t++){let a=i.style[t];a.startsWith(`--`)&&(n.set(a,i.style.getPropertyValue(a).trim()),r&&e&&r.add(a))}}let e=i.cssRules;e?.length&&j(e,t,n,r)}else if(i instanceof CSSMediaRule){if(/print/.test(i.conditionText)||/prefers-color-scheme\s*:\s*dark/i.test(i.conditionText)&&t!==`dark`||/prefers-color-scheme\s*:\s*light/i.test(i.conditionText)&&t!==`light`)continue;j(i.cssRules,t,n,r)}else typeof CSSSupportsRule<`u`&&i instanceof CSSSupportsRule&&j(i.cssRules,t,n,r)}function se(e,t,n=0){return n>8||!e.includes(`var(`)?e:se(e.replace(/var\(\s*(--[\w-]+)\s*(?:,\s*([^()]*))?\)/g,(e,n,r)=>t.get(n)??r?.trim()??e),t,n+1)}function M(e,t,n){for(let n of t){let t=e.get(n);if(!t)continue;let r=se(t,e).trim();if(r&&!r.includes(`var(`))return r}return n}function ce(e,t){let n=A.get(e);n||(n=new Map,A.set(e,n));let r=n.get(t);if(r)return r;let i=t===`dark`?{background:`#202020`,text:`#c6c6c6`,accent:`#2d82cc`}:{background:`#ffffff`,text:`#1b2430`,accent:`#468eeb`};try{let r=new CSSStyleSheet;r.replaceSync(J(E(e,t)));let a=new Map;j(r.cssRules,t,a);let o={background:M(a,[`--bg-color`,`--background-primary`],i.background),text:M(a,[`--text-color`,`--text-normal`],i.text),accent:M(a,[`--primary-color`,`--interactive-accent`,`--text-accent`,`--color-accent`],i.accent)};return n.set(t,o),o}catch{return n.set(t,i),i}}function le(e){let t=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e.trim());if(t){let e=t[1].length===3?t[1].split(``).map(e=>e+e).join(``):t[1],n=parseInt(e.slice(0,2),16),r=parseInt(e.slice(2,4),16),i=parseInt(e.slice(4,6),16);return(n*299+r*587+i*114)/1e3<128}let n=/^rgba?\(([^)]+)\)/i.exec(e);if(n){let[e,t,r]=n[1].split(`,`).map(Number);return(e*299+t*587+r*114)/1e3<128}return!1}function N(e){if(e.modes?.length)return e.modes;if(e.darkCss||e.lightCss)return[`light`,`dark`];let t=e.css.toLowerCase();return/data-appearance\s*=\s*["']?dark|\.theme-dark|prefers-color-scheme\s*:\s*dark/.test(t)||/data-appearance\s*=\s*["']?light|\.theme-light|prefers-color-scheme\s*:\s*light/.test(t)?[`light`,`dark`]:[le(/--bg-color\s*:\s*([^;]+)/.exec(t)?.[1]?.trim()??`#fff`)?`dark`:`light`]}function ue(e,t){return N(e).includes(t)}var de=`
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
`,fe=/^(?::root|html|body|\.theme-dark|\.theme-light)(?:[.:#[]|$)/i;function P(e,t,n){for(let r of Array.from(e))if(r instanceof CSSStyleRule){if(ae(r.selectorText,t)&&r.selectorText.split(`,`).some(e=>fe.test(e.trim())))for(let e=0;e<r.style.length;e++){let t=r.style[e];t.startsWith(`--`)&&n.add(t)}let e=r.cssRules;e?.length&&P(e,t,n)}else if(r instanceof CSSMediaRule){if(/print/.test(r.conditionText)||/prefers-color-scheme\s*:\s*dark/i.test(r.conditionText)&&t!==`dark`||/prefers-color-scheme\s*:\s*light/i.test(r.conditionText)&&t!==`light`)continue;P(r.cssRules,t,n)}else typeof CSSSupportsRule<`u`&&r instanceof CSSSupportsRule&&P(r.cssRules,t,n)}var F=new WeakMap;function I(e,t){let n=new Set;try{let r=new CSSStyleSheet;r.replaceSync(J(e)),P(r.cssRules,t,n)}catch{}return n}function pe(e,t){let n=F.get(e);n||(n=new Map,F.set(e,n));let r=n.get(t);if(r)return r;let i=I(E(e,t),t);return n.set(t,i),i}function me(e){let t=[],n=(n,r)=>{e.has(n)||t.push(`  ${n}: ${r};`)};return n(`--bg-color`,`var(--background-primary, #ffffff)`),n(`--text-color`,`var(--text-normal, #333333)`),n(`--side-bar-bg-color`,`var(--background-secondary, #fafafa)`),n(`--ui-bg`,`var(--bg-color, var(--background-primary, #ffffff))`),n(`--ui-strong`,`var(--text-color, var(--text-normal, #333333))`),n(`--ui-text`,`var(--control-text-color, var(--text-color, var(--text-muted, #666666)))`),n(`--ui-panel`,`var(--side-bar-bg-color, var(--background-secondary, #fafafa))`),n(`--ui-hover`,`var(--item-hover-bg-color, var(--background-modifier-hover, rgba(128, 128, 128, 0.12)))`),n(`--ui-active`,`var(--active-file-bg-color, var(--background-modifier-active-hover, var(--background-secondary-alt, rgba(128, 128, 128, 0.16))))`),n(`--ui-border`,`var(--ui-border-color, var(--background-modifier-border, rgba(128, 128, 128, 0.22)))`),n(`--primary-color`,`var(--interactive-accent, var(--text-accent, #4183c4))`),n(`--text-font`,`var(--font-text, var(--font-text-theme, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif))`),n(`--write-font`,`var(--font-text, var(--font-text-theme, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif))`),n(`--ui-font`,`var(--font-interface, var(--font-default, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif))`),n(`--monospace`,`var(--font-monospace, var(--font-monospace-theme, ui-monospace, Consolas, monospace))`),n(`--write-line-height`,`var(--line-height-normal, var(--line-height-main, 1.6))`),t.length?`body {\n${t.join(`
`)}\n}\n`:``}function L(e,t,n){if(!e.external)return``;let r=new Set(pe(e,t));if(n)for(let e of I(n,t))r.add(e);return me(r)}var R={h1:`.md-h1`,h2:`.md-h2`,h3:`.md-h3`,h4:`.md-h4`,h5:`.md-h5`,h6:`.md-h6`,p:`.md-p`,blockquote:`.md-quote`,pre:`.md-fences`,code:`.md-code`,a:`.md-link`,strong:`.md-strong`,b:`.md-strong`,em:`.md-em`,i:`.md-em`,del:`.md-del`,s:`.md-del`,mark:`.md-mark`,hr:`.md-hr-widget`,li:`.md-li`,kbd:`.md-kbd`,u:`.md-u`,sup:`.md-sup`,sub:`.md-sub`,table:`.md-table`},he=RegExp(`(^|[\\s>+~(,])(${Object.keys(R).join(`|`)})(?![\\w-])`,`g`),z=new Set([`.md-h1`,`.md-h2`,`.md-h3`,`.md-h4`,`.md-h5`,`.md-h6`,`.md-p`,`.md-quote`,`.md-fences`,`.md-li`,`.md-alert`]),ge=/^\.md-alert-(?:note|abstract|info|todo|tip|success|question|warning|failure|danger|bug|example|quote|important|caution)$/,B=(e,t)=>t&&(z.has(e)||ge.test(e))?`.cm-line${e}`:e,_e=/(^|[\s>+~(,])(?:\.markdown-preview-view|\.markdown-preview-sizer|\.markdown-preview-section|\.markdown-preview-container|\.markdown-preview-pusher|\.markdown-rendered|\.markdown-reading-view|\.markdown-source-view|\.cm-s-obsidian|\.cm-scroller|\.cm-content|\.view-content|\.workspace-leaf-content|\.workspace-leaf|\.is-live-preview|\.is-readable-line-width|\.mod-cm6)(?![\w-])/g,V=/\.md-alert(?![a-z0-9-])|\.md-alert-(?:note|abstract|info|todo|tip|success|question|warning|failure|danger|bug|example|quote|important|caution)(?![\w-])|\.md-alert-name-[\w-]+/i,H=/\.md-alert-(?:text|icon|text-container)(?![\w-])/i,U=`:is(.cm-line, .md-table-wrap, .md-htmlblock, .md-math-block, .md-diagram, .md-embed-wrap)`;function ve(e){let t=e;return/\.md-live(?![\w-])/.test(t)||(t=/^(?:html|body)(?![\w-])[^\s>+~,]*/.test(t)?t.replace(/^((?:html|body)(?![\w-])[^\s>+~,]*)/,`$1 .md-live`):`.md-live ${t}`),/(^|[\s>+~,(])#write(?![\w-])/.test(t)||(t=t.replace(/\.md-live(?![\w-])/,`.md-live #write`)),t}function ye(e){let t=ve(e),n=V.exec(t);if(!n)return!H.test(t)||/\.cm-line(?![\w-])/.test(t)||t.includes(U)?t:t.replace(H,`.cm-line $&`);let r=n[0],i=r.toLowerCase()!==`.md-alert`,a=t.includes(U)||/\.cm-line(?![\w-])/.test(t),o=i&&!/\.md-alert(?![\w-])/.test(t)?`.md-alert${r}`:r,s=a?o:`${U}${o}`,c=t.slice(0,n.index)+s+t.slice(n.index+r.length);return i||/\.md-quote-first(?![\w-])/.test(c)?c:`${c}, ${c.replace(s,`${s}.md-quote-first`)}`}var be=[[/\.HyperMD-quote(?![\w-])/g,`.md-quote`],[/\.cm-quote(?![\w-])/g,`.md-quote`],[/\.HyperMD-codeblock(?![\w-])/g,`.md-fences`],[/\.cm-inline-code(?![\w-])/g,`.md-code`],[/\.HyperMD-list-line(?![\w-])/g,`.md-li`],[/\.cm-hmd-list-indent(?![\w-])/g,`.md-li`],[/\.cm-formatting-list(?![\w-])/g,`.md-li`],[/\.cm-link(?![\w-])/g,`.md-link`],[/\.cm-url(?![\w-])/g,`.md-link-url`],[/\.cm-hmd-internal-link(?![\w-])/g,`.md-link`],[/\.internal-link(?![\w-])/g,`.md-link`],[/\.external-link(?![\w-])/g,`.md-link`],[/\.cm-strong(?![\w-])/g,`.md-strong`],[/\.cm-em(?![\w-])/g,`.md-em`],[/\.cm-strikethrough(?![\w-])/g,`.md-del`],[/\.cm-highlight(?![\w-])/g,`.md-mark`],[/\.cm-tag(?![\w-])/g,`.md-tag`],[/\.tag(?![\w-])/g,`.md-tag`],[/\.cm-kbd(?![\w-])/g,`.md-kbd`],[/\.callout-title-inner(?![\w-])/g,`.md-alert-text`],[/\.callout-title(?![\w-])/g,`.md-alert-text`],[/\.callout(?![\w-])/g,`.md-alert`]];function xe(e,t){let n=new Set,r=e.replace(/\.CodeMirror-lines|\.CodeMirror-code|\.CodeMirror\b/g,()=>(n.add(`.md-fences`),`.md-fences`));r=r.replace(/#typora-sidebar\b/g,`#sidebar`).replace(/(^|[\s>+~,])content(?![\w-])/g,`$1.editor-pane`),r=r.replace(/\.callout\[data-callout\s*=\s*["']?([\w-]+)["']?\]/g,(e,r)=>{let i=`.md-alert-${r.toLowerCase()}`;return n.add(i),B(i,t)}),r=r.replace(_e,`$1`),r=r.replace(/\.(?:HyperMD-header|cm-header)-([1-6])(?![\w-])/g,(e,r)=>{let i=`.md-h${r}`;return n.add(i),B(i,t)});for(let[e,i]of be)r=r.replace(e,()=>(n.add(i),B(i,t)));if(r=r.replace(he,(e,r,i)=>{let a=R[i];return n.add(a),r+B(a,t)}),/\.md-alert(?:-[\w-]+)?(?![\w-])/i.test(r)&&(V.test(r)?n.add(`.md-alert`):H.test(r)&&n.add(`.md-alert-text`)),!n.size)return null;r=r.replace(/\.md-fences\s+\.md-code/g,`.md-fences`);let i=/(^|[\s>+~,])(?:html|body|:root|\.theme-dark|\.theme-light)(?![\w-])/.test(r),a=r.split(`,`).map(e=>{let t=e.trim();if(!t)return``;if(V.test(t)||H.test(t))return ye(t);if(i||t.includes(`#write`)||t.includes(`.md-live`))return t;if(!/\.md-alert(?![\w-])|\.md-alert-/.test(t))return`.md-live ${t}`;let n=`.md-live #write ${t}`,r=t.split(/[\s>+~]+/).pop()??``;return t.includes(`.cm-line`)&&r.includes(`.md-alert`)?`${n}, ${n}.md-quote-first`:n}).filter(Boolean).join(`, `);return a?{selector:a,targets:n}:null}var Se=new Set([`display`,`position`,`float`,`width`,`max-width`,`min-width`,`height`,`max-height`,`page-break-before`,`page-break-after`,`page-break-inside`,`break-before`,`break-after`,`break-inside`,`overflow`,`overflow-x`,`overflow-y`,`white-space`]),Ce=new Set(`margin.padding.border.border-top.border-right.border-bottom.border-left.border-color.border-style.border-width.border-radius.background.font.list-style.outline.text-decoration.transition.animation.flex.flex-flow.grid.grid-area.grid-column.grid-row.grid-template.gap.columns.column-rule.inset.place-items.place-content.place-self.scroll-margin.scroll-padding`.split(`.`));function we(e){let t=e.cssText,n=[],r=0,i=``,a=0;for(let e=0;e<t.length;e++){let o=t[e];i?o===i&&t[e-1]!==`\\`&&(i=``):o===`"`||o===`'`?i=o:o===`(`?r++:o===`)`?r=Math.max(0,r-1):o===`;`&&r===0&&(n.push(t.slice(a,e)),a=e+1)}n.push(t.slice(a));let o=[];return n.forEach((e,t)=>{let n=e.indexOf(`:`);if(n<0)return;let r=e.slice(0,n).trim().toLowerCase(),i=e.slice(n+1).trim();if(!r||!i)return;let a=/!\s*important\s*$/i.test(i);a&&(i=i.replace(/!\s*important\s*$/i,``).trim()),o.push({property:r,value:i,priority:a?` !important`:``,index:t})}),o}function Te(e,t){if(!Ce.has(e))return!1;let n=[...t].some(e=>z.has(e)||e.startsWith(`.md-alert-`)),r=t.has(`.md-fences`),i=t.has(`.md-quote`);return!(n&&e===`margin`||r&&(e.startsWith(`border`)||e===`padding`||e===`box-shadow`)||i&&(e.startsWith(`border`)||e===`padding`)||t.has(`.md-li`)&&(e===`padding`||e.startsWith(`list-style`)))}var Ee={margin:/^margin-/,padding:/^padding-/,border:/^border-(?:top|right|bottom|left|color|style|width|image)(?:-|$)/,"border-top":/^border-top-/,"border-right":/^border-right-/,"border-bottom":/^border-bottom-/,"border-left":/^border-left-/,"border-color":/^border-(?:top|right|bottom|left)-color$/,"border-style":/^border-(?:top|right|bottom|left)-style$/,"border-width":/^border-(?:top|right|bottom|left)-width$/,"border-radius":/^border-(?:top-left|top-right|bottom-right|bottom-left)-radius$/,background:/^background-/,font:/^(?:font-|line-height$)/,"list-style":/^list-style-/,outline:/^outline-/,"text-decoration":/^text-decoration-/,transition:/^transition-/,animation:/^animation-/,flex:/^flex-(?:grow|shrink|basis)$/,"flex-flow":/^(?:flex-direction|flex-wrap)$/,grid:/^grid-/,"grid-area":/^(?:grid-row|grid-column)-/,"grid-column":/^grid-column-/,"grid-row":/^grid-row-/,"grid-template":/^grid-template-/,gap:/^(?:row-gap|column-gap)$/,columns:/^column-(?:width|count)$/,"column-rule":/^column-rule-/,inset:/^(?:top|right|bottom|left)$/,"place-items":/^(?:align-items|justify-items)$/,"place-content":/^(?:align-content|justify-content)$/,"place-self":/^(?:align-self|justify-self)$/,"scroll-margin":/^scroll-margin-/,"scroll-padding":/^scroll-padding-/};function De(e,t){let n=Ee[e.property];return t.some(t=>t.index>e.index&&(t.property===e.property||n?.test(t.property)))}function W(e,t){for(let n of e.matchAll(/var\(\s*(--[\w-]+)/g))if(!t.has(n[1]))return!1;return!0}function Oe(e,t,n,r){if(!e)return``;let i=e.getPropertyValue(t);return!i.includes(`var(`)||!W(i,r)||n&&!e.getPropertyPriority(t)?``:i}function ke(e,t,n={top:!1,bottom:!1},r,i=new Set){let a=[...t].some(e=>z.has(e)||e.startsWith(`.md-alert-`)),o=t.has(`.md-fences`),s=t.has(`.md-quote`),c=[];for(let l=0;l<e.length;l++){let u=e[l],d=Oe(r,u,e.getPropertyPriority(u)!==``,i)||e.getPropertyValue(u);if(!d)continue;let f=e.getPropertyPriority(u)?` !important`:``;if(!(a&&Se.has(u))){if(u.startsWith(`margin`)){if(!a){c.push(`${u}:${d}${f}`);continue}let e=t.has(`.md-p`);u===`margin-top`&&!o&&!(e&&n.top)&&c.push(`padding-top:${d}${f}`),u===`margin-bottom`&&!o&&!(e&&n.bottom)&&c.push(`padding-bottom:${d}${f}`)}else o&&(u.startsWith(`border`)||u.startsWith(`padding`)||u===`box-shadow`)||s&&(u.startsWith(`border-top`)||u.startsWith(`border-bottom`)||u===`padding-top`||u===`padding-bottom`)||(!t.has(`.md-li`)||!u.startsWith(`padding-left`)&&u!==`text-indent`&&u!==`list-style`&&u!==`list-style-type`)&&c.push(`${u}:${d}${f}`)}}if(r){let e=we(r);for(let n of e)n.value.includes(`var(`)&&W(n.value,i)&&(n.property.startsWith(`--`)||Te(n.property,t)&&(De(n,e)||c.push(`${n.property}:${n.value}${n.priority}`)))}return c.join(`;`)}function G(e){let t={top:!1,bottom:!1};for(let n of Array.from(e)){if(n instanceof CSSStyleRule){if(!/\.cm-line\.md-p(?![\w-])/.test(n.selectorText))continue;n.style.getPropertyValue(`padding-top`)&&(t.top=!0),n.style.getPropertyValue(`padding-bottom`)&&(t.bottom=!0)}else if(n instanceof CSSMediaRule){if(/print/.test(n.conditionText)&&!/screen/.test(n.conditionText))continue;K(t,G(n.cssRules))}else typeof CSSSupportsRule<`u`&&n instanceof CSSSupportsRule&&K(t,G(n.cssRules));if(t.top&&t.bottom)break}return t}function K(e,t){e.top=e.top||t.top,e.bottom=e.bottom||t.bottom}function q(e,t,n,r,i){let a=``;return Array.from(e).forEach((e,o)=>{let s=r?.[o];if(e instanceof CSSStyleRule){let r=xe(e.selectorText,t);if(!r)return;let o=s instanceof CSSStyleRule?s.style:void 0,c=ke(e.style,r.targets,n,o,i);c&&(a+=`${r.selector}{${c}}\n`);let l=e.style.getPropertyValue(`color`)||o?.getPropertyValue(`color`)||``;if(l){let t=e.style.getPropertyPriority(`color`)?` !important`:``;[...r.targets].some(e=>/^\.md-h[1-6]$/.test(e))&&(a+=`.md-source #write .cm-header:not(.cm-meta){color:${l}${t}}\n`),r.targets.has(`.md-code`)&&!r.targets.has(`.md-fences`)&&(a+=`.md-source #write .md-source-code{color:${l}${t}}\n`)}}else if(e instanceof CSSMediaRule){if(/print/.test(e.conditionText)&&!/screen/.test(e.conditionText))return;let r=q(e.cssRules,t,n,s instanceof CSSMediaRule?s.cssRules:void 0,i);r&&(a+=`@media ${e.conditionText}{${r}}\n`)}else if(typeof CSSSupportsRule<`u`&&e instanceof CSSSupportsRule){let r=q(e.cssRules,t,n,s instanceof CSSSupportsRule?s.cssRules:void 0,i);r&&(a+=`@supports ${e.conditionText}{${r}}\n`)}}),a}function J(e){return e.replace(/@include-when-export[^;]*;/g,``).replace(/@import\s+url\(\s*["']?(?!https:)[^)]*\)\s*;/g,``)}function Ae(e,t=!1,n=`light`){try{let r=J(e).replace(/@import[^;]+;/g,``),i=new Set,a=je(r,n,i),o=new CSSStyleSheet;o.replaceSync(Me(r,a));let s=new CSSStyleSheet;s.replaceSync(r);let c=G(o.cssRules);return q(o.cssRules,t,c,s.cssRules,i)}catch{return``}}function je(e,t,n){let r=new Map;try{let i=new CSSStyleSheet;i.replaceSync(e),j(i.cssRules,t,r,n)}catch{}return r}function Me(e,t){let n=(e,r=0)=>r>5||!e.includes(`var(`)?e:n(e.replace(/var\(\s*(--[\w-]+)\s*(?:,\s*([^()]*))?\)/g,(e,n,r)=>t.get(n)??r?.trim()??e),r+1);return n(e)}var Y=`morz.theme.active.v1`,Ne=`morz.theme.boot.v1`,X=new WeakMap;function Pe(e){let{preview:t,changelog:n,...r}=e;return{...r,builtin:!1}}function Fe(e,t){let{preview:n,changelog:r,...i}=e;return{...i,css:E(e,t),darkCss:void 0,lightCss:void 0,modes:[t],builtin:!1}}function Ie(e){if(!e||T.some(t=>t.id===e))return null;try{let t=localStorage.getItem(Y);if(!t)return null;let n=JSON.parse(t);if(!n||n.version!==1)return null;let r=n.theme;if(!r||typeof r.id!=`string`||r.id!==e||typeof r.name!=`string`||typeof r.css!=`string`||r.darkCss!==void 0&&typeof r.darkCss!=`string`||r.lightCss!==void 0&&typeof r.lightCss!=`string`||r.modes!==void 0&&(!Array.isArray(r.modes)||r.modes.some(e=>e!==`light`&&e!==`dark`)))return null;let i={...r,builtin:!1};return X.set(i,n.minimal?n.mode===`dark`?`dark`:`light`:`full`),i}catch{return null}}function Le(e,t){try{if(!e||e.builtin||!e.id){localStorage.removeItem(Y);return}let n=X.get(e);if(n===`full`||n===t)return;try{let t={version:1,theme:Pe(e)};localStorage.setItem(Y,JSON.stringify(t)),X.set(e,`full`);return}catch{}let r={version:1,theme:Fe(e,t),minimal:!0,mode:t};localStorage.setItem(Y,JSON.stringify(r)),X.set(e,t)}catch{try{localStorage.removeItem(Y)}catch{}}}function Re(e,t,n,r){if(e&&t)try{let i={version:1,id:e,background:t,foreground:n,dark:r};localStorage.setItem(Ne,JSON.stringify(i))}catch{}}function ze(e,t){return e===t||e.id===t.id&&e.name===t.name&&e.nameEn===t.nameEn&&e.css===t.css&&e.darkCss===t.darkCss&&e.lightCss===t.lightCss&&e.kind===t.kind&&e.external===t.external&&e.exportExtra===t.exportExtra&&(e.modes??[]).join(`,`)===(t.modes??[]).join(`,`)}async function Z(){return await i.get(`themes`)??[]}async function Be(e){let t=(await Z()).filter(t=>t.id!==e.id);t.push({...e,builtin:!1}),await i.set(`themes`,t)}async function Ve(e){await i.set(`themes`,(await Z()).filter(t=>t.id!==e))}async function He(e){let t=e.find(e=>e.name.toLowerCase().endsWith(`.css`));if(!t)throw Error(`Choose a theme .css file (and optionally its asset files).`);let n=await t.text(),r=new Map;for(let n of e)n!==t&&r.set(n.name.toLowerCase(),n);let i=[...n.matchAll(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g)];for(let e of i){let t=e[2];if(/^(data:|https?:|#)/.test(t))continue;let i=t.split(/[/\\]/).pop().split(/[?#]/)[0].toLowerCase(),a=r.get(i);if(!a)continue;let o=await new Promise(e=>{let t=new FileReader;t.onload=()=>e(String(t.result)),t.readAsDataURL(a)});n=n.split(e[0]).join(`url("${o}")`)}let a=t.name.replace(/\.css$/i,``),o=a.replace(/[-_]+/g,` `).replace(/\b\w/g,e=>e.toUpperCase());return{id:`custom-`+a.toLowerCase().replace(/[^a-z0-9]+/g,`-`),name:o,css:J(n),builtin:!1}}async function Ue(e){let t=await He(e);return await Be(t),t}var We=null,Ge=null,Q=``;function Ke(e){let t=document.createElement(`div`);t.style.color=e,document.body.append(t);let n=getComputedStyle(t).color.match(/[\d.]+/g)?.map(Number)??[255,255,255];t.remove();let[r,i,a]=n.map(e=>{let t=e/255;return t<=.03928?t/12.92:((t+.055)/1.055)**2.4});return .2126*r+.7152*i+.0722*a}function qe(e){let t=document.createElement(`div`);t.style.color=e,document.body.append(t);let n=getComputedStyle(t).color;t.remove();let r=n.match(/[\d.]+/g)?.map(Number)??[];if(r.length<3||r.length>3&&r[3]===0)return null;let i=n.startsWith(`color(`)?255:1;return`#${r.slice(0,3).map(e=>Math.round(e*i).toString(16).padStart(2,`0`)).join(``)}`}function Je(e){let t=e.match(/[\d.]+/g)?.map(Number)??[];if(t.length<3)return null;let n=e.trim().startsWith(`color(`)?255:1;return{r:t[0]*n,g:t[1]*n,b:t[2]*n,a:t.length>3?Math.max(0,Math.min(1,t[3])):1}}function Ye(e){let t=document.createElement(`div`);t.style.cssText=`position:fixed;left:-9999px;top:0;width:0;height:0;visibility:hidden;pointer-events:none;`,t.style.backgroundColor=e,document.body.append(t);let n=getComputedStyle(t).backgroundColor;return t.remove(),Je(n)}function Xe(e,t){let n=e.a;return{r:Math.round(e.r*n+t.r*(1-n)),g:Math.round(e.g*n+t.g*(1-n)),b:Math.round(e.b*n+t.b*(1-n)),a:1}}function Ze(){if(typeof document>`u`||!document.body)return;let e=document.documentElement;if(e.style.removeProperty(`--ui-popover-bg`),getComputedStyle(document.body).getPropertyValue(`--ui-popover-bg`).trim())return;let t=Ye(`var(--ui-bg)`);if(!t)return;let n=Ye(`var(--ui-panel)`),r=e.dataset.appearance===`dark`?{r:30,g:31,b:34,a:1}:{r:255,g:255,b:255,a:1},i;i=t.a>=.999?t:t.a>0?Xe(t,n&&n.a>=.999?n:r):n&&n.a>0?n.a>=.999?n:Xe(n,r):r,e.style.setProperty(`--ui-popover-bg`,`rgb(${i.r}, ${i.g}, ${i.b})`)}var $=new WeakMap;function Qe(e,t,n){let r=$.get(e);r||(r=new Map,$.set(e,r));let i=r.get(t);if(i!==void 0)return i;let a=Ae(n,e.external===!0,t);return r.set(t,a),a}function $e(e,i=``,a=`light`){We??=document.head.appendChild(Object.assign(document.createElement(`style`),{id:`morz-theme`})),Ge??=document.head.appendChild(Object.assign(document.createElement(`style`),{id:`morz-user-css`}));let s=E(e,a),c=L(e,a,i);We.textContent=`${o}\n${de}\n${c}\n/* theme: ${e.name} (${a}) */\n${J(s)}\n/* live editor adaptation */\n${Qe(e,a,s)}`,Ge.textContent=i?`${i}\n${Ae(i,!1,a)}`:``,document.documentElement.dataset.theme=e.id,document.documentElement.dataset.appearance=a;for(let e of[document.documentElement,document.body])e.classList.toggle(`theme-dark`,a===`dark`),e.classList.toggle(`theme-light`,a===`light`);let l=getComputedStyle(document.body).getPropertyValue(`--bg-color`).trim()||`#fff`;document.documentElement.style.backgroundColor=l;let u=(()=>{let e=document.createElement(`div`);e.style.color=l,document.body.append(e);let t=Je(getComputedStyle(e).color);return e.remove(),!t||t.a<=0})()?a===`dark`:Ke(l)<.3;u!==(a===`dark`)&&(document.documentElement.dataset.appearance=u?`dark`:`light`),document.documentElement.style.colorScheme=u?`dark`:`light`,document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,l);try{let e=getComputedStyle(document.body).backgroundColor,t=/rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(e),n=t?`#${[t[1],t[2],t[3]].map(e=>Number(e).toString(16).padStart(2,`0`)).join(``)}`:l.startsWith(`#`)?l:``,r=window.MorzInsets;n&&r?.setBackground?.(n,u)}catch{}let d=qe(l);return n&&d&&d!==Q&&(Q=d,t(async()=>{let{invoke:e}=await import(`./core-x6oYNWRS.js`).then(e=>e.i);return{invoke:e}},__vite__mapDeps([0,1]),import.meta.url).then(({invoke:e})=>e(`set_window_background`,{color:d})).catch(()=>{})),r(u?`dark`:`light`),Ze(),S(),u}function et(){return`#write .md-alert{--md-alert-color:#8a8f98;color:var(--text-color);background:color-mix(in srgb, var(--md-alert-color) var(--md-alert-tint,7%), transparent);border:0;border-radius:var(--md-alert-radius,8px);padding:2px 15px 2px 12px;margin:1.1em 0}
#write .md-alert>.md-alert-text-container{margin:0 -15px .5em -12px;padding:6px 15px 4px 12px;border-radius:var(--md-alert-radius,8px) var(--md-alert-radius,8px) 0 0;background:color-mix(in srgb, var(--md-alert-color) calc(var(--md-alert-tint,7%) + 6%), transparent)}
#write .md-alert-text{font-weight:600;color:var(--md-alert-color)}
#write .md-alert .md-alert-icon{width:1.05em;height:1.05em;vertical-align:-.16em;margin-right:.4em;color:var(--md-alert-color)}
${Object.values(a).map(e=>`#write .md-alert-${e.kind}{--md-alert-color:${e.color};}`).join(`
`)}`}function tt(e){return e===`dark`?`#write{--pele-bg:var(--bg-color,#1e1e1e);--pele-fg:var(--text-color,#dadada);--pele-line:var(--text-color,#dadada);--pele-muted:#9a9a9a;--pele-muted:color-mix(in srgb, var(--text-color,#dadada) 58%, var(--bg-color,#1e1e1e));--pele-surface:#2f2f2f;--pele-surface:color-mix(in srgb, var(--text-color,#dadada) 14%, var(--bg-color,#1e1e1e));--pele-surface-alt:#3a3a3a;--pele-surface-alt:color-mix(in srgb, var(--text-color,#dadada) 20%, var(--bg-color,#1e1e1e));--pele-border:#707070;--pele-border:color-mix(in srgb, var(--text-color,#dadada) 42%, var(--bg-color,#1e1e1e));--pele-accent:var(--primary-color,#5b7bd5);--pele-error:#e45756;--pele-critical:#e45756;--pele-font:var(--text-font,var(--write-font,sans-serif));--pele-font-mono:var(--monospace,monospace);--pele-radius:4px;--pele-series-1:#9d8cff;--pele-series-2:#6aa5ff;--pele-series-3:#45d0c0;--pele-series-4:#7fc87f;--pele-series-5:#e8bc55;--pele-series-6:#ef8a79;--pele-series-7:#d98fd1;--pele-series-8:#a3aab6}`:`#write{--pele-bg:var(--bg-color,#fff);--pele-fg:var(--text-color,#1f1f1f);--pele-line:var(--text-color,#1f1f1f);--pele-muted:#6e6e6e;--pele-muted:color-mix(in srgb, var(--text-color,#1f1f1f) 62%, var(--bg-color,#fff));--pele-surface:#f3f3f3;--pele-surface:color-mix(in srgb, var(--text-color,#1f1f1f) 5%, var(--bg-color,#fff));--pele-surface-alt:#e6e6e6;--pele-surface-alt:color-mix(in srgb, var(--text-color,#1f1f1f) 11%, var(--bg-color,#fff));--pele-border:#8a8a8a;--pele-border:color-mix(in srgb, var(--text-color,#1f1f1f) 46%, var(--bg-color,#fff));--pele-accent:var(--primary-color,#5b7bd5);--pele-error:#e45756;--pele-critical:#e45756;--pele-font:var(--text-font,var(--write-font,sans-serif));--pele-font-mono:var(--monospace,monospace);--pele-radius:4px;--pele-series-1:#7b6cd9;--pele-series-2:#4d8ff0;--pele-series-3:#33b6a8;--pele-series-4:#67b168;--pele-series-5:#d9a53a;--pele-series-6:#e0705e;--pele-series-7:#c66fbe;--pele-series-8:#8a919f}`}function nt(e,t=``,n=`light`){let r=L(e,n,t);return`${o}\n${et()}\n${tt(n)}\n${de}\n${r}\n#write{background-color:transparent;background-image:linear-gradient(transparent,transparent),none;background-size:cover;background-position:center;}\n${J(O(e,n))}\n${e.exportExtra??``}\n${t}`}export{p as C,y as D,_ as E,d as O,f as S,u as T,N as _,Z as a,ue as b,Ue as c,te as d,ze as f,He as g,Ze as h,J as i,D as l,Re as m,T as n,Ve as o,Be as p,Le as r,nt as s,$e as t,Ie as u,C as v,l as w,ce as x,ie as y};