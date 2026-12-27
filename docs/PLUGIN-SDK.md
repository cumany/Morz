---
aliases:
  - 插件 SDK
---

# Morz 插件 SDK（能力集 v1.30）

写一个 Morz 插件只需要两个文件：`manifest.json` + `main.js`。
不需要构建工具，不需要打包，不需要 Node。

> **发布时的 `minAppVersion` 写核心版本（0.4.x），不是免费线展示的 0.2.x**：
> 免费版客户端内部也用核心版本做兼容检查，写 `0.2.x` 会让老核心误判为兼容。
> 取你实际测试通过的最低 `0.4.x`，对应本页能力说明里的「宿主 0.4.x+」。

v1.30 增量（宿主 0.3.21+）：
- **自定义文件类型视图**：`ctx.views.register({ accepts: [".canvas", ".board.md"], ... })` 让插件接管
  任意后缀。宿主把声明后缀纳入工作区扫描与文件树显示，点击/`ctx.openFile` 路由到视图；
  按 `file` 自动多实例去重，最长后缀优先（`.excalidraw.md` 胜过 `.md`），同后缀后注册优先。
  `render(container, view)` 收到 `view.file` 与 `view.setTitle()`；支持 `beforeClose` 关闭守卫、
  异步清理、`keymap` 视图级快捷键，以及 `ctx.views.list / setTitle / close(id, …)`。
- **`ctx.vault` 通用文件能力**：`process(path, fn)`（按路径串行读-改-写）、`mkdir`、
  `uniquePath`、`resolveLink`、`resourceUrl`（宿主缓存 blob URL 并在文件变化时释放）、
  `decodeDrag(dataTransfer)`；`writeBlob` 返回 `FileInfo`，`exists/create/write` 支持 `workspaceId`。
  写操作后事件/树刷新保持一致。
- **内嵌编辑器**：`ctx.editor.create` 新增 `basePath`（解析相对图片/链接）、`onFocus` / `onBlur`。
- **`ctx.render` 宿主渲染服务**：`math(tex, { display?, kind? })`、`diagram(source, { language? })`
  返回清洗后的 HTML / 独立主题 SVG、`pdf()` 返回配置好 worker/CMap 的 PDF.js 入口。
- **`ctx.markdown.render`** 补齐插件代码块 / 公式 / Mermaid 后处理（与导出管线一致）。
- **UI 与设置**：`ctx.ui.command` 支持 `enabled` / `visible` 条件命令；`ctx.ui.revealInFileTree`；
  `SettingField` 支持 `group` 分组标题与 `disabledWhen` 条件禁用。
- **界面一致性**：插件视图标题栏统一 41px（`--mz-chrome-height`），与顶部标题栏、左右栏头、
  编辑工具栏对齐；`ViewSpec.toolbar` 复用编辑工具栏组件，`headerless` 自绘顶部栏也必须 41px。
  见「插件界面与样式契约」。
- **主题变量别名**：主题应用后自动注入 Obsidian 风格的 CSS 变量（`--background-primary`、
  `--text-normal`、`--interactive-accent`、`--radius-m`、`--size-4-4` 等），插件样式与主题可直接
  使用；零优先级注入，主题自己定义的同名变量优先。`ctx.theme.variable()` 也能读到。
- **平台字段**：manifest 支持 `platforms: ["desktop" | "web" | "android"]`（兼容
  `isDesktopOnly: true`）。不兼容当前平台的插件在安装/启用时被拒绝并给出原因，插件页显示平台徽章。
- **自定义嵌入钩子**：`ctx.markdown.embed([".canvas", ".board"], (el, context) => …)` 接管
  `![[file.ext]]` 嵌入，最长的后缀优先；实时预览、阅读与导出共用，`context.mode` 区分场景。
- **统一拖放接口**：`ctx.ui.dropTarget(element, { accepts, onDragEnter/Over/Leave/Drop })` 在
  浏览器、Android 与桌面壳接收文件树条目（`tree`）、系统文件（`files`）与文本（`text`）；
  `ctx.ui.startDrag(pointerEvent, payload, options?)` 发起指针拖拽，可落到插件投放区、
  编辑器或文件树（`vault:write`），不依赖 WebView2 的 HTML5 DnD。
- **图标目录**：`ctx.ui.icons.list()` 返回宿主内置 + Lucide 图标目录（`{ name, source }`）；
  `ctx.ui.icons.render(name, size?)` 生成宿主统一尺寸/描边的图标元素，供插件做图标选择器或按钮。
- **命令枚举与执行**：`ctx.commands.list({ includeHidden?, includeDisabled? })` 列出内置与
  所有插件注册的命令（元数据快照，含快捷键与可见/可用态）；`ctx.commands.run(id)` 走宿主统一
  命令入口执行；`ctx.commands.onChange(cb)` 订阅命令注册表结构变化。

v1.29 增量（宿主 0.3.20+）：
- **`ctx.markdown.renderCode(source, lang, opts?)`**：在 `codeBlock` handler 内部复用
  宿主自己的代码块组件渲染内层代码块（语法高亮、行号、语言徽标、复制按钮、主题变量）。
  `opts.mode` 为 `"editor"`（默认，可交互）或 `"export"`（静态导出、无复制按钮）；可返回 Promise。
- **`ctx.markdown.render(markdown, opts?)`**：用宿主完整 Markdown 管线渲染一段片段
  （标题 / 列表 / 表格 / 代码块等），`opts.basePath` 指定相对链接基准。代码块在编辑器态同样
  复用宿主代码块组件；导出态输出静态 Markdown HTML。旧宿主没有这两个方法，插件应 feature-detect
  后回退到自造渲染器。见「`ctx.markdown` — 自定义代码块渲染与宿主渲染」。
- **`ctx.markdown.toMarkdown(html, opts?)`**：复用宿主 DOMPurify + Turndown/GFM 管线把 HTML
  转成 Markdown；`opts.article: false` 保留原始标题层级与结构（笔记导出/导入适配器）。
  不落盘图片，`data:image` 原样保留；旧宿主没有此方法，插件应 feature-detect。
- **`ctx.markdown.toMarkdownAsync(source, opts?)`**：流式异步版 HTML → Markdown，接受 HTML
  字符串或 `Blob`；大文件在 Worker 中分块解析，不阻塞界面。默认返回 `{ markdown, images, kind }`，
  把 `data:image` 解码成 `images`（每条带 `placeholder` / `name` / `mime` / `bytes`）并把正文里
  的图片替换为占位符；`opts.extractImages: false` 时保留 data URL。旧宿主没有此方法，
  插件应 feature-detect 后回退 `toMarkdown`。

v1.28 增量（宿主 0.3.20+）：
- **`ctx.ai` 统一 AI 接口**：插件复用「设置 › AI 与智能体 › AI 助手」里已配置的
  PKMer AI / 手动 OpenAI 兼容接口与密钥，不需要自己保存 API Key。需要
  `permissions: ["ai"]`；提供 `status()`、`complete()`、`run()`。
  `complete()` 对齐原始 chat/completions（消息、流式、tools 声明返回 toolCalls）；
  `run()` 由宿主托管工具循环，插件自己提供 system prompt、工具 schema 与
  `execute`，也可用 `tools()` 查询并通过 `hostTools` 复用宿主内置只读工具。
  见「`ctx.ai` — 统一 AI 接口」。

v1.27 增量（宿主 0.3.20+）：
- **`ctx.links.on(cb)`**：接收 `morz://plugin/<本插件 id>?…` 外部链接（登录回调、
  授权参数等），参数原样透传、插件自行校验；只投递给对应插件，旧宿主为 `undefined`。
  见「`ctx.links` — 插件链接」。
- **`ctx.editor.cm` 增加 4 个同源导出**：`Prec`、`Facet`（`@codemirror/state`）、
  `showTooltip`（`@codemirror/view`）、`syntaxTree`（`@codemirror/language`），
  与编辑器共用同一份模块实例。

v1.26 增量（宿主 0.3.20+）：
- **图片压缩**：`ctx.images.compress(blob, options?)` 返回压缩后的 `Blob`（传 `File`
  仍返回 `File` 并更新扩展名）。默认优先 WebP、质量 0.82；可指定
  `type: "auto" | "image/webp" | "image/jpeg" | "image/png"`、`quality`（0–1）、
  `maxEdge`（最长边像素，0 = 不缩放）。SVG / GIF / APNG / HEIC / 无法解码 / 未缩放且
  没有至少小 15% 时原样返回，不抛错；旧宿主/部分来源没有 MIME 的 Blob 会按文件头识别。
- **`ctx.vault.readBlob(path, { workspaceId? })`**：可按 id 读取指定工作区，
  不再只能依赖活动文档所在库；右键菜单的 `target.workspaceId` 可直接传入。
  不传时保持原行为。

v1.25 增量（宿主 0.3.18+）：
- **中文词边界插件**：`ctx.wordSegmenter.register({ segment(text) { ... } })` 提供同步
  分词（返回按 `from` 升序、互不重叠的词区间）；Ctrl+B/I/K、Ctrl+方向键、双击选词
  共用同一套词边界。后注册的优先，停用/注销自动回退宿主内置 `Intl.Segmenter`；
  需要 `permissions: ["editor:word-segmenter"]`。适合 jieba-wasm / segmentit 等按需
  安装的分词插件，不增加主包体积。示例见 `sdk-examples/word-segmenter/`。

v1.24 增量（宿主 0.3.15+）：
- **分屏控制**：`ctx.editor.layout()` 读布局，`focusPane / openInPane / closePane`
  操作两栏（`pane-0` / `pane-1`）。固定两栏，不开放方向/比例。
- **主题内模糊组合框**：`ctx.ui.combobox(options)` 创建与设置页一致的主题化输入框 +
  候选浮层（模糊搜索、命中高亮、方向键 / Enter / Esc、多值分隔符），返回
  `{ element, getValue, setValue, focus, close, destroy }`；插件停用自动销毁。
- **`SettingField.suggestions`**：`text` 字段可声明 `"workspace-folders"` /
  `"workspace-files"` 或候选字符串数组，宿主用模糊组合框渲染（替代原生 datalist）；
  `suggestionsDelimiter: ","` 让逗号分隔的多值字段只匹配 / 替换当前一段。

v1.23 增量（宿主 0.3.15+）：
- **`ctx.ui.input / confirm`**：单行输入框与确认框（带校验、密码框、danger），
  插件不再自绘 prompt；
- **内嵌编辑器源码模式**：`ctx.editor.create({ mode: "source", onKeydown })`，
  句柄新增 `getCursor / getSelection / setSelection / getLine / setMode`；
  配合 `ctx.ui.floating` 可由插件自己组合出 `q:` 一类的悬浮源码窗口。

v1.22 增量（宿主 0.3.15+）：
- **`QuickPickHandle.setValue(value) / getRawValue()`**：把 Neovim cmdline 侧的新文本写回
  面板（方案 B 镜像），setValue 会移动光标到末尾并重新取候选；`getRawValue` 返回未 trim 原文。

v1.21 增量（宿主 0.3.15+）：
- **`quickPick` 原始输入**：动态 `items(query, { rawQuery })` 与 `onPick(item, query, { rawQuery })`
  保留尾随空格（`e ` / `:set ` 的补全不再丢空格）；
- **`saveAs(path)` 覆盖确认**：目标已存在时先弹确认，取消则不改变绑定；
- **`vault.stat()` 增加 `locked`**：区分 frontmatter `readonly: true`。

v1.20 新增一组命令模式 / 文件生命周期接口（宿主 0.3.15+）：
- **`quickPick.onKeydown`**：命令面板里的 Ctrl+F 等键位由插件先接管；
- **`ctx.active.saveAs(path?) / isReadOnly()`**：`:w <path>`、untitled 另存与只读判断；
- **`ctx.vault.stat(path)`**：文件状态（mtime / size / readonly）；
- **`ctx.tabs.onRename(cb)`**：重命名/移动后按 tabId 拿到新旧路径；
- **`notice(..., { kind: "warning" })`**。

v1.18 新增一项（宿主 0.3.15+）：
- **`ctx.ui.quickPick(options)`**：用宿主命令面板承载插件的「输入 + 候选列表」——
  同样的外观、模糊搜索、方向键/Enter/Esc；候选可以是静态数组，也可以按输入动态取
  （Neovim cmdline / 文件 / 符号选择）。见「`ctx.ui` — 界面」。

