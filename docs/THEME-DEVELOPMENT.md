# 主题开发

Morz 的主题是一个 **CSS 文件**：用 `:root` 里的变量定色板，
用 `#write` 下的元素选择器定排版。内置主题、外置主题和导入主题走同一套机制，
现有的大多数平铺 CSS 主题（含 Obsidian/Typora 风格的平铺 CSS）改几行就能用。

本文面向**第三方主题作者**：写 CSS、放进主题文件夹、发布到市场。想让主题参与混搭（按槽位拆成模块），
见 §12。

## 1. 一个最小可用的主题

```css
/* My Theme — one line about the look. */
:root {
  --bg-color: #fbf9f4;
  --text-color: #1a1a1a;
  --side-bar-bg-color: #f4f0e6;
  --control-text-color: #55504a;
  --item-hover-bg-color: rgba(60, 45, 25, 0.06);
  --active-file-bg-color: rgba(165, 63, 43, 0.1);
  --primary-color: #a53f2b;
  --select-text-bg-color: #e8d9c8;
  --window-border: 1px solid #e4ddd0;
  --text-font: "Source Han Serif SC", Georgia, "Songti SC", serif;
  --monospace: "JetBrains Mono", Consolas, monospace;
}

#write {
  font-family: var(--text-font);
  font-size: 16px;
  line-height: 1.75;
  max-width: 720px;
  padding: 48px 56px;
}

#write h1 { font-size: 1.9em; font-weight: 600; margin: 1.6em 0 0.6em; }
#write h2 { font-size: 1.45em; font-weight: 600; margin: 1.4em 0 0.5em; }
#write p { margin: 0 0 1em; }
#write a { color: var(--primary-color); text-decoration: none; border-bottom: 1px solid color-mix(in srgb, var(--primary-color) 35%, transparent); }
#write blockquote { margin: 1em 0; padding: 0.2em 0 0.2em 1em; border-left: 3px solid var(--primary-color); color: color-mix(in srgb, var(--text-color) 78%, transparent); }
#write code { font-family: var(--monospace); font-size: 0.9em; background: color-mix(in srgb, var(--text-color) 7%, transparent); border-radius: 4px; padding: 0.1em 0.35em; }
```

## 2. 放到哪里：主题文件夹

桌面版默认使用 `<appDataDir>/themes`，不需要先选目录；设置 → 外观里可以直接
"打开""刷新""恢复默认"。网页版没有稳定的 appData 路径，通过 File System Access
目录授权，或继续使用导入（命令 `theme.import`；桌面版会复制到主题文件夹，
没有可写目录时回退到浏览器 IndexedDB）。文件不复制进数据库，改完点"刷新"即生效。

推荐的新格式：

```text
themes/
  Blue Topaz/
    manifest.json
    theme.css          # 亮色/基础
    theme-dark.css     # 暗色变体，可选
    export.css         # 只用于导出/打印，可选
    assets/...
```

```json
{
  "id": "blue-topaz",
  "name": "Blue Topaz",
  "version": "1.0.0",
  "author": "…",
  "modes": ["light", "dark"],
  "dark": "theme-dark.css",
  "export": "export.css"
}
```

manifest 可选字段：`id` / `name` / `nameEn` / `version` / `author` / `description` /
`repo` / `homepage` / `preview` / `changelog` 是通用字段；
**Morz 扩展字段**：`modes`（支持的模式）、`dark` / `light`（互补变体文件）、
`export`（导出专用 CSS）、`base`（从哪个内置主题复制而来，用于"已修改/恢复默认"）。
不识别这些字段的其他编辑器会忽略它们。

### 主题 id 机制（重要）

- 有 `manifest.id` 时主题 id 是 `theme:<id>`；没有时按路径生成 `folder:<slug>-<hash>`。
- **id 是用户偏好的锚点**：应用偏好里存的是主题 id。文件夹改名会改变 `folder:` id，
  用户的主题偏好就会失联（静默回退默认主题）——发布主题**务必写 `manifest.id`**。
- 市场安装/更新按固定文件夹名覆盖写入，就是为了保持 id 稳定。

### 兼容平铺 CSS 的目录格式

| 目录结构 | 识别方式 |
|---|---|
| `我的主题.css` | 每个 `.css` 一个主题 |
| `github.css` + `github-dark.css` | 自动配成同一主题的亮/暗变体，不再单独显示 `-dark` |
| `paper.css` + `paper.dark.css` | 同上，也认 `.dark.css` |
| `Blue-Topaz/theme.css` + `theme-dark.css` | 文件夹主题 |
| `Blue-Topaz/obsidian.css` | 旧版文件夹主题（没有 `theme.css` 时使用） |
| `themes/主题名/theme.css` | 指向 `.obsidian` 时自动多读一层 `themes/` |

扫描规则：

- 根目录有 `theme.css` / `obsidian.css` 时整个根目录是一个主题；否则根目录的 CSS 按
  文件名分组，`-dark` / `.dark` 自动配对。
- 子目录优先找 `theme.css`、`obsidian.css`、`<目录名>.css`；没有就跳过，
  `Snippets/`、`img/` 不会误报。