> **TypeScript 类型（v1.17）**：下载
> [morz-plugin-sdk.d.ts](https://cumany.github.io/Morz/sdk/morz-plugin-sdk.d.ts)
> （公开仓：`docs/sdk/morz-plugin-sdk.d.ts`），放进插件目录后写
> `import type { MorzPluginContext } from "./morz-plugin-sdk";` 即可获得完整的
> `ctx` 类型。需要 `npm i -D @codemirror/view @codemirror/state`（`EditorView` /
> `Extension` 类型）。文件由 `npm run sdk:types` 从 `src/plugin-sdk/index.ts` 生成，
> 随 SDK 能力集版本更新；只含类型，不含运行时实现。

v1.17 新增一项（宿主 0.3.15+）：
- **`ctx.active.onChange` 详细事件 + `version()` + `applyChanges()`**：声明第二个参数的
  回调会逐事务收到 `{ changes, version, source, userEvent }`，可做增量同步与回声抑制；
  一参回调保持旧行为（160ms 防抖全文）。`applyChanges` 以单事务应用远端变更，
  默认 `source: "remote"`。见「`ctx.active` — 当前编辑器」。

v1.16 新增一项（宿主 0.3.15+）：
- **`ctx.editor.visibleViews() / focusedView() / onViewsChange(cb)`**：可见编辑器视图清单与
  变化事件（单栏/分屏、焦点、源码/实时/阅读/大纲模式）。多分屏下每个可见 view 有独立 id，
  同一文档开在两栏是两个 view；事件按帧合并，先 `removed` 再 `added`。
  需要 `editor:direct` 权限。见「`ctx.editor` — 编辑器直控」末尾。

v1.15 新增三项（宿主 0.3.15+）：
- **`ctx.active.isDirty() / save() / onSave(cb)`**：保存状态与主动保存（`:w` 映射、
  停止前确认、保存状态展示）。`save()` 返回实际落盘的版本号。
- **`ToolProcess` 流可靠性**（`ctx.tools`）：`onData` 带 `sequence`、按序交付、
  退出前一定交付完；`onExit` 带 `reason`；`write()` 串行；新增 `stats()`。
  契约同步更新：[PLUGIN-TOOLS-CONTRACT.md](PLUGIN-TOOLS-CONTRACT.md)。
- 见下方 `ctx.active` 与工具契约。

v1.14 新增两项（宿主 0.3.14+）：
- **外部工具 `ctx.tools`**：`tools` 权限 + `manifest.tools`；宿主代管下载 / 校验 / 执行，
  插件只按 id 取用，不能带二进制、URL、路径或完整 env。契约见
  [PLUGIN-TOOLS-CONTRACT.md](PLUGIN-TOOLS-CONTRACT.md)。
- **`ctx.editor.onViewChange(cb)`**：分屏聚焦 / 标签切换 / 文档替换时回调；订阅时先
  回调一次，旧宿主只有首次回调。

v1.13 新增一项（宿主 0.3.11+）：
- **`ctx.ui.searchReplace(bridge)`**：把「就地替换」接进左侧栏搜索面板。注册后搜索 tab
  出现替换开关，展开替换行即可全部替换 / 按文件替换，并带撤销历史（整批 + 单文件）。
  核心只渲染 UI，扫描、规划、写入都由插件通过 bridge 完成——所以内测插件代码照样能从
  精简版构建里整块剔除。bridge 形状见「`ctx.ui`」末尾的「侧栏搜索替换」。

v1.12 新增三项（批量改写，宿主 0.3.11+）：
- **`ctx.vault.findInFiles(paths, prefilter, options?)`**：在一批文档里预筛出含某字面量 /
  正则的文件，只返回候选与命中数。桌面文件夹工作区由原生侧读盘匹配；其它情况分片扫描，
  让出主线程、可取消。
- **`ctx.vault.editMany(request)`**：按 hunk 批量改写多篇文档。开着的文档在编辑器缓冲上提交
  （撤销历史保留）并立即保存；内容与预览时不一致可用 `replan` 按当前正文重算；整批结束只
  触发一次索引刷新。返回每篇的反向 hunk，调用方可存成撤销日志。需要 `vault:write`。
- **`workspaceId` 选项**：`list` / `read` / `findInFiles` / `editMany` 都可以显式指定目标库，
  不依赖当前打开的文档。
  旧宿主没有这两个方法，调用前先判断 `ctx.vault.editMany` 是否存在。详见「批量改写」小节。

v1.2 新增**编辑器直控**（`ctx.editor.view / registerExtension / runCommand / cm`）：
插件可以直接拿到 CodeMirror 6 视图、注册 CM6 扩展、复用内置格式命令——见
[「`ctx.editor` — 编辑器」](#ctxeditor-编辑器直控)。manifest 的 `"sdk": 1` 不变，旧插件不受影响。

v1.3 新增两项：
- **折叠 API 进 `ctx.editor.cm`**（`foldService / codeFolding / foldGutter / foldEffect /
  unfoldEffect / foldedRanges / foldable / foldKeymap`，来自 `@codemirror/language`），
  权限仍为 `editor:direct`；约束见下文 cm 小节。
- **`ctx.vault.attachments(options?)`**：列出非 Markdown 附件（图片 / docx 等）；可传 `{ workspaceId }` 指定工作区，缺省用当前工作区。
  `FileInfo` 新增可选 `ext` 字段。

v1.4 新增一项：
- **`ViewSpec.toolbar`**：视图可以把工具条渲染进视图标题栏（与文档视图的 Editing Toolbar
  同一行），声明后宿主不再重复渲染图标与视图名。见「`ctx.views`」小节。

v1.5 新增一项：
- **`ViewSpec.onBack` / `canGoBack`**：视图可以接管标题栏的「返回」（后退按钮与
  `Mod-Alt-←`），用于下钻这类**不写进文档历史**的层级。见「`ctx.views`」小节。

v1.6 新增一项：
- **`ctx.ui.setWorkspaceLayout`**：专注型视图接管工作区布局（整块收起左右侧栏），
  不写用户偏好，返回恢复函数。见「`ctx.ui`」小节。

v1.7 新增一项：
- **`ctx.editor.create`**：在插件自己的容器里创建**与主编辑器同源**的内嵌编辑器
  （Markdown 渲染、内联预览、Callout、表格/图片/代码块、历史与键位），用于面板、
  悬浮编辑或预览。见「`ctx.editor` — 编辑器直控」末尾。

v1.8 新增两项：
- **`ctx.ui.decorateFileTree`**：给原生文件树行加图标 / 徽标 / 颜色 / 提示，
  返回 `{ refresh }` 句柄；只影响可视行，provider 必须同步、O(1)。
- **`ctx.ui.fileTreeMenu`**：文件树右键菜单项（file / folder / background），
  统一收进「插件」二级菜单。
- **`ctx.ui.viewMode / setViewMode / onViewModeChange`**：插件工具栏可进入/退出
  阅读与专注模式，并跟随宿主快捷键同步状态；只开放这两个宿主视图状态。

v1.11 新增一项：
- **`SettingField.advanced?: boolean`**：进阶字段收进设置表单底部的「高级设置」折叠区，
  默认不展开；不声明 = 常显。旧宿主会忽略该字段，照常显示所有字段。

v1.10 新增一项：
- **`SettingField.help?: string`**：在设置行 label 旁渲染一个 `?` 提示图标（悬停/聚焦显示），
  用来放具体解释而不是重复 label；宿主自动生成表单和 `openForm` 都支持，旧宿主会忽略该字段。

v1.9 新增一项：
- **`FloatingSpec.scope: "app"`**：`ctx.ui.floating` 可以挂到宿主管理的整窗浮层，
  拖动范围是整个应用窗口，因此能放到侧栏、状态栏、窗口底部；浮层
  `pointer-events: none`，只有卡片本身可交互。需要支持该字段的宿主（0.3.9+）；
  旧宿主会忽略 `scope`，退回编辑区。桌宠「墨墨」最终没用这一层——它按用户要求
  自己建 `#morz-pet-layer`（见下方「自建 body 浮层」），这一层保留给需要宿主代管的其他插件。

本文是 **API 参考**。想从零写一个能装、能调试、能发布的插件，先看
[[PLUGIN-DEVELOPMENT|插件开发]]（含完整示例与安装/打包步骤）。

---

## 5 分钟上手

**manifest.json**

```json
{
  "id": "morz.my-plugin",
  "name": "My plugin",
  "nameI18n": { "zh": "我的插件" },
  "version": "1.0.0",
  "description": "One line about what it does",
  "descriptionI18n": { "zh": "一句话说明" },
  "category": "editing",
  "icon": "sparkles",
  "sdk": 1,
  "permissions": ["vault:read", "editor:insert"]
}
```

> `"sdk": 1` 是关键：它声明这是 Native SDK 插件（走窄接口通道）。
> 不写这个字段的会被当作 Obsidian 兼容插件处理。

**插件 id 命名建议（不强制）**：新插件建议统一以 `morz.` 开头（如 `morz.my-plugin`），
放在 Morz 插件命名空间下，降低与其它插件冲突的概率。建议只使用小写字母、数字、`.`、`-`、`_`，
以字母或数字开头；发布后不要修改 id（命令、设置、存储和 `morz://plugin/<id>` 都以它为键）。
已有不带前缀的 id 继续有效，不做强制迁移；请不要复用官方内置插件已占用的 id
（如 `morz.dataview`、`morz.sidenote`）。

**名称与描述必须中英成对**：`name` / `description` 写规范英文（插件管理器的默认值、
英文界面、市场检索都用它），`nameI18n` / `descriptionI18n` 按语言代码提供译文，
至少提供 `zh`。宿主显示时统一走 `manifestName()` / `manifestDescription()`，
插件不要自己在模块顶层 `pick()` 或在 `main.js` 里拼界面语言。以后新增语言只需在
映射里加语言代码，不改插件逻辑。

**README 也按语言读取**：插件介绍弹窗按界面语言找仓库根目录的说明文件，中文优先
`README.zh.md` / `README.zh-CN.md` / `README.zh-Hans.md` / `README_zh.md` /
`README_zh-CN.md` / `README-zh.md` / `README-zh-CN.md`，都没有再回退 `README.md`。
README 不会自动翻译：要中文介绍就单独提供中文文件。市场卡片的名称/描述不读 README，
仍来自 manifest 的 `nameI18n` / `descriptionI18n`。

**分类（`category`）**：单值、一层，写稳定英文 id，不写中文；用于插件管理器/市场按用途分组。
一个插件只能选一个“用户会去哪里找它”的主分类，跨类能力靠描述和搜索解决。

| id | 含义 | 典型插件 |
|---|---|---|
| `editing` | 编辑与写作 | 编辑工具栏、斜杠指令、章节折叠、边注 |
| `navigation` | 导航与查找 | 浮动大纲、日历 |
| `data` | 数据与任务 | Dataview、任务面板 |
| `files` | 文件与媒体 | 文件夹浏览、图床 |
| `visualization` | 可视化 | 局部图谱、思维导图 |
| `ai` | AI | AI 助手 |
| `appearance` | 外观与美化 | 改颜色、图标、背景、动效的插件（主题本身走主题市场） |
| `integration` | 集成与同步 | 外部服务、同步、发布、导入导出 |
| `fun` | 娱乐与养成 | 桌宠、游戏、环境音、趣味互动 |
| `other` | 其他 | 确实无法归类的兜底 |

规则：

- 内置插件和新提交的插件**必须且只能有一个**合法分类；旧插件缺失时归 `other`，不阻塞安装。
- 不要写 `all`（UI 状态）、`builtin`（来源）、`sidebar`（入口位置）——这些不是功能分类。
- 分类 id 由宿主翻译成界面语言；manifest 里不要写中文分类名，也不要加多选数组。

**图标（`icon`，可选）**：内置图标名或 Lucide kebab 名（如 `"sparkles"` / `"git-fork"`），
用于「设置 › 插件」的列表图标；缺省时第三方插件用索引里的 icon，内置插件回退名称首字母。
市场索引里的 icon（仓库内路径或 URL）优先，加载失败再回退首字母。

**main.js**

```js
module.exports = {
  async activate(ctx) {
    // 一个命令：在光标处插入日期
    ctx.ui.command({
      id: "insert-date",
      name: "插入今天日期",
      hotkey: "Mod-Shift-d",
      run: () => ctx.active.insert(new Date().toISOString().slice(0, 10)),
    });

    // 状态栏：实时字数（函数形式会在文档变化时自动重算）
    ctx.ui.statusBar({ text: (api) => `${api.active.text().length} 字符` });

    // 右侧栏面板
    ctx.ui.panel({
      id: "hello",
      name: "我的面板",
      icon: '<path d="M4 6h16M4 12h10"/>',
      render: async () => {
        const el = document.createElement("div");
        el.textContent = "你好，" + (ctx.active.path() ?? "未打开文档");
        return el;
      },
    });
  },
};
```

放进 `.obsidian/plugins/` 或任意目录，用 **设置 → 第三方插件 → 从本地文件夹安装** 选中即可
（桌面端会复制到插件目录）。

---

## API 全表

### `ctx.vault` — 文档仓库

| 方法 | 说明 |
|---|---|
| `list(options?)` | 列出所有 Markdown 文档 `FileInfo[]`；传 `{ workspaceId }` 按 id 取库 |
| `attachments(options?)` | 列出非 Markdown 文件（图片 / docx 等附件）`FileInfo[]`，附小写 `ext`；`options.workspaceId` 可指定工作区。可见集合由工作区后端决定（文件夹含图片+docx，Android 只有图片；PDF 与隐藏目录不在列）；懒加载桌面工作区会触发全盘扫描，不要频繁调用 |
| `read(path, options?)` / `write(path, text, options?)` | 读 / 写全文；可传 `{ workspaceId }`。打开中的文档（含后台标签）优先读写实时缓冲：`read` 返回未保存编辑，`write` 同步缓冲并立即保存，未打开才直接读写磁盘 |
| `process(path, fn, options?)` | （v1.30）按 `(workspaceId, path)` 串行的读-改-写：`fn(current)` 返回字符串则写回并保存，返回 null/undefined 不写；返回最终内容。写回需要 `vault:write` |
| `create(path, text?, options?)` | 不存在则创建（v1.30 支持 `{ workspaceId }`） |
| `mkdir(path, options?)` / `uniquePath(folder, name, options?)` | （v1.30）创建工作文件夹 / 生成不冲突路径（按 ` 2` / ` 3` 递增，保留给定扩展名，不强制 `.md`） |
| `exists(path, options?)` / `rename(from,to)` / `remove(path)` / `trash?(path)` | 存在性（v1.30 支持 `{ workspaceId }`）/ 重命名 / 永久删除 / 移到回收站（宿主支持时） |
| `resolveLink(ref, { source?, workspaceId? })` | （v1.30）解析 `[[短名]]` / 相对路径 / 库根路径为库内真实路径；包含已扫描的插件文件类型，解析不到返回 null |
| `resourceUrl(path, { workspaceId? })` | （v1.30）返回可用于 `<img>/<video>/<iframe>` 的 URL；宿主按 mtime/size 缓存并在变化时释放旧 blob URL，插件不要自行 revoke |
| `decodeDrag(dataTransfer)` | （v1.30）解析文件树内部拖拽（`application/x-morz-item`），返回 `{ path, name, isFolder, kind }[]` |
| `stat(path, options?)` | 文件状态 `{ mtime, size, readonly?, locked? }`；不存在返回 null。`readonly` 含内置只读与打开中的 frontmatter 锁定；`locked` 只对打开中的文档为 true（v1.20/v1.21） |
| `readBlob(path, options?)` / `writeBlob(path, blob, options?)` | 图片等二进制；可传 `{ workspaceId }`（v1.26）；桌面文件夹工作区返回的 Blob 会按扩展名带 MIME；`writeBlob` 自 v1.30 返回 `FileInfo` |
| `setFrontmatter(path, key, value)` | 改 frontmatter 顶层标量（`undefined` 删除）；打开中的文档会同步编辑器缓冲。数组/嵌套/块标量不支持，会抛错 |
| `on("create" \| "modify" \| "delete" \| "rename", cb)` | 文件事件，返回取消函数 |
| `search(query, { limit?, caseSensitive?, folder? })` | 全文搜索，返回命中与片段 |
| `renameWithLinks(from, to)` | 重命名并同步更新所有文档里的引用 |
| `snapshot()` | 全库文本快照 `Promise<Map<path, text>>`；3 秒 TTL + 文件事件自动失效，多个面板/代码块共享一次读盘 |
| `invalidateSnapshot()` | 主动作废快照（下次 `snapshot()` 重新读盘） |
| `findInFiles(paths, prefilter, options?)` | （v1.12）预筛含某字面量 / 正则的文件，返回 `{ files: [{ path, count }], engine }` |
| `editMany(request)` | （v1.12）按 hunk 批量改写多篇文档，返回每篇的反向 hunk；需要 `vault:write` |

#### 批量改写：`findInFiles` + `editMany`（v1.12）

「先扫全库、再精改一批」的工具（全局替换、批量整理）用这两个方法，不要自己逐篇
`read` + `write`——那样已打开的文档会被磁盘版覆盖，索引也会每篇刷新一次。

```ts
// 1) 预筛：只保证「不漏」。js 用于回退扫描；rust 是等价的 Rust 正则（大小写开关内联），
//    null 表示原生侧不认、只走 JS。返回候选文件 + 命中数，顺序稳定。
const { files } = await ctx.vault.findInFiles(paths, { js: /foo/gi, rust: "(?i)foo" });

// 2) 精确匹配由调用方做：逐篇读正文，算出每处 { from, to, insert } 和内容指纹
const edits = [];
for (const { path } of files) {
  const text = await ctx.vault.read(path);
  edits.push({ path, hash: fingerprint(text), hunks: locate(text) });
}

// 3) 一次提交。指纹不符的文件按当前正文重算；返回 null 表示跳过
const result = await ctx.vault.editMany({
  edits,
  replan: (path, current) => locate(current),
  userEvent: "input.morz.my-plugin",
  onProgress: (done, total) => showProgress(done, total),
});
```

- **坐标在「与磁盘一致的 raw 文本」上**（含 BOM / CRLF）。已打开的文档由宿主还原成 raw
  比对、再映射回编辑器缓冲，所以预览、写入、撤销三步用同一套坐标。
- 每篇先比对指纹：一致就直接用 hunk；不一致时调 `replan`（可异步），返回 `null` / 空数组
  = 这篇跳过；没传 `replan` 则指纹不符直接跳过。
- 宿主不碰的文件列在 `result.skipped`：`readonly`（`readonly: true` 或用户锁定）、
  `protected`（内置指南）、`conflict`（有未保存修改且磁盘上被别的程序改过）、`missing`、
  `error`。
- `signal` 中止后已写入的不回滚，`result.cancelled === true`。
- `result.applied[i].reverse` 是「替换后坐标里把新文本换回原文」的反向 hunk；撤销 = 把它
  当普通 hunk、指纹传 `afterHash` 再调一次。文件此后又改过的话指纹对不上，自然跳过。
- 写入前宿主会给文件历史留快照；整批正文合计超过 4M 字符时不留，撤销由调用方负责。

### `ctx.search` — 全库全文检索

宿主倒排索引（中文 bigram + 英文词），适合先查候选再按需读正文。返回 1-based 行号与命中片段：

```ts
const hits = await ctx.search.query("缓存 失效", { limit: 10, folder: "notes/" });
for (const hit of hits) {
  hit.path;   // 文档路径
  hit.line;   // 1-based；ctx.openFile 的 line 是 0-based
  hit.text;   // 命中行片段（约 200 字符）
  hit.title;  // 首个标题或文件名
  hit.score;
}
```

- 只查索引，不逐文件读盘；命中后宿主按候选文件读正文定位行号。
- `folder` 是路径前缀过滤；`limit` 默认 20，上限 100。
- 需要精确子串/大小写控制时用 `ctx.vault.search`；做知识库问答/检索增强时优先 `ctx.search`。

### `ctx.active` — 当前编辑器（安全的文本操作）

| 方法 | 说明 |
|---|---|
| `path()` | 当前文档路径，未打开为 `null` |
| `text()` / `setText(t)` | 全文读写 |
| `cursor()` | `{ line, ch, pos }` |
| `selection()` | `{ from, to, text, empty }` |
| `insert(text)` | 在光标处插入（有选区则替换） |
| `replaceSelection(text)` | 替换选区 |
| `replaceRange(from, to, insert)` | 替换指定偏移区间（大纲重排一类"整块移动"）。越界自动夹紧；单次 dispatch，Ctrl+Z 一步回退 |
| `headings()` | 当前文档的标题列表 `{ level, text, pos }[]`，大纲类插件用 |
| `scrollTo(pos)` | 跳转并滚动（不进导航历史） |
| `jumpTo(pos)` | 同 `scrollTo`，但进入页内导航历史；标题栏「后退」可回到跳转前的光标 |
| `scrollPos()` | 滚动视口顶部对应的文档位置 |
| `scrollProgress()` | 滚动进度 `0–1`；整篇一屏放下时为 `1` |
| `onScroll(cb)` | 滚动回调 `(topPos, progress)`，按帧合并 |
| `onChange(cb)` | 文档变化回调。一参 `cb(text)` 为防抖全文（旧行为）；**两参 `cb(text, change)` 启用 v1.17 逐事务事件**。返回取消函数 |
| `version()` | 当前文档版本（初始 0，每次成功事务 +1） |
| `applyChanges(changes, options?)` | 以单事务应用多个变更（坐标基于变更前文档），默认 `source: "remote"` |
| `onPathChange(cb)` | **当前文档切换**回调（参数为路径，无文档时 null）。跟随文档刷新的面板用它，别轮询 |
| `isDirty()` | 当前文档相对磁盘是否有未保存修改 |
| `saveAs(path?)` | 另存为：省略 `path` 弹宿主对话框，传工作区相对路径直接写；返回 `SaveResult` |
| `isReadOnly()` | 当前文档是否只读（内置帮助文档 / frontmatter `readonly: true`） |
| `save()` | 主动保存当前文档，`Promise<SaveResult>`（见下） |
| `onSave(cb)` | 保存成功回调（手动/自动保存都触发），返回取消函数 |

```js
// v1.15：:w 映射、停止插件前确认、保存状态展示
async function saveNow() {
  if (!ctx.active.isDirty()) return { ok: true };
  const result = await ctx.active.save();
  if (!result.ok) console.warn("保存失败", result.error);
  return result;
}

ctx.active.onSave(({ path, version, source }) => {
  // source: "manual" | "auto"；version 是实际落盘的文档版本
  status.set(`saved ${path} @ v${version}`);
});
```

`save()` 语义：

- 只有真正写盘成功才 `ok: true`；`version` 是**实际保存的那一版**，保存期间继续输入
  不会让这次结果误报成新版本（`isDirty()` 仍为 `true`）。
- untitled / 只读 / 锁定文档直接返回 `ok: false` 和明确 `error`，不会弹「另存为」。
- 保存失败（权限、磁盘、冲突取消）时 `isDirty()` 保持 `true`，`onSave` 不触发。
- 自动保存成功也广播 `onSave`，`source: "auto"`。
- `saveAs(path?)`：传工作区相对路径时写入并把当前标签绑到新路径；目标已存在会先弹
  覆盖确认（取消返回 `ok:false`，绑定不变）。省略时走宿主「另存为」对话框。成功返回实际
  `path/version`，取消返回 `ok:false`。
- `isReadOnly()`：只读文档不要调用 `save()`/`saveAs()`；宿主会拒绝并返回错误。

**增量同步与回声抑制（v1.17）**

```js
const off = ctx.active.onChange((text, change) => {
  if (change.source === "remote") return;   // 远端回灌，不要再回传
  for (const c of change.changes) {
    // c.from / c.to 基于**变更前**文档；一次 CM6 事务一个事件
    void nvimBufSetText(c.from, c.to, c.insert);
  }
});

// Neovim → 编辑器：远端文本写回，标 remote（插件自己的 onChange 可跳过）
ctx.active.applyChanges(
  [{ from: 10, to: 12, insert: "新" }],
  { source: "remote" },
);
```

- `changes` 坐标是变更前文档的 UTF-16 偏移，升序且不重叠；一次 CM6 事务产生一个事件，
  宿主不会把多个事务压成一个 `changes`。
- `version` 在回调前已经更新，回调里的 `ctx.active.version()` 与事件 `version` 一致。
- `source`：`user`（键入/删除）、`api`（`ctx.active.setText/insert/replaceRange`）、
  `remote`（跨栏同步、`applyChanges` 默认）、`undo` / `redo`、`unknown`。
- `userEvent` 是 CM6 原始标注（如 `input.type`、`delete.backward`）。
- **兼容开关在形参个数**：只声明一个参数（或写 `change = undefined` 默认参数）会走旧路径，
  停手约 160ms 收到全文；声明两个普通参数才启用逐事务事件，不会额外给大文档做逐键 toString。
- `applyChanges` 单次 dispatch、Ctrl+Z 一步回退；越界自动夹紧，重叠/降序抛错；
  `options.userEvent` 可覆盖默认的 `input.plugin.<source>`。

需要 CodeMirror 视图本体（装饰、keymap、lint）时，见下面的 `ctx.editor` 直控。

### `ctx.tabs` — 标签页

| 方法 | 说明 |
|---|---|
| `list()` | 打开的全部标签 `{ id, name, path, active, dirty }[]`；`id` 生命周期内稳定 |
| `active()` | 当前活动标签 |
| `activate(id)` / `close(id)` | 切换 / 关闭（关闭会走未保存确认） |
| `create(text?)` | 新建未命名文档并激活，返回 id |
| `onChange(cb)` | 标签增删/排序/路径/脏状态变化 |
| `onRename(cb)` | 文件重命名/移动（v1.20）：`{ tabId, oldPath, newPath, kind }`；目录改名会对每个受影响的打开标签各发一次 |

```js
const off = ctx.tabs.onRename(({ oldPath, newPath }) => rebindBuffer(oldPath, newPath));
```

> `saveAs()` 不是 rename：它只触发 `onChange`，路径从 `tabs.list()` 或
> `ctx.active.path()` 读取即可。

### `ctx.editor` — 编辑器直控

三个层次，按需取用：**受控高亮**（最简单）→ **内置命令**（复用格式工具栏的行为）→ **CM6 直控**（完整能力，需 `editor:direct` 权限）。

#### `highlight(spec)` — 受控文本高亮

只读的 `Decoration.mark`，不替换文本、不改变行高：

```js
const off = ctx.editor.highlight({
  pattern: "TODO",
  matchCase: false,
  className: "my-keyword-highlight",
  maxMatches: 500,
});
ctx.active.onChange(() => off.refresh());
off(); // 移除
```

- `pattern` 默认按字面量匹配；`regex: true` 时按正则；
- `wholeWord` / `matchCase` / `maxMatches` 可选；
- 需要 `editor:highlight` 权限；
- 样式由插件自己注入 CSS，宿主只设置 class / 受限文本样式；
- 只扫描当前视口，长文档不会全量扫描。

#### `runCommand(name, ...args)` — 复用内置格式命令

与格式工具栏/快捷键走同一条路，单次 dispatch、一步撤销。需要 `editor:insert` 权限。

```js
ctx.editor.runCommand("toggleFormat", "strong");   // 加粗当前选区
ctx.editor.runCommand("setHeading", 2);            // 当前行为二级标题
ctx.editor.runCommand("insertTable", 3, 4);        // 3 行 4 列表格
```

可用命令名（参数宽松校验，传错回退默认值 / 返回 `false`）：

| 命令 | 参数 | 说明 |
|---|---|---|
| `setHeading` | `level: 1–6` | 标题级别 |
| `shiftHeading` | `-1 \| 1` | 降/升一级 |
| `toggleFormat` | `"strong" \| "emphasis" \| "underline" \| "code" \| "strike" \| "highlight" \| "superscript" \| "subscript" \| "inlineMath" \| "comment" \| "kbd"` | 切换行内格式 |
| `applyHighlight` / `removeHighlight` | emoji? | 荧光笔 |
| `clearFormat` | — | 清除行内格式 |
| `insertLink` | — | 插入 Markdown 外链 |
| `insertWikilink` | — | 插入内部链接 `[[…]]` |
| `toggleQuote` / `toggleTask` | — | 引用 / 任务列表 |
| `toggleList` | `"bullet" \| "ordered" \| "task"` | 列表类型 |
| `indentList` | `-1 \| 1` | 列表缩进 |
| `setTaskStatus` | `boolean` | 勾选状态 |
| `insertCodeFence` / `insertMathBlock` / `insertHorizontalRule` / `insertToc` / `insertFrontMatter` / `insertFootnote` / `insertLinkReference` | — | 插入块 |
| `insertTable` | `rows?, columns?` | 表格 |
| `insertCallout` | `kind` | Callout 块 |
| `combineGallery` | — | 合并画廊块 |

#### `view()` / `cm` / `registerExtension()` — CodeMirror 6 直控

需要 `editor:direct` 权限（manifest 不声明 `permissions` 时视为允许全部）。

```js
const { ViewPlugin, Decoration, RangeSetBuilder } = ctx.editor.cm;

// 以 !! 开头的行整行高亮
const marker = Decoration.line({ class: "my-marker" });
const build = (view) => {
  const builder = new RangeSetBuilder();
  for (let i = 1; i <= view.state.doc.lines; i++) {
    const line = view.state.doc.line(i);
    if (line.text.startsWith("!!")) builder.add(line.from, line.from, marker);
  }
  return builder.finish();
};
const off = ctx.editor.registerExtension(ViewPlugin.fromClass(class {
  constructor(view) { this.decorations = build(view); }
  update(u) { if (u.docChanged) this.decorations = build(u.view); }
}, { decorations: p => p.decorations }));

// 直控视图实例（不要缓存：关文档后视图销毁）
const view = ctx.editor.view();      // EditorView | null
view.dispatch({ /* … */ });          // CodeMirror 6 官方 API
```

- `ctx.editor.cm`：CodeMirror 6 运行时构造器（`ViewPlugin` / `Decoration` / `WidgetType` / `keymap` / `MatchDecorator` / `EditorSelection` / `EditorState` / `StateField` / `StateEffect` / `Compartment` / `RangeSetBuilder`，v1.3 的折叠族 `foldService` / `codeFolding` / `foldGutter` / `foldEffect` / `unfoldEffect` / `foldedRanges` / `foldable` / `foldKeymap`，以及 v1.27 的 `Prec` / `Facet` / `showTooltip` / `syntaxTree`）。插件环境没有 `require`，从这里取；都是与编辑器同一份模块实例，扩展身份才会被识别；写 TS 时 `npm i -D @codemirror/view @codemirror/state @codemirror/language` 只为拿类型。
- **折叠约束（v1.3）**：编辑器已内置 `codeFolding()`（列表折叠），插件**不要重复安装**；`foldService` 回调在 CM 事务内部执行，必须 try/catch 并在异常时返回 `null`——向外抛会触发编辑器 state 重建（撤销历史丢失）；折叠范围不进入行内装饰的 atomic 体系，光标/选区进入隐藏区的行为属自负区。`foldGutter` 会改变正文左侧布局，只在确实需要 gutter UI 时安装。遍历 `foldedRanges(state)` 等 RangeSet 请用 `.between(from, to, cb)` 回调（与宿主核心一致）；`iter()` 游标与 `for...of` 在打包产物上不可靠，不要用。
- `registerExtension(ext)`：扩展在独立 compartment 中运行，停用插件或调用返回的取消函数时**整组移除**。装载/重配置失败会被捕获，但扩展**运行期**回调抛错无法隔离（见下方「失败隔离」）——请自行 try/catch。文档未打开时自动暂存，打开后生效。
- **稳定性承诺**：`view()` 与 `cm` 里的对象遵循 CodeMirror 6 官方 API 稳定性（[codemirror.net/docs/ref](https://codemirror.net/docs/ref/)）；Morz 内部对象（`MarkdownEditor` 实例、私有 state field、`.md-*` 类名细节）**不承诺**。
- **自负区**：用 `view.dispatch` 直接改渲染结构（块替换/隐藏行）能力上可行，但会破坏所见即所得映射与撤销语义，宿主不做兼容保证——发布前用真实文档自查导出/双链/撤销。文本修改优先 `ctx.active`，只读高亮优先 `highlight()`。
- 大文档的装饰请按 `view.visibleRanges` 计算，不要整篇扫描。

> **快捷键冲突（v1.18 行为说明）**：用户在「设置 › 快捷键」里**删除**某个宿主快捷键后，
> 该组合不再被宿主捕获（`defaultPrevented` 为 false），插件可以在 `keydown` 里接手；
> 如果只是**改绑**到别的键，宿主会继续吞掉旧默认键（事件不会到达插件），避免误触旧命令。
> 插件仍应先判断 `event.defaultPrevented`，并在自己处理时 `preventDefault()`。

#### `visibleViews()` / `focusedView()` / `onViewsChange()` — 多分屏（v1.16）

需要 `editor:direct` 权限。回答三个问题：**现在有几个可见编辑器、各自是哪篇文档、焦点在哪。**

```js
const snapshot = ctx.editor.visibleViews();
// [{ id, view, path, mode, focused, paneId }, ...]

const focused = ctx.editor.focusedView(); // EditorView | null

const off = ctx.editor.onViewsChange(change => {
  switch (change.type) {
    case "added":   /* change.view：新可见的 EditorView */ break;
    case "removed": /* change.viewId：已销毁/隐藏，不要再用旧 view */ break;
    case "focused": /* change.viewId：焦点移到该 view */ break;
    case "mode":    /* change.viewId + change.mode */ break;
  }
});
```

语义：

- 只返回**当前可见**的编辑器：单栏最多 1 个，分屏最多 2 个；后台标签页不返回，
  被插件视图/附件预览占用的栏也不返回。
- `id` 在 view 生命周期内稳定；同一文档开在左右两栏是**两个不同 id**。标签切走或分屏
  合并后 id 作废，重新可见会拿到新 id——不要用 path 代替 id。
- `path` 是工作区相对路径；未命名文档/系统单文件为 `null`。
- `mode` 按栏计算：`source` / `live` / `reading` / `outline`（阅读模式是全局的，
  两栏会同时是 `reading`）。插件视图/附件没有编辑器，不会出现在清单里。
- `focused` 同一时刻最多一个 true；`focusedView()` 与它一致。焦点不在编辑器
  （插件视图/附件/弹窗）时为 `null`。
- 事件按帧合并，不补发历史；订阅后先调用 `visibleViews()` 取基线。
- 标签切换按 **removed → added** 顺序发出；分屏新增先 `added` 再 `focused`。
- 事件合并只保证最终状态不丢，不保证每个中间状态都有一帧。

Neovim 一类“每栏独立 buffer/cursor”的集成：

```js
const attached = new Map(); // viewId -> 该 view 的远端状态
const sync = () => {
  const now = new Set(ctx.editor.visibleViews().map(v => v.id));
  for (const id of attached.keys()) if (!now.has(id)) { attached.get(id).detach(); attached.delete(id); }
  for (const view of ctx.editor.visibleViews()) {
    if (!attached.has(view.id)) attached.set(view.id, attach(view));
    attached.get(view.id).setMode(view.mode);
  }
};
sync();
ctx.editor.onViewsChange(sync);
```

上面的接口只读；需要操作分屏时见下一节。插件视图仍然不能注册成某一栏，
界面走 `ctx.views`；右侧栏/状态栏走 `ctx.ui`。

#### `layout()` / `openInPane()` / `focusPane()` / `closePane()` — 分屏控制（v1.24）

最多两栏（`pane-0` 主栏 / `pane-1` 副栏），不开放方向、比例或 pane 数量：

```js
ctx.editor.layout();
// { split: false, orientation: "horizontal", ratio: 0.5, activePane: "pane-0" }

// 在副栏打开当前文档副本（未分屏时自动按当前方向分屏）
await ctx.editor.openInPane("pane-1", null);

// 在副栏打开指定工作区文档；focus:false = 只挂过去，不切走焦点
await ctx.editor.openInPane("pane-1", "notes/today.md", { focus: false });

ctx.editor.focusPane("pane-0");   // true/false
ctx.editor.closePane("pane-1");   // 只支持副栏；合并后保留当前聚焦文档
```

- 需要 `editor:direct`；
- `openInPane` 的 `path` 是当前工作区相对路径，`null` = 当前文档副本；
- 窗口太窄（<760px）或移动端不能创建分屏，返回 `false`；
- 分屏创建时仍会聚焦新栏（即使传了 `focus:false`），因为宿主需要实例化第二个编辑器；
- 方向/比例是用户布局偏好，插件只能读，不能改。

### `ctx.meta` — 元数据

| 方法 | 说明 |
|---|---|
| `headings(path)` | `{ level, text, pos }[]` |
| `outgoing(path)` | 本文档引用了谁 `{ path, resolved, count }[]` |
| `backlinks(path)` | 谁引用了本文档 |
| `graph({ from?, depth? })` | 链接图 `{ nodes, edges }`。不传 `from` 返回全库；传了从该文档做**无向** BFS（出链和反链都算一跳），`depth` 默认 1 |
| `index({ tag?, folder?, frontmatter? })` | 按条件筛选文档，返回 `FileInfo[]`；多条件是「且」 |
| `pages({ folder? })` | 整库页面元数据：`frontmatter`、`heading`、`tags`、`inlineFields`、`tasks`。走宿主的增量索引，**不读正文** |

**做关系图 / 按标签列文档**，不必自己遍历整个仓库：

```js
// 局部图谱：当前文档 ±1 跳
const { nodes, edges } = await ctx.meta.graph({ from: ctx.active.path(), depth: 1 });

// 带某个标签的所有草稿
const drafts = await ctx.meta.index({
  tag: "项目",
  folder: "notes/2026",
  frontmatter: { status: "draft" },
});
```

`graph` 的 `edges` 里 `count` 是同一对文档之间的引用次数；`index` 返回的
`FileInfo` 与 `ctx.vault.list()` 同形，可直接复用同一套渲染。

**做 Dataview 类聚合**用 `pages()`，不要遍历 `vault.snapshot()` 自己解析：

```js
const pages = await ctx.meta.pages();
const doing = pages.filter(p => p.frontmatter.status === "doing");
const overdue = pages.flatMap(p => p.tasks
  .filter(t => t.state !== "done" && t.deadline)
  .map(t => ({ path: p.path, ...t })));
```

只要路径/目录/标签/时间时用 `pages({ light: true })`：跳过 tasks/lists/出入链等
重字段，适合图谱类场景；只要任务时用更轻的 `tasks()`（Dataview TASK 语义）：

不构造 frontmatter/标签等完整页面元数据，大库上聚合任务的开销最小——内置任务面板就用它：

```js
const tasks = await ctx.meta.tasks({ folder: "notes" });
const open = tasks.filter(t => t.state !== "done");
```

文件改动后宿主只重解析变化的那篇，下一次 `pages()` / `tasks()` 直接返回新值。

插件激活通常早于首次全量索引，聚合视图如果只在激活时取一次数，会一直停在空结果。
用 `onChange()` 订阅索引更新（冷启动全量解析也走这里），重取并重绘：

```js
// 状态栏/面板：索引每次增量更新后重扫并重绘
ctx.lifecycle.add(ctx.meta.onChange(() => {
  store.invalidate();
  statusHandle.refresh();
}));
```

### `ctx.services` — 获取其他插件的能力

SDK 不把每个内置插件都硬编码成 `ctx.xxx`，而是用服务注册表：提供方启用时注册，
停用/卸载自动移除；消费方按 id 获取。

内置 Dataview 发布 `morz.dataview`（`DataviewService`）：

```js
const dv = ctx.services.get("morz.dataview");
if (!dv) throw new Error("请先启用 Dataview");
const result = await dv.api.query(`
  TABLE date, count
  FROM "notes/diary"
`);
for (const row of result.rows) {
  row.file.path;   // 文件
  row.page.date;   // frontmatter / 行内字段 / file.*
}
```

- 服务 id 规则：等于提供方插件 id，或以 `<pluginId>:` 开头；不能冒名提供 `morz.*`。
- `ctx.services.list()` 列出当前可用服务；`onChange(id, available)` 跟随内置插件启停。
- 插件也可以 `ctx.services.provide("my.plugin:search", api)` 暴露自己的服务（生命周期自动回收）。
- `row.page` 与 Dataview 代码块页面上下文一致。

### `ctx.wordSegmenter` — 词边界 / 中文分词（v1.25）

宿主默认用浏览器内置 `Intl.Segmenter`（零依赖）取中文词边界，供 Ctrl+B/I/K 格式化、
Ctrl+方向键按词移动、双击选词使用。插件可以注册更准的同步分词器覆盖它，适合把
`jieba-wasm` / `segmentit` 之类的词典按需装成独立插件，而主包不增加体积。

| 方法 | 说明 |
|---|---|
| `register(provider)` | 注册 `{ segment(text) }`；返回注销函数。后注册的优先；插件停用自动注销并回退内置分词。需要 `editor:word-segmenter` 权限 |

`segment(text)` 必须**同步**返回该段文本内所有词区间（按 `from` 升序、互不重叠；
空白和标点可省略；偏移是该参数文本内的 UTF-16 偏移）。需要异步加载 WASM/词典时，
在初始化完成后再调用 `register`，未就绪期间宿主自动用内置分词：

```js
module.exports = {
  async activate(ctx) {
    const segmenter = await createMySegmenter(); // 加载词典 / 初始化 jieba-wasm
    ctx.wordSegmenter?.register({
      segment(text) {
        const out = [];
        let offset = 0;
        for (const word of segmenter.cut(text)) {
          if (/[\p{L}\p{N}_]/u.test(word)) out.push({ from: offset, to: offset + word.length });
          offset += word.length;
        }
        return out;
      },
    });
  },
};
```

内置分词在遇到连续单字汉字段时会两两合并（例如把 ICU 切开的「图|标」合回「图标」）；
插件可以完全替换这套边界。示例见 `sdk-examples/word-segmenter/`。

### `ctx.links` — 插件链接（v1.27）

接收外部程序 / 浏览器唤起 Morz 时发来的 `morz://plugin/<本插件 id>?…` 链接
（例如账号登录完成后的回调参数）。不需要新增权限；旧宿主没有该能力时
`ctx.links` 为 `undefined`，使用前先判断。

| 方法 | 说明 |
|---|---|
| `on(cb)` | 注册 `(params: Record<string, string>) => void` 回调；返回取消订阅函数，插件停用/卸载时自动取消 |

```js
if (ctx.links) {
  ctx.links.on((params) => {
    // 参数来自外部，必须自行校验 state 等字段；不要假设它可信
    if (params.error === "access_denied") return handleCancel(params.state);
    if (params.app_code) return finishLogin(params.app_code, params.state);
  });
}
```

语义与边界：

- **只投递给对应插件**：订阅键来自宿主 manifest 的 `id`，别的插件收不到，也不能代收。
- **先存后发**：Morz 被链接唤起时插件可能还没启动。宿主先暂存**最近一条**（新链接
  覆盖旧链接），等插件注册回调后只交一次；**60 秒**内有效，过期丢弃（一次性授权码
  60 秒失效）。
- **不校验参数**：查询字符串按原名/原值透传（重复键取最后一个）；`state`、授权码等
  由插件自己核对。
- **不写日志**：宿主不会把链接参数写入控制台或日志。
- **不受「允许 `morz://` 链接写入」开关限制**：只转交参数，不改笔记。
- **未安装 / 已停用**：宿主用 toast 提示用户，不会静默丢弃。
- 回调抛错由宿主捕获并记到控制台（只含插件 id，不含参数），不影响其他回调。
- 回调里的 `params` 是独立副本，修改不会影响其他订阅者。

### `ctx.ai` — 统一 AI 接口（v1.28）

宿主把「设置 › AI 与智能体 › AI 助手」的 provider 配置（PKMer 登录 / 手动
OpenAI 兼容地址、模型、密钥、温度）统一暴露给插件。插件不用重复存 Key，也不会
拿到 Key 原文；请求由宿主发出，密钥只在宿主侧使用。

需要 `permissions: ["ai"]`（manifest 不写 `permissions` 时视为全部允许）；旧宿主
必须显式声明 `permissions: ["ai"]`（省略或留空不会授权）。通过 `ctx.ai` 和 `ctx.services.get("morz.ai")` 使用 PKMer 时，每个任务都需要用户确认；调用方由宿主绑定，用量仅在本机保留最近 50 条请求记录。没有该能力时 `ctx.ai` 为 `undefined`，使用前先判断。AI 助手插件停用时
`status()` 返回 `state: "disabled"`，`complete()/run()` 会拒绝；未配置 provider
时返回 `state: "unconfigured"` 并给出可行动提示。

| 方法 | 说明 |
|---|---|
| `status()` | 返回 `{ available, state, provider?, label?, model?, message? }`；`state` 为 `"ready" \| "disabled" \| "unconfigured"` |
| `tools()` | 返回宿主内置、可直接复用的只读工具元信息 `AiToolInfo[]`：`search_notes` / `read_note` / `list_notes` / `query_tasks` / `get_note_meta` / `get_active_note` / `get_vault_stats`（name、description、parameters、source: "host"） |
| `complete(request)` | 发一轮 chat/completions（支持 system、多轮 messages、流式回调、`tools` 原始声明）；返回 `{ text, toolCalls, usage?, finishReason?, toolsUnsupported? }`，**不执行** toolCalls |
| `run(request)` | 宿主托管工具循环：插件提供 `tools`（含 `execute`）、可选 `hostTools` 名单与自己的 system prompt；宿主负责请求模型、执行工具、回传 tool 结果、循环保护与步数上限，返回最终文本、完整 messages、toolCalls 记录与累计 usage |

```js
// manifest: { ..., "permissions": ["ai"] }

const status = await ctx.ai.status();
if (!status.available) {
  ctx.ui.notice(status.message ?? "AI 未配置", { kind: "info" });
  return;
}

// 一次性补全/流式（等价于直接调用配置好的 API 渠道）
const reply = await ctx.ai.complete({
  system: "你是笔记标题助手，只输出标题。",
  messages: [{ role: "user", content: ctx.active.text().slice(0, 2000) }],
  onText: delta => { /* 自己渲染流式 */ },
});

// 工具循环：插件自己定义工具与提示词，宿主统一配置模型
const result = await ctx.ai.run({
  system: "先查笔记，再回答。",
  messages: [{ role: "user", content: "缓存策略是什么？" }],
  hostTools: ["search_notes", "read_note"], // 复用宿主内置只读工具
  tools: [{
    name: "find_notes",
    description: "按关键词查笔记",
    parameters: {
      type: "object",
      properties: { query: { type: "string" } },
      required: ["query"],
    },
    async execute(input) {
      const hits = await ctx.search.query(input.query, { limit: 5 });
      return { content: hits.map(hit => `${hit.path}: ${hit.text}`).join("\n") };
    },
  }],
  maxSteps: 4,
  onToolCall: call => { /* 可选：显示工具执行中（call.source 为 plugin / host） */ },
  onToolResult: (call, result) => { /* 可选：显示工具结果 */ },
});
ctx.ui.notice(result.text, { kind: "info" });
```

宿主内置工具清单可用 `ctx.ai.tools()` 查询（返回 name / description / parameters / source）；
目前只有只读工具：`search_notes`、`read_note`、`list_notes`、`query_tasks`、`get_note_meta`、
`get_active_note`、`get_vault_stats`。插件自己的工具与 `hostTools` 在 `run()` 中合并发送，
同名冲突或未知 hostTools 名称会报错；执行结果里的 `toolCalls[].source` 标明来源。
内置写工具（create/append/edit/replace/rename/列表转任务）、AI 记忆与 `ask_user` 不暴露给插件：要写笔记请
在自己的工具里调用 `ctx.vault` / `ctx.active` 并自行处理审批与冲突。

语义与边界：

- **prompt 和工具归插件**：`run()` 只发送插件给的 `system` / `messages` / `tools`
  与显式请求的 `hostTools`；不会自动注入 AI 助手的默认提示词、`.morz/ai-memory`
  记忆、全库检索/写笔记工具或写审批卡。插件要查库可以复用 `hostTools`，也可以
  在自己的工具里调用 `ctx.vault` / `ctx.search` 等接口。
- **工具执行**：`tools[].execute(input, { signal, callId })` 可返回字符串或
  `{ content, isError? }`；抛错会作为错误结果回给模型（连续失败 4 次触发保护）。
  `readOnly` 默认 `true`，同参数重复只读调用会先警告再停止；会写数据的工具请
  显式设 `readOnly: false`。
- **工具循环**：`maxSteps` 1–12，缺省用 AI 助手设置里的「工具调用上限」；返回
  `maxSteps: true` 时 `messages` 已包含工具结果，可继续下一轮。`loopStop` 为
  `"repeated_read" \| "repeated_failure"`。
- **流式与取消**：`stream` 默认 `true`；`onText` 收文本增量，`onEvent` 收原始
  流事件（含 reasoning / tool_calls 增量 / usage / finish_reason）；`signal` 传入
  `ctx.lifecycle.signal` 或自定义 AbortSignal，插件停用时自动中止。`run()` 被中止
  返回 `stopped: true`（已生成部分保留在 `messages` 中）。
- **密钥隔离**：`status()` 只返回 provider 类型、显示名、模型名；不返回 API Key
  或 PKMer token。插件只使用宿主发出的请求通道，不能借 `ctx.ai` 读取密钥。
- **错误**：未配置/鉴权/网络错误会以可读的 `Error` 抛出（复用 AI 助手的错误映射）；
  `complete()` 的 `toolCalls` 只是模型返回的原始调用，需要插件自己执行。
- **返回的 `messages`**：`run()` 返回不含 system 的完整对话，可直接作为下一轮
  `messages` 继续对话；`usage` 为本次工具循环内所有模型请求的累计值。

### `ctx.images` — 图床与图片处理

核心负责"图片存到本地"（assets 目录 / data URI，设置里可选）。
插件可以注册**上传器**接管：插入图片时宿主先问上传器，返回 URL 就用 URL，
返回 `null`（或抛错）就回退本地保存。需要压缩已有图片时用 `compress`。

| 方法 | 说明 |
|---|---|
| `registerUploader({ id, name, upload })` | 返回取消函数；后注册的优先 |
| `listUploaders()` | 当前注册的上传器 |
| `compress(blob, options?)` | （v1.26）压缩/缩放图片，返回 `Blob`。选项 `{ type?: "auto" \| "image/webp" \| "image/jpeg" \| "image/png"; quality?: number; maxEdge?: number }`；默认 auto（WebP 优先）、质量 0.82、不缩放 |

```js
ctx.images.registerUploader({
  id: "my-cdn",
  name: "我的图床",
  async upload(file, { name, docPath }) {
    const form = new FormData();
    form.append("file", file, name);
    const res = await fetch("https://cdn.example.com/upload", { method: "POST", body: form });
    if (!res.ok) return null;          // 失败必须返回 null，别抛
    return (await res.json()).url;     // 返回 URL 就写进 Markdown
  },
});

// 压缩库内图片（例如设为壁纸/上传前）：读图时显式带上来源工作区
const raw = await ctx.vault.readBlob("assets/photo.png", { workspaceId: target.workspaceId });
const small = raw ? await ctx.images.compress(raw, { maxEdge: 2560, quality: 0.82 }) : null;
```

**约定**：上传失败一定要返回 `null`，不要抛异常——宿主会回退本地保存，
否则用户会以为图片没插进去。完整的图床上传器可以看 [morz-image-host](https://github.com/cumany/morz-image-host)。

`compress` 的边界：

- SVG（矢量）、GIF / APNG（动画会被压成静帧）、HEIC / HEIF（解码不保证）原样返回；
- 解码/编码失败、未缩放且结果没有比原图小至少 15% 时也返回原 Blob，不抛错；
- `quality` 夹到 0.4–0.98，PNG 忽略质量参数；JPEG 透明区域铺白底；
- 指定 `type: "image/webp"` 但当前环境不支持 WebP 编码时返回原图（不会悄悄换格式）；
- 传 `File` 返回 `File`（保留文件名并更新扩展名）；传普通 `Blob` 返回 `Blob`；
- 显式输入非 `Blob` 会抛 `TypeError`。

### `ctx.daily` — 每日笔记

配置（目录 / 文件名格式 / 模板）跟随宿主设置，插件不用自己拼路径，
也就不会和用户的日记设置对不上。

| 方法 | 说明 |
|---|---|
| `open(date?, { confirmCreate? })` | 打开该日期的笔记（不存在则按模板创建），返回路径。默认今天 |
| `path(date?)` | 只算路径，不创建文件 |
| `calendarOptions()` | 日历插件的显示偏好 `{ weekStart, showWeekNumbers, showLunar? }`——做日历类 UI 时跟随用户设置 |

```js
// 日历插件里点一个格子
await ctx.daily.open(new Date(2026, 10, 20));
```

### `ctx.ui` — 界面

| 方法 | 说明 |
|---|---|
| `command({ id, name, hotkey?, enabled?, visible?, run })` | 注册命令；`enabled()` 返回 false 时命令面板隐藏且热键/执行被拒绝，`visible()` 只控制命令面板显示（v1.30） |
| `panel({ id, name, icon, render })` | 右侧栏面板。**默认不显示**（UI 克制）：用户在右栏空白处右键勾选后才挂载，勾选状态随布局持久化。自动附带一个打开命令 |
| `openPanel(id)` | 打开本插件注册的面板（状态栏条目点击、命令跳转） |
| `statusBar({ id?, text, title?, onClick? })` | 状态栏条目，返回可刷新句柄。**默认显示**，用户可在状态栏右键「插件状态项」逐个隐藏；同一插件注册多个状态项时务必声明稳定的 `id`，显隐按它记忆 |
| `ribbon({ title, icon, onClick })` | 图标按钮（v1 渲染在状态栏；与状态项同规则：默认显示，可在状态栏右键隐藏）。`icon` 接受内置/Lucide 图标名（如 `"layout-dashboard"`）或原始 SVG 片段 |
| `icons` | （v1.30）宿主图标目录：`icons.list()` 列出 `{ name, source: "builtin" \| "lucide" }[]`（内置在前、Lucide 按名称排序）；`icons.render(name, size?)` 返回统一风格的图标元素，未知名称返回 `null` |
| `notice(msg, { kind, timeout })` | 右上角提示；`kind` 支持 `info` / `success` / `warning` / `error`（v1.20） |
| `input(options)` | 单行输入框（v1.23）：`{ title, message?, placeholder?, value?, password?, validate? }` → `Promise<string \\| null>`；校验失败会带着错误文案重开 |
| `confirm(options)` | 确认框（v1.23）：`{ title, message?, confirmLabel?, cancelLabel?, danger? }` → `Promise<boolean>` |
| `combobox(options)` | 主题内模糊组合框（v1.24）：输入框 + 候选浮层（模糊过滤、命中高亮、方向键 / Enter / Esc、多值分隔符）；返回 `{ element, getValue, setValue, focus, close, destroy }`，插件停用自动销毁 |
| `quickPick(options)` | 快速选择面板（v1.18）：复用命令面板的输入框、模糊搜索与键盘，候选由插件提供。返回 `{ close }`；插件停用自动关闭 |
| `matchesShortcut(eventOrKey)` | 判断按键是否被宿主/其它插件占用（v1.19）：传 `KeyboardEvent` 或 `"Mod-d"`，返回 boolean |
| `menu({ label, icon?, when?, enabled?, run })` | 编辑器右键菜单项。**一律收进「插件」二级子菜单**（所有插件同规则，主菜单不随插件数量膨胀）；`when: "editor-selection"` 只在有选区时出现；`enabled(pos)` 按右键位置决定是否显示；`run(pos)` 收到右键文档偏移；`icon` 用内置图标名或 Lucide 名，缺省用通用命令图标 |
| `decorateFileTree({ id?, decorate(entry) })` | 原生文件树装饰（图标 / 徽标 / 颜色 / 提示），返回 `{ refresh }` 句柄。provider 每个可视行调用一次，**必须同步、O(1)**；宿主 catch 异常并降级 |
| `fileTreeMenu({ label, icon?, when?, enabled?, run })` | 文件树右键菜单项，收进「插件」二级菜单；`when` 默认 `any`，可选 `file` / `folder` / `background`；`run(ctx)` 收到 `{ workspaceId, path, name, kind }` |
| `searchReplace(bridge)` | 侧栏搜索面板的替换桥（v1.13）：替换开关、替换行与撤销历史都由宿主渲染，扫描 / 写入由插件完成。插件停用自动撤销注册 |
| `floating(spec)` | 浮动卡（宿主管拖动/位置/折叠）：`render()` 给内容，返回 `{ show/hide/toggle/collapse/refresh/destroy }` 句柄，停用时自动销毁。默认挂编辑区；`scope: "app"` 挂整窗浮层（可拖到侧栏 / 状态栏 / 窗口底部，需要支持该字段的宿主） |
| `floatingHost` | 编辑面板容器元素：贴边 UI 挂这里，随编辑器显隐 |
| `viewMode()` | 当前视图状态 `{ reading, focus }`（v1.8） |
| `setViewMode({ reading?, focus? })` | 进入/退出阅读或专注模式；只改这两个宿主状态（v1.8） |
| `onViewModeChange(cb)` | 订阅阅读/专注变化，宿主快捷键、菜单和插件调用都会触发；返回取消函数（v1.8） |
| `copy(text)` | 写剪贴板 |
| `revealInFileTree(path, { workspaceId? }?)` | （v1.30）在原生文件树中展开并定位文件；文件不在当前工作区时可指定 `workspaceId`，返回是否受理 |
| `dropTarget(element, options)` | （v1.30）把 DOM 元素注册为插件投放目标，统一接收文件树条目 / 系统文件 / 文本；桌面原生拖放与文件树指针拖拽也按坐标路由进来。返回取消函数 |
| `startDrag(pointerEvent, payload, options?)` | （v1.30）用指针事件发起宿主管理的拖拽（`tree` / `text`），可落到插件投放目标、编辑器（插入文本/链接）或文件树（复制/移动）；`tree` 载荷需要 `vault:write` |

> 兼容旧工具栏插件：`ctx.editor.runCommand("view.readingMode")` / `"view.focus"`
> 会转给宿主对应的视图命令（声明 `views` 或 `editor:insert` 任一即可），不需要改代码；
> 新插件请直接用 `ctx.ui.setViewMode()`，以便读取和同步按钮状态。

> 原生右键：宿主默认屏蔽非文本区域的浏览器菜单（输入框/contenteditable/CodeMirror 除外）。
> 插件的自定义视图如果需要系统菜单，给容器加 `data-native-context-menu`；否则请自己
> `preventDefault` 并提供插件菜单。

除 `notice`/`copy` 外的注册方法都返回 **取消函数**，停用时宿主自动调用。

#### `dropTarget / startDrag` — 统一拖放（v1.30）

插件视图（画布 / 看板 / 白板等）在三个平台都接收三类拖入：文件树条目、系统拖入的文件、文本。
`ctx.ui.dropTarget(element, options)` 注册投放区，返回取消函数（停用插件自动注销）：

```js
const off = ctx.ui.dropTarget(canvasEl, {
  accepts: ["tree", "files", "text"],           // 缺省全部；不接受时交还宿主默认落点
  onDragOver(event) {
    event.dropEffect = event.ctrlKey ? "copy" : "move";
  },
  onDragLeave() { canvasEl.classList.remove("is-drop"); },
  async onDrop(event) {
    if (event.payload.kind === "tree") {
      // 文件树条目：结构同 ctx.vault.decodeDrag
      for (const item of event.payload.items) addCardFromVault(item.path, { x: event.x, y: event.y });
    } else if (event.payload.kind === "files") {
      // 系统文件：浏览器端来自 File，桌面端来自原生拖放的绝对路径
      for (const file of event.payload.files) {
        const blob = await file.read();            // Promise<Blob>
        const f = await file.file();               // Promise<File>（带文件名与 MIME）
        const path = file.path;                    // 桌面端绝对路径；浏览器端 undefined
        await addImageCard(f, { path, name: file.name });
      }
    } else {
      addTextCard(event.payload.text, { x: event.x, y: event.y });
    }
  },
});
```

事件字段：`payload`、`x/y`（视口 CSS 像素，同 `clientX/clientY`）、修饰键
`ctrlKey/metaKey/shiftKey/altKey`、可写的 `dropEffect`（`copy` / `move` / `link` / `none`，默认 `copy`）
和 `preventDefault()`。`onDrop` 可以返回 Promise，错误由宿主隔离。

载荷：

| `payload.kind` | 字段 | 说明 |
|---|---|---|
| `tree` | `items: { path, name, isFolder, kind }[]` | 文件树内部条目；浏览器 over 阶段也能通过宿主拖拽会话拿到完整条目 |
| `files` | `files: DropFile[]` | 外部文件；每项含 `name`、`path?`（桌面绝对路径）、`isDirectory?`、`type?`、`size?`、`read(): Promise<Blob>`、`file(): Promise<File>`。浏览器端文件名/内容通常只在 drop 阶段可读（HTML5 DnD 限制） |
| `text` | `text`、`html?` | 浏览器端文本/HTML 拖入；桌面壳原生拖放只提供文件路径 |

- 浏览器/PWA/Android：使用 DOM 拖放；命中投放区时宿主阻止默认行为，并且不再执行宿主自己的
  文件导入、分屏或插链接落点。
- Tauri 桌面壳：`dragDropEnabled` 会拦截 WebView2 的 HTML5 拖放，宿主改为把原生
  `onDragDropEvent` 的路径与坐标按 `elementFromPoint` 路由到投放区，`read()` / `file()`
  由宿主读盘；文件树拖拽（指针实现）同样按坐标路由。因此同一份插件代码在桌面端也能用。
- 只需要读取经典 `DataTransfer` 的旧写法仍可用 `ctx.vault.decodeDrag(dataTransfer)`。

`ctx.ui.startDrag(pointerEvent, payload, options?)` 让插件发起拖拽（例如从画布卡片拖到编辑器或文件树）：

```js
sourceEl.addEventListener("pointerdown", (event) => {
  if (event.button !== 0) return;
  ctx.ui.startDrag(event, {
    kind: "text", text: "[[笔记]]",               // 或 { kind: "tree", items: [/* VaultDragItem */] }
  }, {
    label: "笔记",                                // 跟随指针的 ghost 文案
    effect: "copy",                               // file-tree 落点：copy 复制（默认）/ move 移动
    onEnd: ({ dropped, target, dropEffect }) => { /* target: "plugin" | "editor" | "file-tree" | null */ },
  });
});
```

- 用指针事件实现，桌面壳与浏览器一致；落点优先级：注册的 `dropTarget` → 编辑器
  （文本插入光标处；`tree` 条目插入链接或按边缘分屏）→ 文件树（目录行复制/移动，`tree` 载荷）。
- 不发起系统级拖出（拖到其他应用）；浏览器里的外部拖出仍可由插件自己监听 `dragstart`。
- `startDrag` 的 `tree` 载荷会在宿主移动/复制文件，需要插件声明 `vault:write` 权限。

#### `icons` — 图标目录（v1.30）

```js
const icons = ctx.ui.icons.list();       // [{ name: "sidebar", source: "builtin" }, { name: "layout-dashboard", source: "lucide" }, …]
const el = ctx.ui.icons.render("layout-dashboard", 16); // HTMLElement | null，宿主统一描边/尺寸
iconButton.append(el);
```

- `list()` 与宿主图标选择器同源：内置图标在前，其余 Lucide 图标按名称排序；每次返回副本，插件可安全修改。
- `render(name, size?)` 的 `size` 默认 18，限制在 8–64；未知名称返回 `null`。没有额外权限要求，
  旧宿主没有 `ctx.ui.icons` 时先 `if (ctx.ui.icons)` 判断。

`statusBar()` 额外返回 `element`、`refresh()`、`update()`；滚动/定时变化需要主动刷新时用它：

```js
const bar = ctx.ui.statusBar({
  text: () => `${Math.round(ctx.active.scrollProgress() * 100)}%`,
  title: () => "阅读进度",
});
ctx.active.onScroll(() => bar.refresh());
```

#### `input / confirm` — 单行输入与确认（v1.23）

```js
const name = await ctx.ui.input({
  title: "重命名",
  message: "给这篇文档起个名字",
  value: currentName,
  validate(value) {
    return value.trim() ? null : "名字不能为空";
  },
});
if (name === null) return; // 取消 / Esc

const ok = await ctx.ui.confirm({
  title: "删除？",
  message: "删除后不可恢复",
  confirmLabel: "删除",
  danger: true,
});
```

- `input`：校验返回非空字符串时**带着错误文案重新弹出**，已输入内容保留；取消返回 `null`。
  支持 `password: true`（输入不回显）。
- `confirm`：确认返回 `true`，取消 / Esc 返回 `false`；`danger` 用危险色按钮。
- 这两个 API 用宿主弹窗，焦点、Esc、移动端键盘都由宿主处理；不要在插件里自绘同类弹窗。

#### `combobox(options)` — 主题内模糊组合框（v1.24）

用于插件设置或面板里的目录、文件、模板等「可手输也可从候选里选」字段。
输入框和候选浮层都使用宿主主题，不再依赖浏览器原生 `datalist`（原生弹层配色不跟主题，
也无法模糊搜索）。

```js
const combo = ctx.ui.combobox({
  value: "Templates",
  placeholder: "选择模板",
  ariaLabel: "模板文件",
  suggestions: ["Templates/Daily.md", "Templates/Weekly.md"], // 或 () => Promise<string[]>
  onChange(value) { void ctx.settings.set({ template: value }); },
});
container.append(combo.element);

combo.setValue("Templates/Daily.md"); // 程序设值，不触发 onChange
combo.focus();
// 插件停用会自动销毁；也可以手动 combo.destroy()
```

语义：

- `suggestions` 可以是字符串数组，也可以是同步/异步函数（异步加载时先显示加载中），
  每次打开浮层都会重新读取函数。`maxItems` 默认 80，`emptyText` 可改无结果文案。
- 聚焦或输入时显示全部 / 过滤后的候选：连续子串优先、其次去空格的子序列、多词可任意
  顺序；命中字符用 `<mark>` 高亮。仍可输入候选之外的路径。
- 键盘：`↑/↓` 切换、`Enter` 采用当前项、`Esc` 只关闭候选（不关闭外层弹窗）、`Tab` 收起。
- `delimiter`（如 `","`）用于多值字段：只匹配并替换光标所在的当前一段，其它段原样保留：

```js
const combo = ctx.ui.combobox({
  ariaLabel: "排除目录",
  suggestions: () => listFolders(),
  delimiter: ",",
});
```

- `onChange(value)` 在用户确认选择或失焦触发 `change` 时调用；`setValue()` 不触发。
- 浮层挂到 `document.body`（带 `data-morz-overlay`），自动跟随输入框并避开视口边缘；
  `document` / `window` 监听只在浮层打开期间挂载，输入框从 DOM 移除后不会留下监听。
- 样式类 `.fuzzy-combo-input` / `.fuzzy-combo-menu` / `.fuzzy-combo-item` 已包含在宿主
  CSS 中，插件不需要自带样式。

#### `quickPick(options)` — 输入 + 候选列表（v1.18）

用于 `:` 命令行、`:e` 文件、符号/标签选择这类「输入框 + 候选列表」场景，
直接用宿主命令面板呈现，不需要插件自己画浮层。

```js
// 静态候选：宿主做模糊过滤（中文/拼音/英文详情都能命中）
const handle = ctx.ui.quickPick({
  placeholder: "选择文件",
  initialQuery: "",              // 打开时预填
  items: [
    { label: "README.md", detail: "docs", icon: "file" },
    { label: "notes/today.md", detail: "notes" },
  ],
  onPick(item, query) {
    ctx.vault.open(item.label);   // query 是确认时的输入词
  },
  onCancel() {},
});

// 动态候选：按输入重新取（宿主去抖 ~80ms，丢弃过期响应）
const picker = ctx.ui.quickPick({
  placeholder: "Neovim 命令",
  items: async query => {
    const names = await nvim.getCommands(query); // 你自己的匹配规则
    return names.map(name => ({ label: name, detail: "command" }));
  },
  onPick(item) { void nvim.exec(item.label); },
});

picker.close(); // 也可以由插件主动关闭
```

语义：

- **数组**：宿主本地过滤，空查询按数组顺序展示，最多 200 项。
- **函数**：每次输入变化调用；返回顺序就是展示顺序，宿主**不再二次过滤**——
  适合 Neovim 的 wildmenu/自有补全规则。异步期间显示 Loading，过期响应自动丢弃。
  第二个参数 `context.rawQuery` 是**未 trim** 的输入原文（v1.21），`e ` / `:set ` 的尾随空格保留。
- `onPick(item, query, context?)` 在面板关闭后调用；`context.rawQuery` 同样是原文（v1.21）。
  `onCancel` 只在 Esc / 点遮罩时触发，插件主动 `close()` 或宿主替换面板不触发。
- `onKeydown(event)`（v1.20）：在宿主处理输入/方向键/Enter/Esc **之前**调用；
  返回 `true` 表示插件已处理，宿主不会把该键送进输入框，也不执行默认动作。
  IME 组合期间不调用。命令模式里的 Ctrl+F 一类键位用它接管。
- `setValue(value)` / `getRawValue()`（v1.22）：方案 B（Neovim 持有 cmdline、面板镜像）用。
  `setValue` 把 Neovim 侧的新文本写回输入框（光标到末尾、重新取候选），不触发 `onKeydown`；
  `getRawValue` 返回未 trim 原文。方案 A（palette-as-editor）不需要它们。
- `icon` 用宿主已注册的图标名（如 `file` / `search`），未知名称不显示。
- 插件停用时面板自动关闭，不需要在 `onDispose` 里手动清理。
- 这是「插件候选」面板，不会改变宿主命令面板本身的命令列表；插件命令仍用
  `ctx.ui.command()` 注册。

#### `matchesShortcut(event)` — 判断按键是否已被占用（v1.19）

插件接管键盘前不要猜快捷键名单——问宿主即可：

```js
view.contentDOM.addEventListener("keydown", event => {
  // 宿主已经处理过，或这个组合已被绑定（含其它插件 hotkey）：放行
  if (event.defaultPrevented || ctx.ui.matchesShortcut(event)) return;
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "d") {
    event.preventDefault();
    // 自己的逻辑
  }
}, true);

// 也可以传字符串预先判断（大小写不敏感；Morz 记法）
if (!ctx.ui.matchesShortcut("Mod-d")) { /* 可以安全占用 */ }
```

语义：

- 覆盖：命令当前生效键（含用户改键与多键绑定）、内置备选键、其它插件的 hotkey、
  改绑后被宿主吞掉的旧默认键、Tab 切换键（`Mod-Tab` / `Mod-1..9` / `Alt-1..9`）。
- **显式解绑**的命令不占用（用户在设置里删掉快捷键 = 这个键让给插件）；
  **改绑**后旧默认键仍算占用（宿主会吞掉，避免误触旧命令）。
- 插件自己注册的 hotkey 不算占用，可以直接判断后自行处理。
- 旧宿主没有这个 API：用 `ctx.ui.matchesShortcut?.(event) ?? false` 做能力检测，
  同时仍然先判断 `event.defaultPrevented`。

#### 文件树装饰与右键菜单（v1.8）

```js
const decorations = ctx.ui.decorateFileTree({
  id: "folder-icons",
  decorate(entry) {
    // 同步、O(1)：只查插件自己的内存 map，不读盘
    const icon = icons[entry.path];
    return entry.kind === "directory" && icon
      ? { icon, badge: "★", color: "var(--primary-color)", tooltip: "自定义图标" }
      : null;
  },
});
// 设置变化后重绘可视行；停用插件时句柄自动清理并重绘
decorations.refresh();

ctx.ui.fileTreeMenu({
  label: "设置文件夹图标…",
  icon: "star",
  when: "folder",
  run(target) {
    // target = { workspaceId, path, name, kind: "folder" }
    openIconPicker(target.path);
  },
});
```

**约束**

- provider 每个可视行调用一次，必须**同步且 O(1)**；禁止 `await`、读盘或全库遍历。
  宿主会 catch 异常并降级，坏插件只影响自己的行。
- 多个 provider 按注册顺序取**第一个非空装饰**，不做字段合并——避免图标和徽标来自不同插件。
- `icon` 用内置图标名、Lucide kebab 名或受控 SVG path（以 `<` 开头）；宿主统一按 15px
  渲染。`badge` 建议 ≤3 个字符；`color` 只作用于图标，用 CSS 颜色或主题变量。
- 菜单项一律进文件树右键的「插件」二级菜单；`when` 默认 `any`，可选
  `file` / `folder` / `background`（空白处/工作区根）。`enabled(target)` 按目标过滤。
  手机底部 action sheet 不支持二级，插件项会直接平铺在菜单里。
- 文件夹改名/移动后 path 会变：插件需监听 `ctx.vault.on("rename")` 自己迁移映射。
- 装饰只是视觉，不改变文件树 DOM 结构、拖拽或右键默认项；插件不要试图注入任意行 HTML。

#### 侧栏搜索替换（v1.13）

```ts
ctx.ui.searchReplace({
  // 在给定路径里精确搜索；paths 由宿主按当前芯片筛选算好（全量，不受列表 200 上限影响）
  async search(input, { paths, signal, onProgress }) {
    // input: { workspaceId, query, replace, caseSensitive, wholeWord, regex }
    return { ok: true, files: [{ path, count, locked?, previews: [...] }], conflicts: 0, truncated: false };
  },
  async replace(input, paths, { signal, onProgress }) {
    return { files: 2, matches: 5, skipped: 0, cancelled: false };
  },
  history: workspaceId => listHistory(workspaceId),   // 最近几批，最新在前
  undoBatch: id => undoBatch(id),
  undoFile: (id, path) => undoFile(id, path),
  openPanel: ({ find } = {}) => openFullView(find),
  onChange: cb => subscribe(cb),
});
```

- 宿主渲染替换开关、替换行、计数（「将替换 X 个文件中的 Y 处」）、历史列表与
  「在视图中打开」按钮；插件只提供能力。搜索语义由插件决定（通常复用
  `findInFiles` + 精确匹配 + `editMany`）。
- `previews` 只需给前几条（宿主显示第一处做对照）；`locked` 的文件会被标出来且不计入。
- `replace` 完成后宿主会重跑搜索并刷新历史；插件应在写入成功后调用 `onChange` 通知
  侧栏刷新（宿主只订阅一次）。
- 插件停用 / 未激活时宿主撤掉整个替换行；`insiderLocked()` 的插件连桥都不要注册。

### `ctx.settings` — 用户配置

```js
const s = await ctx.settings.get();      // 插件私有，按 id 隔离
await ctx.settings.set({ ...s, foo: 1 }); // 浅合并
```

**声明设置结构 → 宿主自动生成表单**（AI 生成插件时不用写任何 UI）：

```js
ctx.settings.defineSchema([
  { key: "endpoint", label: "API 地址", type: "text", placeholder: "https://…" },
  { key: "apiKey",   label: "API Key", type: "password", secret: true, placeholder: "sk-..." },
  { key: "limit",    label: "条数上限", type: "number", min: 1, max: 100 },
  { key: "theme",    label: "配色", type: "select", options: [["light","浅色"],["dark","深色"]] },
  { key: "mode",     label: "模式", type: "radio", options: [["fast","快速"],["full","完整"]] },
  { key: "sources",  label: "数据来源", type: "multiselect", options: [["notes","笔记"],["tasks","任务"],["tags","标签"]] },
  { key: "prompt",   label: "系统提示词", type: "textarea", rows: 4, placeholder: "You are…" },
  { key: "enabled",  label: "启用", type: "boolean", help: "关闭后不参与任何输入或网络请求。" },
]);
```

表单控件与核心设置页共用同一套组件：
`boolean` 勾选/开关、`text` 填空、`password` 掩码输入、`number` 数字、`select` 下拉单选、
`radio` 分段单选、`multiselect` 多选 chip、`textarea` 多行文本。
`text` 字段可加 `suggestions: "workspace-folders" | "workspace-files" | string[]`，宿主用
主题内模糊组合框渲染（v1.24）：`"workspace-folders"` / `"workspace-files"` 取当前工作区的
文件夹 / Markdown 文件，数组则作为自定义候选；`suggestionsDelimiter: ","` 让逗号分隔的
多值字段只匹配并替换当前一段。旧宿主会忽略这两个字段，退回普通文本输入。
`help` 会渲染成 label 旁的提示图标（悬停/聚焦显示），用来放具体解释而不是重复 label。
`group: "保存"` 给相邻字段加小节标题；`disabledWhen: { key, equals?, notEquals? }` 按另一字段值
禁用整行控件（v1.30，保留已填值）。
`advanced: true` 的字段收进表单底部的「高级设置」折叠区（默认收起），常用项留在第一屏；
旧宿主会忽略该字段并照常显示。
宿主的样式统一走 `.pref-row / .pref-label / .pref-control`。

**密钥字段（`type: "password"` + `secret: true`）**：值经宿主密钥后端存取，**不进设置 JSON**
（桌面 = OS 钥匙串，Windows 凭据管理器 / macOS 钥匙串 / Linux secret-service；
Web / 移动壳 = IndexedDB 独立命名空间 `secret:<插件id>`）。对插件透明：
`settings.get()` 照常拿到值，`settings.set({ apiKey: "…" })` 照常写入；
**空串 = 删除**（清除密钥命令就这么实现）。迁移自动：桌面启动会把旧版明文
存在设置 JSON 里的 secret 字段搬进钥匙串并从 JSON 移除。

**同步默认值**：设置属于用户偏好，账户级同步接入后默认按 `account` 处理，
作者不需要逐字段声明；`secret: true` 的字段永远不参与同步。设备相关状态不要放进
`ctx.settings`，放 `ctx.storage`（默认设备级）。用户仍可在同步设置里关闭整个插件。

宿主另外维护一份**密钥清单**（只记插件 id / 字段 / 显示名，不存值）。设置最后的
**「密钥」页**会列出保存过密钥的插件字段（不显示值），可逐个清除；卸载插件不会自动删密钥，
需要在这页手动清理。存量密钥会在插件加载 schema 时自动补登记。密钥页**不提供手动新增**：
密钥必须归属于某个插件的 secret 字段，请在插件自己的设置表单里填写。

声明后，宿主会在「设置 → 插件」右侧（或「第三方插件 → 已安装」该插件的设置区）
**直接内联渲染表单**，修改即保存，不需要插件自己再弹设置对话框。
`ctx.settings.openForm(fields)` 仅作为兼容/独立打开场景保留，新插件不要用它做常规设置页。

设置被修改后（宿主内联表单或插件自己调用 `set()`）会触发 `onChange`，用来即时刷新状态栏/面板：

```js
ctx.settings.onChange(async () => {
  settings = { ...settings, ...(await ctx.settings.get()) };
  bar.refresh();
});
```

### `ctx.storage` — 插件私有存储

`ctx.settings` 存用户可改的**配置**；运行状态、缓存、每篇文档的阅读位置用 `ctx.storage`。
存储按插件 id 隔离，卸载插件时一并删除。

```js
const s = ctx.storage;
await s.set("lastVersion", "1.2.0");
await s.get("lastVersion");

const cache = s.scope("cache");          // 子命名空间：默认设备级，不同步
await cache.set("toc", data);
await cache.keys();                      // ["toc"]

// 只有需要跨设备的持久进度/状态才声明一次；用户仍可关闭同步
const progress = s.scope("progress", { sync: true });
await progress.set("level", 3);

const doc = s.document("notes/a.md");    // 按文档分组
await doc.set("scroll", 12345);
await doc.get("scroll");

await s.clear();                         // 只清当前作用域
```

| 方法 | 说明 |
|---|---|
| `get(key)` / `set(key, value)` / `remove(key)` | 读写删；value 走结构化克隆 |
| `keys(prefix?)` | 当前作用域下的键（相对名） |
| `clear()` | 清空当前作用域 |
| `scope(name, { sync? })` | 子作用域；默认设备级，`sync: true` 才允许账户同步 |
| `document(path)` | 按文档分组；`null` 归到未命名文档 |

作者只需要在“需要同步”时写 `{ sync: true }`；设置默认账户级、普通 storage 默认
设备级，其余字段不填。不要把密钥、窗口位置、缓存放进 `sync: true` 的作用域。

### `ctx.events` — 插件内事件总线

对标 Obsidian `Events`，用于插件各模块之间解耦：

```js
const off = ctx.events.on("refresh", () => redraw());
ctx.events.once("ready", () => {});
ctx.events.trigger("refresh");
off();
```

停用插件时所有监听自动清理。

### `ctx.lifecycle` — 生命周期与取消

对标 Obsidian `Component.registerEvent/registerDomEvent/registerInterval`：

```js
ctx.lifecycle.onUnload(() => style.remove());
const controller = new AbortController();
fetch(url, { signal: ctx.lifecycle.signal });  // 停用时自动 abort
```

`ctx.onDispose(fn)` 仍然可用，是 `lifecycle.add/onUnload` 的旧别名。

### `ctx.theme` — 融入主题

```js
ctx.theme.variable("--text-color");  // 读 CSS 变量
ctx.theme.isDark();                  // 当前是否暗色
ctx.theme.onChange(() => redraw());  // 主题切换时重绘
```

v1.30 起宿主在每次应用主题后注入一份 Obsidian 风格变量别名（`--background-primary`、
`--background-secondary`、`--background-modifier-*`、`--text-normal/muted/faint/accent`、
`--interactive-accent`、`--divider-color`、`--font-interface/text/monospace`、
`--font-text-size`、`--link-color`、`--tag-*`、`--code-background`、`--checkbox-color`、
`--radius-s/m/l/xl`、`--size-4-1 … --size-4-8`、`--icon-*`、`--shadow-*`、`--color-*` 等），
值为当前主题的实际计算值。注入使用 `:where(:root)` 零优先级，主题自己定义的变量不会被覆盖，
也不会形成变量循环；`ctx.theme.variable("--background-primary")` 能直接读到。

### `ctx.i18n` — 插件自己的界面文案

宿主只按当前语言挑选，不生成译文；插件提供静态文案，新增语言不用改宿主。

```js
ctx.i18n.language(); // "zh" / "en"（以后按 BCP 47 扩展）

const label = ctx.i18n.t("insertDate", {
  en: "Insert date",
  zh: "插入日期",
  ja: "日付を挿入",
});
```

回退顺序：**精确语言 → 基础语言（`zh-Hant` → `zh`）→ `en` → key**。
至少提供 `en`；缺失的语言静默回退，不会阻止插件运行。不要在 `activate` 外面
缓存 `t()` 的结果——语言切换会重载页面，但测试/嵌入场景可能直接换语言。

manifest 里的名称与描述仍走 `nameI18n` / `descriptionI18n`，由宿主用
`manifestName()` 显示；`ctx.i18n` 管的是插件运行时的命令、面板、设置和提示文案。

### `ctx.markdown` — 自定义代码块渲染与宿主渲染

```js
const off = ctx.markdown.codeBlock("chart", async (source, el) => {
  const pre = document.createElement("pre");
  pre.textContent = source;          // 自己负责转义，宿主不会替你清洗
  el.append(pre);
});
```

- `tag` 不区分大小写；同一个 tag 后注册的优先。
- 渲染函数抛错时，该块显示错误信息，文档本身不受影响。
- 适合 ` ```chart `、` ```dataview ` 这类"代码块即视图"的插件。
- 想输出 HTML（而不是纯文本）时，记得自己转义来自文档的内容。
- 这是 SDK 支持的"文档内 widget"形态；不要注册 CodeMirror 行内 Widget 或修改编辑器渲染模型。
- `handler(source, el, meta)` 的 `meta.mode` 为 `"editor"` / `"export"`：导出（HTML/PDF/DOCX）时不要渲染交互控件。

**`ctx.markdown.renderCode(source, lang, opts?)` — 复用宿主代码块（v1.29）**

在 `codeBlock` handler 里渲染内层代码块（例如 tab 插件里的 ```js / ```rust 片段）时，
不要再自造高亮器/行号 CSS：直接调用宿主组件，得到与正文统一的 DOM 和主题配色。

```js
ctx.markdown.codeBlock("tab", async (source, el, meta) => {
  // source 里已经切好的独立代码片段；这里的简例直接把整段当代码渲染
  const code = await ctx.markdown.renderCode(source, "rust", { mode: meta?.mode });
  el.append(code);
});
```

- `opts.mode`：`"editor"`（默认，带语言徽标 / 行号开关 / 换行 / 复制按钮，响应主题变量）或
  `"export"`（静态 `<pre class="md-fences cm-s-inner">`，无复制按钮，与正文导出一致）。
- 返回值是 `HTMLElement | Promise<HTMLElement>`（语言解析器可能懒加载），请 `await`。
- 未知语言 / 渲染失败会回退为纯文本代码块，不抛错；代码内容由宿主转义。
- 旧宿主没有此方法：`if (ctx.markdown.renderCode) ... else ...` 回退到自造渲染器。

**`ctx.markdown.render(markdown, opts?)` — 渲染 Markdown 片段（v1.29 / v1.30 补全后处理）**

> v1.30 起返回 DOM 前会走完插件代码块（`ctx.markdown.codeBlock`）、公式（MathJax）与
> Mermaid/Pele 图表后处理，卡片类插件拿到的就是完整可显示的渲染结果。

任意 Markdown 片段（标题、列表、表格、引用、代码块）交给宿主管线渲染，返回根节点：

```js
const panel = await ctx.markdown.render("## 示例\n\n```python\nprint('hi')\n```", {
  mode: "editor",
  basePath: ctx.active.path() ?? "",
});
el.append(panel);
```

- `opts.mode`：`"editor"`（默认，代码块复用宿主组件）或 `"export"`（静态导出 DOM）。
- `opts.basePath`：相对链接 / wiki 链接的基准路径；缺省用当前文档路径。
- 返回值是 `HTMLElement | Promise<HTMLElement>`，请 `await`；旧宿主 feature-detect 后回退。

**`ctx.markdown.embed(extensions, handler)` — 接管 `![[file.ext]]` 嵌入（v1.30）**

画布 / 白板 / 图表等自定义文档格式被 `![[board.canvas]]` 嵌入时，由插件负责渲染：

```js
const off = ctx.markdown.embed([".canvas", ".excalidraw"], async (el, context) => {
  // context = { path, raw, subpath?, mode: "editor" | "reading" | "export" }
  el.textContent = `加载 ${context.path}…`;
  if (context.mode === "export") return renderStatic(el, context); // 导出不要放交互控件
  await mountCanvas(el, context);
});
```

- `extensions` 可传单个后缀或数组（大小写不敏感，须形如 `.canvas` / `.excalidraw.md`）。
  最长后缀优先（`.excalidraw.md` 胜过 `.md`），同后缀后注册优先；注销（返回的 `off` 或停用插件）
  后恢复前一个处理器 / 回退到宿主默认嵌入。
- `handler(el, context)` 在宿主准备好的内容容器（`.md-embed-content`）里绘制；可返回 Promise，
  导出会等待它完成。抛错时宿主显示错误信息，不影响文档。
- `context.path` 是宿主解析后的库内真实路径（短名、相对路径、`#标题` / `#^块` 已拆到 `subpath`）；
  `context.raw` 保留原始目标文本。`context.mode`：`"editor"` 实时预览、`"reading"` 阅读/兼容渲染、
  `"export"` HTML/PDF/DOCX 导出。
- 注册/注销会自动刷新打开文档里的嵌入块与属性卡。

**`ctx.markdown.toMarkdown(html, opts?)` — HTML → Markdown（v1.29）**

格式导入类插件（印象笔记导出 HTML、网页剪藏等）可以直接复用宿主的清洗与转换规则，不必自带
DOMPurify / Turndown：

```js
const markdown = ctx.markdown.toMarkdown(html, { article: false });
```

- 返回 Markdown 字符串（同步），复用宿主的表格 / 删除线 / 代码块 / 公式 / Callout 等规则；
  脚本与危险内容先经 DOMPurify 清洗。
- `opts.article` 默认 `true`：按网页文章整理（标题从 h2 起算、平台懒加载图与代码工具条清理）；
  传 `false` 保留原始标题层级与 DOM 结构，适合单篇笔记导出与导入适配器。
- 不写盘：`data:image` 等内嵌图片原样留在 Markdown 中；需要落盘时插件可用 `ctx.vault.writeBlob`
  自行保存为附件，再把链接替换成工作区相对路径。
- 旧宿主没有此方法：`if (ctx.markdown.toMarkdown) ... else ...` 回退到自造转换器。

**`ctx.markdown.toMarkdownAsync(source, opts?)` — 流式 HTML → Markdown（v1.29）**

适合大体积单文件 HTML（例如带大量 base64 图片的笔记导出）：解析在 Worker 中逐块进行，
主线程不读整份字符串、不建整棵 DOM；内嵌图片边解析边解码成字节返回。

```js
const result = await ctx.markdown.toMarkdownAsync(fileOrHtmlBlob, {
  extractImages: true, // 默认 true
  article: false,      // 保留笔记导出原始标题层级
});
// result.markdown 里图片是 morz-import-image-1 之类占位符；
// result.images[i] = { placeholder, name, mime, bytes }
for (const image of result.images) {
  const path = `assets/${image.name}`;
  await ctx.vault.writeBlob?.(path, new Blob([image.bytes], { type: image.mime }));
  result.markdown = result.markdown.replaceAll(image.placeholder, path);
}
```

- `source`：HTML 字符串或 `Blob` / `File`；`opts.article` 默认 `true`（与同步版一致），
  传 `false` 保留原始标题层级。
- `opts.extractImages` 默认 `true`：`data:image` 解码进 `images` 并替换成占位符；
  传 `false` 时保持 data URL 内嵌、`images` 为空。
- 返回 `{ markdown, images, kind }`：`kind` 为 `"note"` 或 `"article"`。
- 不写盘：附件文件名给好了，写进哪个目录由插件决定。
- 旧宿主没有此方法：`if (ctx.markdown.toMarkdownAsync) ... else ...` 回退同步版。

**`ctx.markdown.diagramControls(host)` — 图表工具栏**

给插件渲染的图表挂上宿主的统一工具栏：缩放 −/＋、重置缩放、下载 SVG、全屏（与 ` ```mermaid ` 完全一致）。**不要自己再造工具栏**——这是 UI 约定里的"复用稳定外壳"。

```js
ctx.markdown.codeBlock("mydiagram", async (source, el, meta) => {
  const wrap = document.createElement("div");
  wrap.innerHTML = await renderToSvg(source);   // 里面要有 <svg>
  el.replaceChildren(wrap);
  if (meta?.mode !== "export") ctx.markdown.diagramControls(wrap);
});
```

- 调用时 `host` 里必须已有 `<svg>`；宿主会把它包成 `.md-diagram-body` 并挂工具栏。
- 返回 detach：重新渲染或卸载前调用（释放缩放器）。
- 导出模式不要调用。
- 插件块的 `</>` 源码按钮由编辑器统一挂在容器右上角，无需插件处理（工具栏会自动让位）。

### `ctx.timers` — 会被自动清理的定时器

| 方法 | 说明 |
|---|---|
| `setInterval(cb, ms)` / `setTimeout(cb, ms)` | 停用插件时自动清理 |
| `clear(id)` | 手动取消 |
| `nextTick()` | 让出一次主线程（把长任务分片） |
| `debounce(cb, ms)` | 防抖，返回带 `cancel()` 的函数 |
| `throttle(cb, ms)` | 节流，返回带 `cancel()` 的函数 |

插件里不要用 `window.setInterval`——插件被禁用后它会继续跑。

### `ctx.http` — 访问网络

插件访问第三方 API 请用 `ctx.http`，**不要直接 `fetch`**：浏览器的同源策略会拦住
绝大多数没有 CORS 头的 API（Obsidian 插件用 `requestUrl` 绕过的正是这个）。

```json
// manifest.json：两道声明缺一不可
{
  "permissions": ["http"],
  "network": ["https://api.example.com/*", "https://*.workers.dev/*"]
}
```

```js
const items = await ctx.http.json("https://api.example.com/v1/items");

const res = await ctx.http.request("https://api.example.com/v1/items", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ name: "x" }),
});
// res = { status, headers, body }
```

| 规则 | 说明 |
|---|---|
| 权限 | `permissions` 必须含 `"http"`；`network` 用通配 URL（`*` 匹配任意字符，整串锚定） |
| 用户授权 | 每个域名**首次**访问弹一次确认；拒绝后本次调用抛错，之后可再次触发。可在「设置 → 插件 → 第三方插件」里撤销 |
| 公网只读 | **任意公网域名的 GET/HEAD 且无 body 免授权**（拉数据、查 API 不再打扰） |
| 私网 / 本机 | `localhost`、`.local`、`.internal`、`127/10/192.168/172.16-31`、`169.254`、IPv6 本机/ULA 等——**只读也要授权**（SSRF 防护），弹窗会标明是本地服务 |
| 云元数据 | `169.254.169.254`、`fd00:ec2::254`：**直接拒绝**（凭证窃取目标，不给授权机会） |
| 完全信任 | `pkmer.cn` / `pkmer.net` 及其**任意子域**：任何方法都免授权（PKMer 自家基础设施：论坛 / 兰台图床 / Thino 等）。仍需 manifest 声明 |
| 写方法 | `POST`/`PUT`/`PATCH`/`DELETE` 或带 body 的请求**一律需要授权**——域名无害不代表行为无害（对任意域名的 POST 都可以外发用户数据） |
| 桌面 | 宿主代理（Rust 发请求），**不受 CORS 限制**，任意公网 API 可用 |
| Web/PWA | 浏览器原生 fetch，**受 CORS**；目标不开 CORS 时只有桌面可用 |
| 限额 | 超时 30s、响应 ≤10MB、重定向 ≤5；只允许 http/https |
| 覆盖范围 | REST/JSON（GET/POST/PUT/PATCH/DELETE）。流式 SSE 与 multipart 上传暂不支持 |

### `ctx.onDispose` — 清理自己的资源

**停用插件 = 卸载**：`ctx` 内建的注册面（命令/面板/状态栏/浮动卡/事件订阅/定时器/设置 schema）
停用时都会自动回收；插件自己创建的 DOM、全局监听等，用 `onDispose` 登记：

```js
const style = document.createElement("style");
style.textContent = css;
document.head.append(style);
ctx.onDispose(() => style.remove());
```

### `ctx.openFile` — 打开文档

```js
ctx.openFile("notes/today.md");              // 当前标签
ctx.openFile("notes/today.md", { newTab: true });  // 新标签（Ctrl/Cmd+点击语义）
ctx.openFile("notes/today.md#待办");         // 跳到标题
ctx.openFile("notes/today.md", { line: 41 }); // 跳到第 42 行（0 起）；当前文档内直接滚动
```

`path` 可以省略 `.md`。没有打开文件夹时，只能打开内置书架里的文档。

### `ctx.views` — 主区域自定义视图

插件可以在标签栏里打开自己的视图 tab（看板、预览、图谱、向导等）。插件视图**不是编辑器视图**：
打开时 Editing Toolbar / 格式栏 / 编辑器状态栏入口会自动收起；切到文档 tab 只**隐藏**视图，
DOM、Worker、布局都保留，点回视图 tab 直接复用，不会重新调用 `render`。关闭视图 tab 或停用插件时
才调用清理函数；关闭后回到打开前的文档，没有文档则回到空白引导页。

```js
ctx.views.register({
  id: "board",
  name: "看板",
  icon: "layout-grid",          // 内置图标名或 Lucide 名
  render(container, view) {
    container.textContent = "我的看板";
    // 返回清理函数：关闭视图 tab / 停用插件 / 宿主销毁时调用
    return () => { /* 清定时器、监听 */ };
  },
});
ctx.ui.command({ id: "open-board", name: "打开看板", run: () => ctx.views.open("board") });
```

- `active()` → `{ id, kind, title?, key?, instanceId?, file? }`；`kind` 为 `"editor" | "blank" | "attachment" | "plugin"`，
  插件视图 id 带 `插件id:` 前缀。
- `open(id, { file?, instanceId?, title?, activate? })` / `close(id?, { instanceId? })`；`render` 里的
  `view.close()` 等价于 `close()`。v1.30 起 `list(id?)` 返回已打开实例
  `{ id, key, instanceId?, file?, title, active }`，`setTitle(id, title, { instanceId? })` 不切视图更新标题，
  `open` 传 `activate: false` 只创建/更新实例。
- `onChange(cb)` 监听主区域视图切换（文档 / 空白页 / 附件 / 插件视图）。
- 视图被文档 tab 隐藏时不做清理；需要暂停动画/轮询的插件可判断 `container.offsetParent === null`，
  并监听 `window` 的 `morz:plugin-view-visible` 事件恢复。

#### 自定义文件类型视图（v1.30）

```js
ctx.views.register({
  id: "canvas",
  name: "画布",
  icon: "layout-dashboard",
  accepts: [".canvas", ".board"],       // 最长后缀优先；同后缀后注册优先
  restoreOnReload: true,                // 刷新后恢复视图 tab（含 file）
  async beforeClose(view) {             // 关闭前 await；返回 false 取消关闭
    return confirmDiscard(view.file);
  },
  keymap: { "Mod-s": () => { save(); return true; } }, // 仅本视图激活时生效
  render(container, view) {
    container.textContent = view.file || "未命名";
    view.setTitle(basename(view.file)); // 更新标签栏标题，不切视图
    return async () => { await flush(); };
  },
});
```

- `accepts` 声明的后缀自动进入工作区扫描与文件树显示；点击文件、`ctx.openFile`、内部链接跳转都会
  路由到该视图，同一文件复用同一 tab。文件重命名时宿主同步 tab 的 `file`/`title` 并派发
  `window` 事件 `morz:plugin-view-file-renamed`（`{ key, specId, oldPath, newPath }`）。
- `ViewSpec.beforeClose(context)` 可 async，返回 `false` 取消关闭；`render`/`toolbar` 的清理函数可返回 Promise，
  宿主在关闭流程中等待。
- `keymap` 使用与命令 hotkey 相同的键名（`Mod-s` 等），在宿主快捷键之前执行；回调返回 `false` 表示不消费。
  输入框/模态/内嵌编辑器内只拦截带 `Mod/Alt/Ctrl` 的组合键。
- 旧宿主没有 `file`/`accepts` 等字段时忽略；插件应先判断 `typeof view.file === "string"`。

#### `ViewSpec.toolbar` — 把工具条放进视图标题栏（v1.4）

视图默认会渲染一行"图标 + 视图名 + 关闭按钮"。标签栏已经写明了视图名，再显示一遍是重复的；
声明 `toolbar` 后宿主**不再渲染图标与标题**，把这一整行交给插件当工具条用——位置与文档视图的
Editing Toolbar 相同，不需要在 `render` 里再铺一行。

```js
ctx.views.register({
  id: "board",
  name: "看板",
  render(container) { /* … */ },
  toolbar(host) {
    const add = document.createElement("button");
    add.className = "toolbar-button";   // 复用编辑工具栏的尺寸/悬停/禁用态
    add.title = "新建卡片";
    add.onclick = () => { /* … */ };
    host.append(add);
    // 返回清理函数：关闭视图 / 停用插件时调用（toolbar 先于 render 的清理执行）
    return () => host.replaceChildren();
  },
});
```

- 工具条在 `render` **之后**挂载，此时视图可以把「当前选中项 / 可执行操作」暴露给按钮。
- 工具条的 DOM 属于宿主标题栏：不要塞全屏遮罩或改 header 结构，宽度按 `flex: 1` 自适应。
- 宿主会在关闭视图、切换视图、停用插件时调用返回的清理函数。
- **样式对齐编辑工具栏**：这一行与文档视图的 Editing Toolbar 同高同色（41px、`--toolbar-bg` 底色、
  8px 左右内边距）。按钮与分隔线请直接用 `.toolbar-button` / `.toolbar-sep`，即可获得一致的
  32×30 尺寸、圆角 6（`--mz-radius-sm`）、18px 图标（`--toolbar-icon-size`）、`--ui-hover` 悬停、disabled 与 `.active` 态；
  自己写一套尺寸会在主题换色或用户调图标大小时分叉。
- **不再渲染宿主关闭按钮**：标签栏里的视图 tab 自带 ×（悬停出现）。视图内部如果需要
  「完成 / 取消」，自行放进工具条。
- `register()` 返回取消函数；停用插件时宿主会自动撤销，并关闭正在显示的该插件视图。
- 会话只记住**最后打开的那一个**插件视图（sessionStorage）：刷新页面会自动回到它；关标签页 / 换设备不保留。其余视图 tab 不恢复，仍建议提供命令 / ribbon 入口。
- 需要 `views` 权限（manifest 不写 `permissions` 时视为允许全部）。

#### `ViewSpec.onBack` — 视图接管「返回」（v1.5）

下钻、分栏钻取这类导航只活在会话里（不写进文档历史），但用户按后退时预期先回上一级。
声明这两个可选方法后，视图**处于激活状态**时：

- 后退按钮与 `Mod-Alt-←` 先调用 `onBack()`；返回 `true` 表示已处理（宿主不再回退文档历史），
  返回 `false` 照常走文档历史。
- `canGoBack()` 决定后退按钮是否亮起。视图内层级变化后派发 `morz:view-nav` 事件，
  宿主收到后立刻刷新按钮状态：

```js
ctx.views.register({
  id: "tree",
  name: "树视图",
  render(container) { /* … */ },
  canGoBack: () => state.depth > 0,
  onBack: () => {
    if (!state.depth) return false;
    state.depth--;
    repaint();
    window.dispatchEvent(new Event("morz:view-nav"));
    return true;
  },
});
```

- 切到文档视图后，按钮与快捷键恢复成文档历史语义。
- 视图自己的面包屑/回退按钮仍建议保留：触摸端没有键盘，面包屑是最直接的入口。

#### `ctx.editor.create` — 内嵌编辑器（v1.7）

在插件自己的容器里放一个**和主编辑器同一套渲染管线**的编辑器：内联预览（光标离开
行就隐藏标记）、Callout、表格/图片/代码块、历史与常用键位都在，主题跟随亮暗与字号。
它**不带**文档级缓存（索引、双链、折叠状态），数据只通过 `getValue/setValue/onChange`
进出——插件拿不到内部 `EditorView`。

```js
const editor = ctx.editor.create({
  parent: container,          // 插件自己的容器
  doc: "## 标题

正文",
  editable: true,             // false = 只读展示
  variant: "inline",          // inline（面板/卡片）| focus（全屏）
  mode: "source",             // v1.23：live（默认）| source（原始 Markdown）
  basePath: "notes/a.md",     // v1.30：相对图片 / 链接按它解析
  onFocus() {},               // v1.30：焦点进入编辑器
  onBlur() {},                // v1.30：焦点离开编辑器
  onKeydown(event) {          // v1.23：window capture，返回 true 消费该键
    if (event.key === "F2") return true;
    return false;
  },
  onChange(value) { /* 插件自己决定怎么存 */ },
});
editor.getValue();
editor.setValue("新内容");
editor.focus();
editor.reparent(otherContainer);
editor.setEditable(false);
editor.setMode("live");
editor.getCursor();           // { line, ch, pos }，line 1-based
editor.getSelection();        // { from, to, text, empty }
editor.setSelection(10, 14);
editor.getLine();             // 光标所在行；getLine(3) 取第 3 行
editor.destroy();
```

- 需要 `editor:direct` 权限（未声明会抛错）。
- **一个实例一个 EditorView**：不要跨实例共享带状态的 ViewPlugin；插件停用时宿主会兜底
  `destroy()`，手动销毁也安全（幂等）。
- 性能契约：每个实例≈一个轻编辑器（首帧数 ms、内存与一个 CM 实例同量级）。列表里
  不要给每一行都建一个；一屏几十个条目请用 `renderMarkdown` 静态渲染，编辑时再建实例。
- 只读列表用 `editable: false`，比每行一个编辑器便宜得多。
- `mode: "source"` 关掉内联预览/块级 widget，只留 Markdown 语法高亮；配合
  `ctx.ui.floating` 可以由插件自己组合出 `q:` 一类悬浮源码窗口，宿主不额外提供
  `openFloatingDocument`。
- `onKeydown` 在 window capture 阶段触发，能先于宿主快捷键接管按键（`event.defaultPrevented`
  此时还是 false）；IME 组合期间不调用。
- `basePath`（v1.30）：库内相对路径。设置后内嵌编辑器里的相对图片经 `ctx.vault.resourceUrl`
  解析为可显示 URL，相对 Markdown 链接经 `ctx.vault.resolveLink` + `openFile` 打开。
- `onFocus` / `onBlur`（v1.30）：焦点在编辑器内部移动不会重复触发。
- 缩放：CodeMirror 6.43 已支持 CSS transform 缩放（`scaleX/scaleY` 测量），
  插件直接对容器设置 `transform: scale(...)` 即可，无需额外 API。

### `ctx.commands` — 命令枚举与执行（v1.30）

无额外权限要求；旧宿主没有该字段，使用前先 `if (ctx.commands)`。命令 id 为宿主内置 id
（如 `file.save`、`view.focus`）或插件命令 id（`${pluginId}:${id}`）。

| 方法 | 说明 |
|---|---|
| `list(options?)` | 列出内置 + 所有插件注册的命令，返回 `CommandInfo[]` 元数据快照（不含回调函数）。默认与命令面板一致，只返回 `visible && enabled` 的命令；`{ includeHidden: true }` / `{ includeDisabled: true }` 可取隐藏/禁用项 |
| `run(id)` | 按 id 执行命令，走宿主统一入口：内测锁、可见/可用校验、错误隔离与统计都与命令面板一致。未找到、不可见或当前不可用返回 `false`；被受理返回 `true`（异步错误由宿主提示） |
| `onChange(cb)` | 命令注册表结构变化（插件加载/卸载、命令注册/注销）时触发；返回取消函数。同一次同步批量注册会合并成一次通知；动态 `visible/enabled` 变化不会触发，需要时重新 `list()` |

`CommandInfo` 字段：`id`、`name`（当前界面语言下的显示名）、`source: "builtin" | "plugin"`、
`pluginId?`（插件命令归属）、`shortcuts: string[]`（当前生效快捷键，主键在前）、`visible`、
`enabled`、`locked?`（内测锁定入口，执行会打开说明面板）。

```js
const all = ctx.commands.list({ includeHidden: true, includeDisabled: true });
const pluginCommands = all.filter(cmd => cmd.source === "plugin" && cmd.pluginId === "other.plugin");
for (const cmd of all.filter(item => item.visible && item.enabled && item.id.startsWith("view."))) {
  myPaletteItem(cmd.name, cmd.shortcuts, () => ctx.commands.run(cmd.id));
}
const off = ctx.commands.onChange(() => renderMyCommandLauncher());
```

- `list()` 默认过滤与命令面板一致；需要展示全部命令时传 `includeHidden` / `includeDisabled`。
- 不要假设插件命令一定会出现在列表里：插件可能未启用，或 `visible/enabled` 当前返回 false。
- `run()` 不绕过确认框与权限检查，危险命令由命令自身确认；不要用它递归触发自己的命令。
- 内置命令名称会按当前语言本地化；插件命令名由注册方提供（宿主自动加 `${插件名}: ` 前缀）。

### `ctx.render` — 宿主渲染服务（v1.30）

需要 `views` 之外无额外权限；旧宿主没有该命名空间，使用前先 `if (ctx.render)`。

| 方法 | 说明 |
|---|---|
| `math(tex, { display?, kind? })` | 渲染 TeX / AsciiMath / MathML（`kind: "tex" \| "asciimath" \| "mathml"`），返回经宿主清洗的公式 HTML（MathJax SVG/MathML），复用宿主串行队列与缓存 |
| `diagram(source, { language? })` | 渲染 Mermaid / flow / sequence 图表，返回经宿主清洗并内联当前主题变量的独立 SVG 字符串 |
| `pdf()` | 返回 `{ open(source, options?) }`：`source` 接受 `{ data: Uint8Array \| ArrayBuffer \| Blob }` 或直接字节，宿主自动配置 worker、`cMapUrl`、`cMapPacked`，返回 `{ numPages, getPage(n), getOutline?, destroy() }` |

```js
const svg = await ctx.render.diagram("flowchart LR\n  A --> B");
const html = await ctx.render.math("\\frac{a}{b}", { display: true });
const pdf = await ctx.render.pdf();
const doc = await pdf.open(new Uint8Array(await (await ctx.vault.readBlob("paper.pdf")).arrayBuffer()));
const page = await doc.getPage(1);
const viewport = page.getViewport({ scale: 1.5 });
await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;
await doc.destroy();
```

### `ctx.manifest` — 只读清单

宿主解析后的 manifest（`id`、`name`、`version`、`permissions` 等）。只读，改它不会影响已注册的插件。
`beta: true` 会在插件管理器显示 Beta 徽章；`defaultEnabled` 只对内置/官方插件生效（用户手动开关后以用户设置为准）。

**平台字段（v1.30）**：manifest 可声明 `platforms: ["desktop" | "web" | "android"]`
（可选别名 `windows`/`mac`/`linux` → `desktop`、`browser`/`pwa` → `web`、`mobile` → `android`），
或兼容 Obsidian 的 `isDesktopOnly: true`（等价于 `platforms: ["desktop"]`）。不写表示全平台可用。
插件在 `ctx.manifest.platforms` 可读到规范化后的数组。声明不包含当前平台的插件会在加载前被拒绝：
安装/启用时抛出说明原因的错误，已装插件跳过激活并在列表里标记失败；插件页显示平台徽章并禁用开关。

---

## 内置插件 vs 第三方插件

内置插件也用本文这套 `ctx`，区别只有分发方式和默认状态：

| | 内置 | 第三方 |
|---|---|---|
| 位置 | 随应用打包 | 磁盘 `main.js` |
| 默认 | 启用 | 关闭 |
| 可卸载 | 否（可禁用） | 是 |

内置的日历、图床、大纲等插件都按这套接口实现；需要参考完整插件时，可以读
[morz-reading-progress](https://github.com/cumany/morz-reading-progress) 的源码。

## 契约（务必遵守）

### ✅ 可以

- 命令、面板、状态栏、Ribbon、Notice
- 状态栏/面板/浮动卡的主动刷新（`refresh()`）与设置变更订阅（`settings.onChange`）
- 受控关键词/正则高亮（`ctx.editor.highlight`）：只读 mark，不替换文本
- 编辑器直控（`ctx.editor.view / registerExtension / runCommand / cm`，v1.2）：
  CodeMirror 6 官方 API；高层需求优先用 `ctx.active` / `highlight()`
- 插件服务（`ctx.services`）：按 id 获取内置插件能力，提供方停用自动失效
- 统一 AI 接口（`ctx.ai`，v1.28，需 `ai` 权限）：复用 AI 助手已配置的 provider/密钥，
  可流式补全或托管插件自己的工具循环；插件自带提示词与工具
- 插件私有存储（`ctx.storage`）与按文档分组
- 生命周期清理（`ctx.lifecycle`）、插件内事件（`ctx.events`）、防抖/节流
- vault 读写、元数据查询、编辑器文本插入/替换、滚动进度
- 用 `ctx.theme.variable()` 取色，自动适配亮/暗与第三方主题
- 插件自建 body 浮层（`document.body.append`，v1.9）：适合需要脱离编辑区 / 宿主卡片的浮层（如桌宠）。
  约定：外层 `position:fixed` + `pointer-events:none`，只有卡片 `pointer-events:auto`；
  z-index 压在模态（900）/ 命令面板（950）之下（桌宠用 40）；`ctx.onDispose` 清掉自己创建的节点、
  注入的 `<style>`、定时器、WebGL 与 composition 监听。参考 `plugins/pet/src/glue.js`。

### ❌ 不可以 / ⚠️ 自负区

| 限制 | 原因 |
|---|---|
| 依赖 Morz 内部实现：`window.app`、`MarkdownEditor` 实例、私有 state field、`.md-*` 类名细节 | 不在契约内，随时可能变；直控请走 `ctx.editor` |
| 创建全屏 / 覆盖性 / 拦截全局点击的 DOM | 会让整个界面点不动；小范围浮层（如桌宠）用 `ctx.ui.floating({ scope: "app" })`，或插件自建 body 浮层（见上） |
| 同步阻塞超过一帧（>16ms） | 卡死主线程，浏览器可能直接崩溃 |
| ⚠️ 用 `view()` 直接改编辑器渲染结构（块替换/隐藏行/重排 DOM） | **自负区**：能力上可行，但破坏所见即所得映射与撤销语义，宿主不做兼容保证；文本修改用 `ctx.active`，只读高亮用 `ctx.editor.highlight` |

### 失败隔离

`activate()` 抛错 → 宿主**回滚该插件注册的一切**（命令/面板/状态栏/监听/CM6 扩展），
其他插件与编辑器不受影响；该插件在管理界面标记为未启用，可修正后重试。

插件自己 append 到 `document.body` 的节点不在宿主回滚范围内——这是有意的：浮层的生命周期归插件。
在 `activate` 的 catch 与 `onDispose` 里调用同一个 cleanup 即可：删层、删卡片、删注入的 `<style>`、
`api.destroy()`、清定时器与 composition 监听。宿主不会重复回收，也不会阻止插件自管。

**关于扩展内部异常（重要）**：宿主能兜住的是"装载失败"——`setSdkExtensions` 的重配置
出错会被捕获。但扩展**运行期**回调（`ViewPlugin.update`、`StateField.update`、装饰构建）
在 CodeMirror 事务内部执行，**宿主无法隔离**：抛错会中断当次编辑器更新。
请在每个回调里自行 `try/catch` 并静默降级，不要在 update 里向外抛。

### UI 克制（产品规则）

流畅、体验、界面美观是一等公民——插件的 UI 足迹由宿主约束，而不是靠插件自觉：

| 规则 | 行为 |
|---|---|
| 面板默认隐藏 | `ctx.ui.panel` 注册的右栏 tab 默认不出现；用户在右栏空白处右键勾选后才挂载，勾选状态随布局持久化 |
| 状态项默认显示 | `ctx.ui.statusBar` 注册的条目默认出现；用户可在状态栏右键「插件状态项」逐个隐藏。多状态项插件请声明稳定的 `spec.id` |
| 右键二级化 | `ctx.ui.menu` 贡献的菜单项一律收进「插件」二级子菜单，主菜单不随插件数量膨胀 |
| 文件树右键二级化 | `ctx.ui.fileTreeMenu` 同样进「插件」二级子菜单；装饰只改图标/徽标/颜色/提示，不接管行渲染 |

这些规则由宿主强制（声明 `defaultVisible: true` 的第三方面板同样默认隐藏），
内置插件的面板不受影响（默认布局是产品决策）。插件设计上应该假设
"注册即显示"不存在——把入口做成命令 + 面板/状态项，让用户按需开启。

### 插件界面与样式契约（v1.30）

插件界面要看起来是 Morz 的一部分，而不是嵌进来的第三方网页。宿主负责外壳，插件只填内容：

| 场景 | 宿主提供 | 插件要求 |
|---|---|---|
| 主区域视图（默认） | `.plugin-view-header`：41px 标题栏（图标 16 / 标题 14 / 关闭按钮），`box-sizing:border-box`，底边 `--ui-border` | 不要在 `render()` 里再画标题栏；改标题用 `view.setTitle()` |
| 主区域视图（操作） | `ViewSpec.toolbar(host)`：同一行 41px 工具条，底色 `--toolbar-bg` | 按钮用 `.toolbar-button`（32×30、图标 18、圆角 6）、分隔用 `.toolbar-sep`；不要再加关闭按钮（标签栏已有 ×） |
| 沉浸视图 | `headerless: true` 不渲染标题栏 | 自绘顶部栏必须高 `var(--mz-chrome-height, 41px)`、`--ui-border` 底边、左右 8–12px，不许另造 48/52px 头部 |
| 右栏面板 | `.rp-head` 与 tab 由宿主渲染 | 面板内容从主体开始，不要再画第二条标题栏 |
| 内容容器 | `.plugin-view-body` 默认 16px 内边距、独立滚动 | 需要贴边内容时在 `render` 里对 container 设 `padding:0; overflow:hidden`，不要覆盖全局 `.plugin-view-*` 规则 |

样式取值：

- **颜色**：`--ui-bg` / `--ui-text` / `--ui-strong` / `--ui-panel` / `--ui-border` /
  `--ui-hover` / `--ui-accent` / `--ui-on-accent`；迁移旧插件可用 Obsidian 别名
  （`--background-primary`、`--text-normal`、`--interactive-accent` 等）。不要写死颜色。
- **几何 / 字号 / 动效**：`--mz-*`（圆角 4/6/8/12/16/pill、控件 24/28/32/36、触摸 44、
  图标 12/14/16/18/20、字号 11/12/13/14/16、间距 4 基数、`--mz-chrome-height: 41px`、
  `--mz-motion-fast/base`）。面向旧宿主带 fallback：`var(--mz-radius-sm, 6px)`、
  `var(--mz-chrome-height, 41px)`。
- **复用宿主组件**：`.toolbar-button`、`.toolbar-sep`、`.button` / `.button-primary` /
  `.button-danger`、`.text-input`、`.menu-item`、`.icon-button`。
- **状态**：hover 包在 `@media (hover: hover) and (pointer: fine)`；焦点可见（2px accent 环）；
  纯图标按钮 `title`/`aria-label`，开关补 `aria-pressed`/`aria-expanded`；粗指针主要入口
  ≥44px、密集工具 ≥40px；`prefers-reduced-motion` 下关闭非必要过渡。
- **主题边界**：主题只提供颜色 / 字体 / 正文排版变量；`--mz-*` 由宿主维护，主题和插件都不要
  覆盖。AI 类插件同样使用主题 accent，不用紫色渐变或玻璃拟态另起品牌。

宿主壳基准高度（都含 1px 底边，2026-12-20 定版）：标题栏 41px、左侧栏 tab 行 41px、
右栏 `.rp-head` 41px、编辑工具栏 41px、插件视图标题栏 41px（`--mz-chrome-height`）。

### 性能守护（watchdog）

插件持续占用主线程会被自动归因与处置，监控本身只在插件回调里计时
（core 索引/渲染路径不归因到插件），开销可忽略：

| 阈值 | 值 |
|---|---|
| 单次回调 | > 400ms 记 1 次违规 |
| 累计 | 任一插件 10s 窗口内同步耗时 > 600ms 记 1 次违规 |

- **首次违规**：每会话一次 toast 提醒（带「停用插件」按钮）。
- **第三方插件**：5 分钟内 3 个独立窗口违规 → **自动停用** + toast 说明；
  管理器卡片显示「已自动停用（性能）」徽章，手动重开即恢复。
- **内置插件**：只升级提醒，永不自动停（产品功能不静默消失）。
- **防误伤闸门**：索引进度指示可见时不升级（大库批量改动的事件风暴不背锅）；
  启动后 15s 冷静期；升级需要跨窗口复现（一次性重命令不会被停用）。
- 升级动作全部进入**诊断日志**（kind: `plugin`，自动带现场快照与操作轨迹）。

### 遇到卡顿：取证两条路

- **保存现场**：命令面板搜「保存现场」——立即导出
  完整报告（操作轨迹、错误、守护明细、当前主题/插件快照），可发给维护者/AI 分析。
- **记录 60 秒**：命令面板搜「记录 60 秒」——武装低阈值采样（长任务 +
  掉帧 + 内存）抓复现现场，结束自动提示导出。录制期间状态栏显示倒计时角标，
  点击即这两个入口 + 打开日志文件夹。只记本机，无远程上报。

---

## 给 AI 的生成模板

把下面这段作为 prompt 前缀，AI 就能一次生成可运行的插件：

```
为 Morz 写一个插件，产出两个文件：

1) manifest.json，字段：id / name / nameI18n / version / description / descriptionI18n / category / icon（可选） / sdk:1 / permissions
   name 与 description 写英文规范名；nameI18n 和 descriptionI18n 必须包含 zh：
   { "name": "My plugin", "nameI18n": { "zh": "我的插件" }, "description": "...", "descriptionI18n": { "zh": "..." } }
   category 只能取 editing / navigation / data / files / visualization / ai / appearance / integration / fun / other 之一，单值
   permissions 只能取 "vault:read" | "vault:write" | "workspace" | "editor:insert" | "editor:highlight" | "editor:direct" | "editor:word-segmenter" | "views" | "settings" | "http" | "tools" | "ai"