- 单文件主题如果 CSS 里有 `.theme-dark` / `.theme-light`，按双模式处理。
- 相对 `@import` 递归展开（深度 ≤4），相对 `url(...)` 的字体/图片内联成 data URL；单个资源上限 12 MB。

外观页按真实 CSS 级联读取 `--bg-color` / `--text-color` / `--primary-color`
（也认 `--background-primary` / `--text-normal` / `--interactive-accent`）画主题卡的色点；
有 `preview` 预览图时市场优先显示图片。

## 3. 变量参考

### 核心变量（写这些就能换肤全应用）

| 变量 | 用在哪 | 没写时 |
|---|---|---|
| `--bg-color` | 编辑区、弹窗背景 | 白 |
| `--text-color` | 正文、按钮文字 | `#333` |
| `--side-bar-bg-color` | 侧栏、面板、输入框底 | 白 |
| `--control-text-color` | 次要文字、侧栏条目 | `#666` |
| `--item-hover-bg-color` | 悬停底色 | 5% 黑 |
| `--active-file-bg-color` | 选中条目 | 8% 黑 |
| `--primary-color` | 强调色：链接、选中、开关 | `#4183c4` |
| `--select-text-bg-color` | 文本选区 | 浏览器默认 |
| `--window-border` | 分栏细线、输入框描边 | 1px 浅灰 |
| `--text-font` | 正文/导出字体 | 系统 UI 字体 |
| `--write-font` | 实时编辑正文；未设置时继承 body | `--text-font` |
| `--monospace` | 代码、YAML、行内代码 | 系统等宽 |
| `--ui-font` | 侧栏、标题栏、设置等应用界面 | 系统 UI 字体 |
| `--write-font-size` | 正文/导出的字号 | 16px |
| `--write-line-height` | 正文行高；设置里选 0 时跟随主题 | 1.6 |

**工作原理**：应用界面（标题栏/侧栏/菜单/弹窗）不直接读上面这些名字，而是读一组
派生变量 `--ui-bg / --ui-text / --ui-strong / --ui-panel / --ui-hover / --ui-active /
--ui-accent / --ui-border`——它们全部回落到核心变量（`var(--bg-color, #fff)` 等）。
所以**改核心变量 = 整个应用换肤**；派生变量只在你想单独控制界面层时才需要覆盖。

### 界面结构 token（`--mz-*`，不要覆盖）

宿主在 `src/styles/design-language.css` 定义了一组与主题无关的结构 token：圆角
`--mz-radius-*`、控件高度 `--mz-control-*` / `--mz-touch`、图标 `--mz-icon-*`、字号
`--mz-font-*`、间距 `--mz-space-*`、层级 `--mz-z-*`、动效 `--mz-motion-*`，以及壳标题行
高度 `--mz-chrome-height: 41px`（标题栏、左右栏头、编辑工具栏、插件视图标题栏）。

- 这些 token 同时被宿主 chrome 与插件界面使用；**主题不要覆盖它们**，否则控件与插件会一起错位。
- 交互底色与焦点环（`--mz-hover-bg` / `--mz-active-bg` / `--mz-selected-bg` / `--mz-focus-ring`）
  由 `--ui-text` / `--ui-accent` 自动派生，改核心颜色即可自动适配明暗主题。
- 需要调整语义色时覆盖 `--ui-danger` / `--ui-success` / `--ui-warning`，
  `--mz-danger/success/warning` 会跟随。
- 插件样式读取同一组 token（见 PLUGIN-SDK「插件界面与样式契约」），主题不需要为插件单独适配。

### 正文层扩展变量（都带默认值，按需覆盖）

| 变量 | 影响 |
|---|---|
| `--link-color` | 链接色（区别于强调色） |
| `--inline-code-bg` / `--inline-code-color` | 行内代码 |
| `--code-block-bg` / `--code-block-border` | 代码块背景/描边 |
| `--blockquote-border` / `--blockquote-color` | 引用条与文字 |
| `--table-border-color` / `--table-header-bg` / `--table-stripe-bg` | 表格线/表头/斑马纹 |
| `--hr-color` | 分隔线 |
| `--mark-bg-color` | `==高亮==` |
| `--kbd-bg` / `--kbd-border` | 按键样式 |
| `--meta-content-color` / `--meta-block-bg` | YAML 属性区 |
| `--footnote-color` | 脚注 |
| `--task-done-color` / `--caret-color` | 已勾任务 / 光标 |
| `--caret-width` / `--caret-blink` / `--caret-glow` | 光标粗细 / 闪烁周期 / 可选光晕（默认 none；光晕会增加闪烁重绘成本）；`--caret-blink` 由宿主读取后重配 CodeMirror，不要用 `animation-duration` 覆盖光标层。主题设置里加 `morz-caret-off` class-toggle 可让用户关闭这套美化 |
| `--tag-color` | 正文 `#标签` 药丸 |
| `--image-radius` / `--gallery-columns` / `--gallery-gap` | 图片圆角 / 画廊 |
| `--print-bg` | 打印背景 |
| `--write-max-width` | 正文最大宽度（设置里未覆盖时） |

设置 → 外观 → 字体可以让用户分别覆盖正文、代码和界面字体；覆盖值以 `<html>` 的内联变量生效，
选「跟随主题」时移除覆盖。行高设为 0 时不再写内联变量，主题的 `--write-line-height` 才会生效。
主题应始终为这些变量提供合理的 fallback。

## 4. 亮色 / 暗色变体

- 浅色主题补 `theme-dark.css`（或 manifest `dark` 字段），暗色主题补亮色变体；
  变体 CSS 直接覆盖变量和少量硬编码颜色。同一主题身份在两种模式下保持字体、排版和强调色，只换色板。
- 只有单一模式的第三方主题，切换到缺失模式时会静默回退到该模式的默认主题
  （亮色 墨与纸 / 暗色 夜色），不弹提示。
- 应用会给 `<html>` 和 `<body>` 加 `theme-dark` / `theme-light` class，并设置
  `data-appearance="dark|light"`；兼容文件夹主题里常见的 `body.theme-dark` 写法。
- 导出 HTML / PDF 会带上当前模式的变体 CSS。

## 5. 实时预览：编辑区是怎么被主题化的

编辑区不是渲染后的 HTML，而是 CodeMirror 的行。为了让平铺 CSS 主题直接可用，
主题 CSS 会经过一次**选择器映射**再注入：

| 主题里写的 | 实际命中的 |
|---|---|
| `#write h1` … `#write h6` | `.md-live .md-h1` … `.md-h6` |
| `#write p` | `.md-live .md-p` |
| `#write blockquote` | `.md-live .md-quote` |
| `#write pre` / `.CodeMirror` | `.md-live .md-fences` |
| `#write code` | `.md-live .md-code` |
| `#write a` | `.md-live .md-link` |
| `#write strong/em/del/mark/u/sup/sub/kbd` | 对应的 `.md-strong` / `.md-em` / `.md-del` / `.md-mark` / `.md-u` / `.md-sup` / `.md-sub` / `.md-kbd` |
| `#write li` | `.md-live .md-li` |
| `#write table` | `.md-live .md-table` |
| `#write hr` | `.md-hr-widget` |
| `#typora-sidebar` | `#sidebar` |

Callout（`> [!note]` 等 15 种）：行 class 是 `.md-alert`，
变体 `.md-alert-note` … `.md-alert-caution`（note/abstract/info/todo/tip/success/question/
warning/failure/danger/bug/example/quote/important/caution），标题文字 `.md-alert-text`。

会被丢弃的属性：`display`、`position`、`float`、`width`/`max-width`/`min-width`、
`height`/`max-height`、`overflow*`、`white-space`、`break-*`。这些交给编辑器自己控制，
主题不该决定布局。行距、颜色、字号、边框、背景、字体都会保留。

标题和段落的 `margin` 会被换成行内 `padding`——CodeMirror 的每一行是独立元素，
外边距会把行高算错。

如果主题要单独控制**实时预览的段落间距**，直接写实时行选择器：

```css
/* 实时预览：上下留白。写了这一侧，适配器就不再从 #write p 的 margin 生成同名规则 */
.md-live #write .cm-line.md-p { padding-top: 0.5em; padding-bottom: 0.5em; }

/* 导出/打印仍然用真实 <p> */
#write p { margin: 0 0 1em; }
```

只给 `.cm-line.md-p` 设颜色、字体等属性不受影响：适配器按方向检查
`padding-top` / `padding-bottom`，没显式设置的那一侧照常映射 `margin`。

**特异性**：从主题文件夹读取的**外部**主题，行级选择器（`.md-h1…`、`.md-p`、`.md-quote`、
`.md-fences`、`.md-li`、`.md-alert*`）会自动补上 `.cm-line`（变成 `.md-live .cm-line.md-h1`），
以匹配内置编辑器规则的特异性；手动导入主题保持原来的低特异性映射。

**代码语法高亮**：编辑器内的代码着色用 CodeMirror 的 token class
（`.cm-keyword` / `.cm-string` / `.cm-comment` / `.cm-number` / `.cm-def` / `.cm-variable` /
`.cm-property` / `.cm-operator` / `.cm-meta` / `.cm-tag` / `.cm-attribute` / `.cm-heading` /
`.cm-link` / `.cm-url`…）。想给代码块上色就针对这些类写规则，或直接引用一个
CodeMirror 官方主题的对应段落。

## 6. Obsidian 主题兼容桥接

主题文件夹里的文件夹主题会额外经过一层桥接，不会"加载成功但完全没有样式"：

- **变量**：在主题之前注入一组合成变量，例如 `--bg-color: var(--background-primary)`、
  `--text-color: var(--text-normal)`、`--primary-color: var(--interactive-accent)`、
  `--text-font` / `--monospace` / `--write-line-height` 对应
  `--font-text` / `--font-monospace` / `--line-height-normal`。主题自己定义的 Morz
  变量仍然优先。