2) main.js，格式严格为：
   module.exports = { async activate(ctx) { ... } }
   只能使用 ctx.vault / ctx.active / ctx.meta / ctx.ui / ctx.settings / ctx.theme / ctx.editor / ctx.i18n（AI 功能用 ctx.ai，先声明 "ai" 权限）
   使用 ctx.ai 前先 feature-detect 并调用 status()；插件自己提供 system prompt、messages 与 tools，不要假设宿主会注入 AI 助手记忆/库工具
   所有用户可见文案必须 en + zh 成对：ctx.i18n.t("key", { en: "English", zh: "中文" })
   缺少中文视为未完成；不要在模块顶层缓存语言或写死单语字符串
   禁止：window.app、DOM 覆盖层、同步长循环；不要用 view.dispatch 改渲染结构（自负区）
   ctx.ui.* 的每个注册要能被宿主自动回收（不用手动清理）

需求：<在这里描述功能>
```

---

## 调试

| 现象 | 排查 |
|---|---|
| 插件列表里有但没反应 | 打开控制台看 `[plugin-manager] load …` 的错误 |
| 命令找不到 | 命令 id 是 `<插件id>:<命令id>`，在命令面板搜插件名 |
| 面板空白 | `render()` 返回了 `undefined`；要 `return` 一个元素 |
| 启动被跳过 | 插件系统是**默认关闭**的；设置 → 第三方插件 → 打开开关 |

---

## 与 Obsidian 兼容层的关系

宿主内部有两套通道，但方向不同：

| | Native SDK（本文档） | Compat 层 |
|---|---|---|
| manifest 标记 | `"sdk": 1` | 无（或 `sdk` 缺失） |
| 拿到的 API | `ctx`（窄接口） | `Plugin` 基类 + `window.app` |
| 定位 | 长期维护的插件 | 迁移期的对照工具 |
| 稳定性 | 契约保证 | 冻结的 best-effort，不承诺免改造运行 |
| 适用 | **新插件、准备维护的移植插件** | 临时跑旧代码、对照行为 |

Compat 层只覆盖一部分常用 API（L1/L2 的一部分），**L3/L4 不保证**：编辑器装饰、
`.view-content` DOM、CM5 的 `registerCodeMirror`、`registerEditorSuggest`、复杂
workspace 布局都不能依赖。迁移的最终产物必须是用 `ctx` 重写的 Native SDK 插件；
兼容层只是帮你把旧代码先跑起来、对照行为。具体流程见
[[PLUGIN-DEVELOPMENT#从 Obsidian 插件迁移|插件开发 › 从 Obsidian 插件迁移]]。

---

## 外部工具（v0.1，宿主 0.3.15 起）

宿主提供 `ctx.tools`：工具目录由宿主维护（Neovim / pandoc 等），插件按 id 取用，
下载、校验、执行全在宿主；插件拿到 `run()`（一次性命令）与 `spawn()`（长驻双向 stdio），
不拿可执行路径、URL 或 env。清单形态与 `http` + `network` 同构：

```json
{ "permissions": ["tools"], "tools": ["neovim"] }
```

- `ctx.tools` 是**可选字段**：旧宿主与 Web/Android 上为 `undefined`，必须 feature-detect。
- **v1.14 已落 `ctx.editor.onViewChange`**（需要 `editor:direct`）：订阅时先回调一次
  当前视图，之后分屏聚焦 / 标签切换 / 文档替换再回调；旧宿主没有该事件时只有首次回调。
  `ctx.tools` 宿主侧已实现（目录当前是 Neovim 0.12.7）。
- 完整契约（API、错误码、审核要求、禁止事项）：[PLUGIN-TOOLS-CONTRACT.md](PLUGIN-TOOLS-CONTRACT.md)
- 内部设计与发布流程：仓库 `docs/plans/host-tools-runtime.md`
- 可以按契约开发并发布市场；`minAppVersion` 写 0.3.15 或更高。