- **选择器**：去掉 `.markdown-preview-view`、`.markdown-rendered`、`.cm-s-obsidian`、
  `.cm-content`、`.is-live-preview` 等预览容器，映射 `.HyperMD-header-1` /
  `.cm-header-1`、`.HyperMD-quote`、`.HyperMD-codeblock`、`.cm-inline-code`、
  `.internal-link`、`.cm-tag`、`.callout[data-callout]` 等类。
- **明暗**：`.theme-dark` / `.theme-light` 变量按当前模式取值。
- 原主题专属的工作区布局、Dataview、插件 UI 不会被模拟。主题的文字、颜色、标题、
  引用、代码、表格和 callout 会尽量保留。

## 7. Style Settings（主题可选配置面板）

主题可以在 CSS 里写 `/* @settings */` 注释声明可调项；用户在主题卡片的 ⚙ 下钻页里
调整，实时生效、可搜索、可重置。支持的类型：

| 类型 | 行为 |
|---|---|
| `heading` | 分组标题 |
| `info-box` | 说明文字块 |
| `variable-color` | 颜色选择器，写 body 内联变量 |
| `variable-themed-color` | 带 `format: "light-dark"` 的明暗双色 |
| `variable-number` / `variable-number-slider` | 数字 / 滑杆，写 body 内联变量 |
| `variable-text` | 文本，写 body 内联变量 |
| `class-select` | 下拉单选，把选中 `value` 作为 **body class** |
| `class-toggle` | 开关；item 的 id 就是 class 名，开 = 加 class |

**选项色卡（`swatch`，Morz 扩展）**：`class-select` / `variable-select` 的每个
`option` 可加 `swatch: <CSS 颜色或渐变>`。只要任一选项带 `swatch`，设置页就把
这一项渲染成带颜色预览点的 chip 组而非下拉，用户选之前就能看见颜色；没写
`swatch` 的选项（如自动补的「无」）画空心斜线点。`swatch` 只许颜色/渐变，
含 `url()` 等外链会被忽略。配色类选项建议写「纸面色 → 强调色」渐变：

```yaml
    options:
      -
        label: Avocado 牛油果
        value: bt-scheme-avocado
        swatch: linear-gradient(135deg, #e8f0e8, hsl(143, 34%, 45%))
```

class 型写 body class、变量型写 body 内联 CSS 变量，主题 CSS 里直接消费即可。
完整示例见 [`BLUE-TOPAZ.md`](./BLUE-TOPAZ.md)（Style Settings 兼容层的真实用例）。

## 8. 导出态与编辑态的差异

导出 HTML / PDF 用的是**未经映射的原始主题 CSS**——`#write p` 里的
`margin` 在导出里原样生效。所以：

- `#write` 规则同时服务导出排版；实时预览的间距细节单独写在 `.cm-line.md-*` 上。
- `export.css`（manifest `export` 字段）只在导出/打印时追加。
- 已知差异：正文 `#标签` 的描边/底色规则在导出 HTML 中可能挂不上
  （标签需要包 `.md-tag`）——发布前用导出预览自查一遍标签样式。

## 9. 发布到市场

主题和插件一样由作者自己发布，市场通过 topic 自动发现，**不需要向官方仓库提 PR**：

1. 把主题（`theme.css` + `manifest.json` + 预览图）推到一个公开 GitHub 仓库，打与 `manifest.version` 一致的 release tag。
2. 给仓库加 topic `morz-theme`。
3. `cumany/morz-registry` 的扫描器每天自动发现并校验（manifest 字段、入口文件、预览路径等），通过后写入社区索引；客户端默认市场直接读取，更新时对比 `version` 并下载到固定文件夹名覆盖安装。

官方内置 / 精选索引（`cumany/Morz` 的 `registry/index.json` 的 `themes` 数组）由 Morz 团队按需手工维护，普通作者无需 PR。完整步骤（manifest 字段、sha256、更新、常见问题）见 [插件 / 主题发布教程](https://morz.app/docs/publishing)。

索引条目字段：

| 字段 | 必填 | 说明 |
|---|---|---|
| `id` / `name` / `description` / `author` / `repo` / `version` | ✅ | `repo` 是 `owner/repo`；`id` 会成为主题 id 的 `theme:<id>` |
| `nameEn` / `homepage` / `changelog` / `screenshots` | | 展示信息 |
| `tag` / `commit` | | 版本固定（推荐 tag，与插件同规则） |
| `theme` / `manifest` | | 文件路径，默认 `theme.css` / `manifest.json` |
| `preview` | | 预览图，**512×288（16:9）**，仓库相对路径或 HTTPS；不要只给三个色值 |
| `modes` | | `["light", "dark"]` |
| `sha256` | | `{ "theme": "…", "manifest": "…" }`，校验下载完整性 |
| `minAppVersion` | | 最低应用核心版本（0.4.x）；不要写免费线展示的 0.2.x |
| `trust` | | 由索引来源决定：社区索引为 `community`，`official` / `verified` 由维护者在官方精选设置 |

## 10. 验收清单

- 正文、标题、列表、任务、引用、表格、代码块、行内代码、链接、脚注、公式、Mermaid 图
- YAML 属性卡（键名、值块、标签药丸）
- 正文 `#标签`、搜索高亮、选区、光标
- Callout 15 种（至少查 note / warning / tip）
- 侧栏、右栏、标题栏、状态栏、弹窗（设置、命令面板、确认框）
- 亮/暗两套外观（设置里的「深色模式」）
- 导出 HTML / PDF（排版间距、标签样式）
- 窄屏（≤700px）与触屏（格式栏）
- 对比度：正文 ≥ 4.5:1，标签 ≥ 3:1，链接在正文背景上可读

## 11. 命名

主题用「风格名」，不用编辑器名或作者名：`paper`（墨与纸）、`cards`（索引卡）、
`terminal`（终端）。导入主题保留用户文件里的名字，冲突时以 id 区分。

## 12. 主题模块：按槽位混搭（可选）

前面说的都是**整包主题**：一份 `theme.css` 决定全部样式，能选、能用、能发布到市场，只是不能参与混搭。
如果你希望主题：

- 能被用户当作**底主题**，只替换其中几块（例如保留自己的纸面，标题/代码块换别的主题，或把文件树、标题栏、状态栏换成别的样式）；
- 或者只提供一块能力（例如只做一套代码块样式、一套彩色文件夹/文件图标），作为**样式片段**被其他底主题混搭使用并发布到样式市场；

就给主题加 `modules/` 目录，按槽位把 CSS 拆成几个文件。两条路并存：不做模块的整包主题完全不受影响，
也不需要为了混搭改写现有主题；只有想参与混搭的主题才需要按下面约定分包。

### 12.1 槽位词表

固定 11 个可混搭槽位（拼接顺序也是这个顺序）：8 个文档槽位 + 3 个外壳槽位；`base` 垫底、永远来自底主题：

| 槽位 | 文件 | 负责 | 约束 |
|---|---|---|---|
| `colors` | `modules/colors.css` | 配色板、纸面/卡片表面、分屏共用纸面、编辑器工作区表面、背景图/透明叠加层/可读性遮罩 | 核心变量：`--bg-color`、`--text-color`、`--side-bar-bg-color`、`--control-text-color`、`--primary-color`、`--ui-border-color`、`--window-border`、`--item-hover-bg-color`、`--active-file-bg-color`、`--active-file-border-color`、`--select-text-bg-color`、`--tree-guide-color`、`--print-bg`；可写 `:root`、纸面 `#write` 背景/边框/阴影、`.editor-pane`（含 `background-image`/伪元素背景图与透明度/遮罩）、分屏共用纸面 |
| `typography` | `modules/typography.css` | 正文字体、字号、行高、段距、行宽 | `--text-font`、`--write-font`、`--write-font-size`、`--write-line-height`、`--write-max-width`、`--write-padding-x`；`#write p` / `#write, #write p` |
| `headings` | `modules/headings.css` | h1–h6 字号、字重、颜色、间距、装饰（如 § / ## 标记）、标题条件类 | `#write h1..h6`、`.cm-line.md-h*`、`body.<主题>-xxx #write h*`、`--h6-color` 等 |
| `code` | `modules/code.css` | 行内代码、代码块、标题栏、语法高亮 | `--monospace`、`--inline-code-*`、`--code-block-*`、`--cm-*`；`#write code`、`#write pre.md-fences`、`.md-code-*` |
| `lists` | `modules/lists.css` | 列表缩进、标记、间距、任务复选框（含多套样式预设） | `#write ul/ol/li`、`::marker`、`#write .task-list-item`、`#write .task-list-item-checkbox`、`[data-task-state]`、`--md-list-*`、`--list-marker-color`、`--task-done-color`；多套 checkbox 样式用 `class-select` 写在 `modules/lists.css` 的 `@settings` 里（选项类加主题前缀，如 `body.<主题>-checkbox-round #write .task-list-item-checkbox { ... }`）。**实时与导出 DOM 不同**：导出用 `<input class="task-list-item-checkbox" data-task-state="…">`；实时编辑器用 `.md-task-checkbox-wrap.is-open/.is-doing/.is-done/.is-cancelled` + `.md-task-checkbox-icon`（宿主 SVG，隐藏后可自绘，或改 `--task-state-open/doing/done/cancelled` 变量），两套选择器都写才能同时覆盖编辑器与导出/PDF |
| `quote` | `modules/quote.css` | 引用条/引用底、提示符、Callout 色 | `--blockquote-*`、`--quote-bg`、`--md-alert-*`；`#write blockquote`、`.md-quote*` |
| `tables` | `modules/tables.css` | 表格线、表头、斑马纹、悬停 | `--table-border-color`、`--table-stripe-bg`、`--table-row-line`、`--table-hover-bg`；`#write table/tr` |
| `misc` | `modules/misc.css` | 其他元素：链接、强调（strong/em/b）、高亮 mark、kbd、分隔线 hr、图片/图注/画廊、脚注、meta 块、目录、公式/图表 | `#write a`、`#write strong/b/em`、`#write mark/kbd/hr/img`、`.footnotes`、`.md-meta-block`、`.md-toc*`、`.md-image-*`、`.md-diagram`、`.md-math-block`；`--link-color`、`--tag-color`、`--tag-background`、`--hr-color`、`--mark-bg-color`、`--kbd-bg`、`--kbd-border`、`--meta-content-color`、`--meta-block-bg`、`--md-char-color`、`--plain-link-hover`、`--footnote-color`、`--image-radius`、`--gallery-*` |
| `sidebar` | `modules/sidebar.css` | 侧栏与文件树：页签、文件树行、文件夹色调、文件类型图标、层级导线；移动端 `mtree-*` 树 | `.sidebar`、`.pane-header/.pane-actions`、`.file-tree`、`.tree-row`、`.tree-twisty`、`.tree-file-slot`、`.tree-file-icon[data-file-kind]`、`.tree-icon-assets`、`.tree-row[data-folder-tone="0..11"]`、`.tree-row[data-parent-tone]`；`--tree-row-h`、`--tree-guide-color/width/dash-color`、可选 `--folder-tone-0..11` |
| `titlebar` | `modules/titlebar.css` | 标题栏与标签栏：标题栏分隔/字体、标签形状与活动指示、分屏标签；移动端文档顶栏 | `.titlebar`、`.titlebar-tabs`、`.tabbar`、`.tab`、`.tab.active`、`.tab-close`、`.tabbar-add`、`.editor-group-tabs`、`[data-tab-pane]`；`--titlebar-*` |
| `statusbar` | `modules/statusbar.css` | 状态栏：文字/字距/大小写、分隔线、按钮/路径/保存状态、进度条 | `.statusbar`、`.status-button`、`.status-path`、`.status-save`、`.status-index`、`.statusbar-progress`；`--statusbar-*` |
| `base`（`theme.css`） | `theme.css` + base 补丁 | 主题光标（`--caret-*`）、界面全局字体（`--ui-font`）、主题主 `@settings` 声明 | 不可被混搭替换；文档元素放对应槽位（其余元素放 `misc`），外壳区域放 `sidebar`/`titlebar`/`statusbar`，`base` 只放光标与声明 |

- **`misc` 与 `base` 都不是未知规则的垃圾桶**：属于某个槽位的规则（包括 `body.xxx #write h*`、`@media` 内的标题/表格规则、实时态类）
  必须留在该槽位，否则换掉该槽位后旧规则还会残留。`misc` 只收明确的其余元素（链接、强调、高亮、kbd、分隔线、图片、脚注、meta 等），
  `base` 只放光标与主题主 `@settings` 声明；应用外壳放 `sidebar`/`titlebar`/`statusbar`，尚未成为槽位的壳区域（右栏、弹窗等）暂不混搭。
  实在拿不准归属的规则，先问一句「它作用在哪个元素上」，归到对应槽位；校验器会对槽位选择器不匹配的规则给出提示。
- 可以不提供全部槽位：省略 = 该槽位用宿主默认样式（例如只做 `code` 的主题只放 `code.css` 即可）。
  全部以底主题或来源主题提供的槽位为准；完整主题没有 `colors` 时校验器会给 warning（深浅色切换可能白底），
  样式片段（`kind: "style"`）不需要 `colors`。
- **外壳槽位不改布局与命中区**：只改颜色、背景、边框、阴影、字体、字距、图标/指示的可见样式；不要覆盖 `--mz-*`、
  不改栏高/最小命中区/触控尺寸，不隐藏必需入口（活动标签、分栏活动标记、保存状态、空状态操作）。
- **外壳背景默认跟随底主题**：混搭 `sidebar` / `titlebar` / `statusbar` 时，「界面外壳」旁的「背景色跟随主题」默认开启，
  组合器会在来源槽位 CSS 后追加 `.sidebar` / `.titlebar` / `.statusbar` 背景覆盖，分别取 `--ui-panel`、`--ui-titlebar-bg`
  （回退 `--ui-bg`）、`--ui-statusbar-bg`（回退 `--ui-bg`），避免来源主题自带背景把底主题配色带偏；用户关闭后才用来源背景。
  因此外壳模块里的背景规则只应作为「关闭跟随主题」时的样子，颜色请用 `--ui-*` / `--side-bar-bg-color` 等主题变量，不要写死；
  主题若希望自己的标题栏/状态栏背景与页面不同，在 `colors` 槽位定义 `--ui-titlebar-bg` / `--ui-statusbar-bg`（例如 Blue Topaz 取 `--bt-sidebar`）。
  混搭下拉里，来源主题在当前槽位带可配置 `@settings` 项时，选项名会自动加 ⚙ 标记。
- **外壳槽位不进导出**：HTML / PDF / 长图 / 打印只带文档槽位 + `base`；不要把文档内容的规则写进外壳槽位。

### 12.2 目录与文件约定

```text
themes/
  my-theme/
    manifest.json          # 可选：name / id / version / modes / preview / kind / slots …
    theme.css              # 可选：base 规则 + @settings 主声明（样式片段可省略）
    theme-dark.css         # 可选：base 的暗色补丁（深底主题则为 theme-light.css）
    modules/
      colors.css           # 主样式（通常是浅色；深底主题则是暗色主样式）
      colors-dark.css      # 可选：暗色补丁；深底主题写 colors-light.css
      headings.css
      headings-dark.css
      code.css
      code-dark.css
      quote.css
      tables.css
      misc.css
      sidebar.css          # 外壳槽位：sidebar / titlebar / statusbar（同样支持 -dark/-light 补丁）
      sidebar-dark.css
```

- **文件名即槽位**：`<slot>.css`、`<slot>-dark.css`、`<slot>-light.css`。不需要在 `manifest.json` 或
  `@settings` 里另写模块清单；未知文件名会被校验器提示并忽略。
- 明暗补丁方向：**浅底主题**主 CSS 写浅色、`-dark.css` 写暗色覆盖；**深底主题**主 CSS 写暗色、
  `-light.css` 写浅色覆盖（与整包主题的 `theme.css` + `theme-dark.css` / `theme-light.css` 约定一致）。
  主 CSS 与补丁分别拼接，所以每个槽位混入不同明暗底的主题时都能取到来源主题对应外观的版本。
- 只有 `manifest.json` + `modules/`、没有 `theme.css` 的目录也合法，扫描时按**样式片段**（`kind: "style"`）处理：
  只在混搭里作为槽位来源，不能当底主题；样式片段建议在 `manifest.json` 写 `"kind": "style"` 和 `"slots": ["sidebar"]`，
  发布到市场时索引条目也要写同样的 `kind` 与 `slots`。
- **合集仓库（一个仓库多个样式片段）**：根目录不放 `manifest.json`，每个片段放一个顶层子目录
  （`manifest.json` + `modules/<slot>.css` + 可选 `preview.png`），整个仓库共用一个 `morz-theme` topic
  与 Release tag；索引条目同 `repo`、不同 `manifest` 子路径（如 `colored-folders/manifest.json`），
  `preview` 写仓库根相对路径。扫描器逐个子目录收录，registry 校验器要求每条样式片段写
  `kind: "style"`、`slots`、`minAppVersion >= 0.4.0`，并拒绝重复的 `repo` + `manifest` 组合。
- 允许本地资源（字体/图片随包，`url("assets/…")` 由应用内联），**不允许**脚本、远程 `@import` / `@font-face`。
- 第三方主题/样式片段目录会被应用扫描识别；模块化完整主题建议在 `manifest.json` 写 `slots`（市场据此下载模块文件），
  目录扫描本身仍按 `modules/` 里的实际文件识别。
- **外壳槽位专用钩子**（见 §3 文件树行属性）：文件行有 `data-kind`、`data-depth`、`data-folder-tone="0..11"`、
  `data-parent-tone`，文件图标 `.tree-file-icon[data-file-kind="note|image|pdf|audio|video|code|data|archive|file"]`；
  例如只提供 `modules/sidebar.css` 的彩色文件夹样式片段：

  ```css
  .sidebar { --folder-tone-0: #b8623f; --folder-tone-1: #4f6b4a; /* … */ }
  .tree-row[data-folder-tone="0"] .tree-dir-icon { color: var(--folder-tone-0); }
  .tree-row[data-parent-tone="1"] { --tree-guide-color: color-mix(in srgb, var(--folder-tone-1) 55%, transparent); }
  .tree-file-icon[data-file-kind="code"] { color: var(--primary-color); }
  /* 想只保留图片/PDF 附件图标，可隐藏其余文件类型： */
  .tree-file-icon:not([data-file-kind="image"]):not([data-file-kind="pdf"]) { display: none; }
  ```
- **手机文件树同样生效**：手机文件列表的「文件树」模式（`.mtree`）外层也带 `.file-tree`，行同时带
  `.tree-row` + `.tree-dir` / `.tree-file` 以及 `data-folder-tone` / `data-parent-tone` / `data-depth`，
  图标和名称带 `.tree-dir-icon` / `.tree-file-icon`（含 `.is-attachment`）/ `.tree-name`；
  状态类用 `.is-active`（当前文件）/ `.is-current`（当前目录）/ `.is-expanded`。按上面选择器写的
  主题会自动在手机文件树和侧栏抽屉文件树中生效，不需要再单独写 `.mtree-*` 规则。

### 12.3 语义颜色契约

**`colors` 模块决定环境，其他模块决定表现形式，并允许局部配色特色。**

- 核心颜色变量由 `colors` 提供，在任意混搭组合里都会存在：
  `--bg-color`、`--text-color`、`--side-bar-bg-color`、`--control-text-color`、`--primary-color`、`--ui-border-color`。
- 其他槽位优先使用核心变量或本槽位变量，例如：

  ```css
  #write h1 { color: var(--text-color); border-bottom: 1px solid var(--ui-border-color); }
  #write pre.md-fences { background: var(--code-block-bg); border: 1px solid var(--code-block-border); }
  ```

- 需要主题特色色时写成带 fallback 的私有变量：`color: var(--heading-accent, var(--primary-color));`。
  不要裸依赖来源主题的私有变量（如 `var(--accent-decor)`）——换一个底主题它就不存在了。
- 允许局部硬编码颜色（标题/代码专用色等），但必须同时提供明暗外观下的值（写在主文件 + `-dark/-light.css`），
  并尽量保证在常见底主题的纸面上可读。校验器会对「依赖其他槽位/主题变量且无 fallback」给出 warning。

### 12.4 模块参数（`@settings`）

想让用户能调模块里的开关/变量，就把 `@settings` 声明直接写在该模块文件顶部（如 YAML 子集与整包主题一致）：

```css
/* @settings
name: My Theme
id: my-theme-code
settings:
  -
    id: my-theme-no-line-numbers
    title: Hide line numbers
    title.zh: 隐藏行号
    slot: code
    type: class-toggle
    default: false
*/
body.my-theme-no-line-numbers #write pre.md-fences { ... }
```

- 参数项加 `slot: <槽位>` 标明归属；块 `id` 建议用 `<主题 id>-<槽位>`（如 `my-theme-code`），
  第三方主题也可用任意块 id，只要参数项带 `slot:`，或块 id 为 `<来源主题 id>-<槽位>`。
- 参数值存到**来源主题**名下（`prefs.themeSettings["<来源主题 id>"]`），原 id 原键沿用；因此同一模块被不同底主题
  混用时共享同一份参数，换掉模块参数保留、再选回来自然恢复。
- 不要把属于模块的参数留在 `theme.css` 主 `@settings` 块里：替换该槽位后它不会再出现，装到来源主题上才生效。
- `class-toggle` 的 class 名请带主题前缀，避免跨主题撞名；`variable-*` 会写到根变量上，别覆盖其他槽位/核心变量的名字。

### 12.5 混搭时发生了什么（作者需要知道的保证）

- 用户选中你的主题作底主题时，`theme.id`、`data-theme`、主题颜色与 `@settings` 主块都按底主题走；
  被替换的槽位从组合里整段移除，不会残留旧规则。
- 只替换用户明确选择的槽位；没选的槽位用底主题同槽位（底主题没有则宿主默认）。
- 每套底主题各自记住自己的搭配，换底主题不会自动把你的主题混进别的搭配。
- 你的主题被卸载或更新后，引用它的槽位自动回退到底主题 / 用新版本；底主题被卸载时整组混搭清理。
- 导出 HTML / PDF / 长图与编辑器共用同一份文档组合；`sidebar` / `titlebar` / `statusbar` 外壳槽位**不进入导出**；
  独立 PDF 主题不参与混搭。
- 样式片段（`kind: "style"`）只能作为槽位来源：不会替换底主题、不会出现在主题选择/主题卡片里，只在混搭下拉与
  「已安装样式」折叠管理区出现；卸载或更新后同样自动回退/使用新版本。
- 用户自己的字体/排版设置、主题颜色、自定义 CSS、`cssclasses` 的优先级不变。

### 12.6 校验与自检

仓库里提供了基础校验器（需在 Morz 源码仓库运行）：

```bash
npm run check:theme -- <你的主题目录>
```

- **error（必须修）**：槽位文件名不合法、`-dark/-light` 补丁没有对应主文件、`@layer`、远程 `@import` / `@font-face`、
  覆盖 `--mz-*` 结构 token、`*` / `html` / `body` 通配规则、文档槽位写外壳选择器、外壳槽位写错区域选择器、
  样式片段（`kind: "style"`）缺少 `slots` 或声明的槽位没有对应模块文件。
- **warning（建议修）**：完整主题没有 `colors`、`colors` 里写外壳选择器、样式片段带 `theme.css`、
  选择器看起来不属于所在槽位、槽位内定义/依赖其它槽位变量且没有 fallback。
- 当前阶段没有强制模块清单、不做完整 CSS Linter 或实时适配差异报告；校验通过不等于视觉一定好，仍需按下面的清单手测。

自检清单（模块主题 / 样式片段）：

- [ ] 作为**底主题**：只选一个来源替换任一槽位，标题/代码/引用/表格/外壳等旧样式没有残留，换回「跟随底主题」恢复原样；
- [ ] 作为**来源**：在你的槽位只提供 `code.css`（或只提供 `sidebar.css`）时，别的底主题（如墨与纸、终端、夜色）混入后亮/暗两套外观都正常；
- [ ] 亮/暗外观切换后，主 CSS 与 `-dark/-light.css` 的覆盖都生效，没有从亮色串到暗色（或反过来）；
- [ ] 模块参数在换底主题 / 换模块 / 重载后仍属于来源主题，恢复搭配不会误删参数；
- [ ] 实时预览（含迷你窗口的标题栏/侧栏/状态栏）与真实界面一致；导出 HTML / PDF 不含外壳槽位，也没有写 `--mz-*` 或远程资源；
- [ ] 样式片段安装后不替换当前主题，只出现在对应槽位的混搭来源里；
- [ ] `npm run check:theme -- <主题目录>` 无 error、warning 已逐条确认。

> 应用内置 8 套主题（墨与纸、峡湾、索引卡、报刊、素读、夜色、石墨、终端）均按本约定提供槽位模块，可作为结构参考。
> 第三方适配示例：[cumany/morz-bluetopaz](https://github.com/cumany/morz-bluetopaz) v1.1.0（蓝托帕石）已按本规范拆成 11 个槽位模块，原单一 `theme.css` 主题可参考其拆分与私有变量 fallback 写法。
