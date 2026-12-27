# Morz 插件开发 / Obsidian 迁移：给 AI 的速查

> 先读这一页，再动手。完整文档：
> - 插件开发：https://morz.app/docs/plugin-development
> - API 全表：https://morz.app/docs/plugin-sdk
> - 主题开发：https://morz.app/docs/theme-development
- 插件 / 主题发布：https://morz.app/docs/publishing
  （作者在自己的 GitHub 仓库发布：根目录 `manifest.json` + 入口文件 + Release tag + topic
  `morz-plugin` / `morz-theme`，扫描器自动收录；**不需要向官方仓库提 PR**）

## 0. 一句话

Morz 插件 = `manifest.json` + `main.js`。`main.js` 导出 `activate(ctx)` / `deactivate()`，
只通过 `ctx` 使用宿主能力；没有 `import`，没有 `require`，不需要构建步骤。

## 1. 先判断任务

- **写新插件**：直接用 Native SDK。
- **迁移 Obsidian 插件**：目标是**转换**，不是让原插件在 Morz 里原样运行。Obsidian
  兼容层已冻结，只用于对照旧行为；最终产物必须是用 `ctx` 重写的 Native SDK 插件。
- **写/改主题或样式片段**：完整主题或可混搭模块见 §9；不要改 `src/obsidian/` 兼容层。

## 2. 硬约束（违反即失败）

- **用户可见文案至少中英双语**：manifest 的 `nameI18n.zh` / `descriptionI18n.zh` 必须有，
  `main.js` 里的命令名、面板标题、设置项、按钮、通知用
  `ctx.i18n.t(key, { en: "English", zh: "中文" })`。只写英文会让中文用户看不懂，
  只写中文会让英文用户看到中文；缺中文视为未完成。
- README 要分语言就放 `README.zh.md`（或 `README_zh.md` / `README.zh-CN.md` 等）；
  中文界面优先读中文文件，缺失回退 `README.md`，不会自动翻译。
- 只能使用 `ctx`；禁止 `window.app`、编辑器实例、私有 state、内部类名。
- 禁止 `.view-content`、`.cm-editor` / `.cm-content` 的全局 DOM 补丁。
- 禁止 Node / Electron（`fs`、`path`、`child_process`、`electron.remote`）。
- 禁止插件自带或下载可执行二进制；外部程序只能用宿主目录里的 `ctx.tools`（0.3.15 起可用），
  并在 manifest 的 `tools` 里声明 id。契约见
  [PLUGIN-TOOLS-CONTRACT.md](docs/PLUGIN-TOOLS-CONTRACT.md)。
- 禁止全屏/覆盖性 DOM；禁止同步阻塞超过一帧（>16ms）。
- 所有注册由宿主自动回收；插件自建 DOM、外部监听、定时器用
  `ctx.lifecycle.add` / `ctx.onDispose` 清理。
- 异步错误自己 `catch`，用 `ctx.ui.notice(..., { kind: "error" })` 告诉用户。
- **界面像 Morz**：主区域视图由宿主画 41px 标题栏，不要在 `render` 里再画；操作放
  `ViewSpec.toolbar` 并复用 `.toolbar-button`；`headerless` 自绘顶部栏也必须 41px
  （`var(--mz-chrome-height, 41px)`）。颜色用 `--ui-*`，圆角/控件/字号用 `--mz-*`，
  不写死颜色或 5/7/9/10px 圆角、.5px 字号。

## 3. 输出契约

### manifest.json

```json
{
  "id": "morz.my-plugin",
  "name": "My plugin",
  "nameI18n": { "zh": "我的插件" },
  "version": "1.0.0",
  "description": "One line about what it does",
  "descriptionI18n": { "zh": "一句话说明" },
  "category": "editing",
  "author": "Author",
  "sdk": 1,
  "minAppVersion": "0.3.15",
  "permissions": ["vault:read", "workspace"],
  "network": ["https://api.example.com/*"]
}
```

`id` 建议以 `morz.` 开头（如 `morz.my-plugin`），不是硬约束；已有不带前缀的 id 继续有效，发布后不要修改，也不要复用官方内置插件已有 id。

`minAppVersion` 写核心版本（0.4.x），不要写免费线展示的 0.2.x；取实际测试通过的最低 `0.4.x`。

`name` / `description` 写英文规范名，`nameI18n` / `descriptionI18n` 至少提供 `zh`；
宿主用 `manifestName()` 按界面语言显示，插件不要自己判断语言或写死中文。

`category` 是单值功能分类，只能取：
`editing` · `navigation` · `data` · `files` · `visualization` · `ai` · `appearance` ·
`integration` · `fun` · `other`。一个插件只选一个主用途；不要写 `builtin`、`sidebar`、
`all`，也不要改成多选数组。

权限按最小集取：

`vault:read` · `vault:write` · `workspace` · `editor:insert` · `editor:highlight` ·
`editor:direct` · `editor:word-segmenter` · `views` · `settings` · `http` · `tools` · `ai`

### main.js

```js
module.exports = {
  async activate(ctx) {
    // 所有用户可见文案都走 ctx.i18n，en + zh 成对提供
    ctx.ui.command({
      id: "insert-date",
      name: ctx.i18n.t("command.insertDate", { en: "Insert date", zh: "插入日期" }),
      run: () => ctx.active.insert(new Date().toISOString().slice(0, 10)),
    });
  },
  deactivate() {
    // 只清理插件自己创建、ctx 不管的资源
  },
};
```

回退顺序：精确语言 → 基础语言（`zh-Hant` → `zh`）→ `en` → key。缺少当前语言时自动
回退英文，但**不允许因此省掉中文**：中文是默认体验，缺 `zh` 的插件按未完成处理。

## 4. `ctx` 速查

| 要做什么 | 用 |
|---|---|
| 读写文件 / 监听文件变化 | `ctx.vault.read/write/create/rename/remove/on` |
| 当前文档文本 / 选区 / 光标 | `ctx.active` |
| 当前文档切换 / 滚动 | `ctx.active.onPathChange/onScroll` |
| 标题 / 反链 / 出链 / 全库元数据 | `ctx.meta.headings/backlinks/outgoing/pages/index` |
| 命令 / Ribbon / 状态栏 | `ctx.ui.command/ribbon/statusBar` |
| 右栏面板 / 浮动卡 | `ctx.ui.panel/floating` |
| 通知 / 剪贴板 | `ctx.ui.notice/copy` |
| 阅读 / 专注模式 | `ctx.ui.viewMode/setViewMode/onViewModeChange` |
| 右键菜单 / 文件树菜单 | `ctx.ui.menu/fileTreeMenu` |
| 拖放目标 / 发起拖拽 | `ctx.ui.dropTarget(el, { onDrop })` 接收 tree/files/text；`ctx.ui.startDrag(pointerEvent, payload, opts)`（v1.30，三端统一） |
| 设置表单 | `ctx.settings.defineSchema/get/set/onChange` |
| 运行状态 / 缓存 | `ctx.storage`（默认只本机；跨设备进度用 `ctx.storage.scope("progress", { sync: true })`） |
| 代码块渲染 | `ctx.markdown.codeBlock`；内层代码块复用宿主用 `ctx.markdown.renderCode` / 整段 Markdown 用 `ctx.markdown.render`（v1.29） |
| 自定义嵌入（`![[file.ext]]`） | `ctx.markdown.embed([".canvas"], (el, ctx) => …)`（v1.30；ctx.mode 区分 editor/reading/export） |
| HTML → Markdown | 小片段用 `ctx.markdown.toMarkdown(html, opts)`；大文件 / 内嵌图片用 `ctx.markdown.toMarkdownAsync(source, opts)`（v1.29，返回 `{ markdown, images, kind }`） |
| 只读高亮 | `ctx.editor.highlight` |
| 装饰 / keymap / CM6 扩展 | `ctx.editor.registerExtension`（`editor:direct`） |
| 接收 `morz://plugin/<id>` 外部链接 | `ctx.links.on(cb)`（v1.27；旧宿主为 `undefined`） |
| 复用 AI 助手已配置的模型/密钥 | `ctx.ai.status()/complete()/run()`（v1.28，需 `permissions: ["ai"]`；插件自带提示词与 tools，`ctx.ai.tools()` + `hostTools` 可复用宿主只读工具） |
| 复用内置格式命令 | `ctx.editor.runCommand` |
| 主区域自定义视图 | `ctx.views.register`（v1.30 支持 `accepts` 文件类型路由 / `file` / `beforeClose` / `keymap`） |
| 图标目录 | `ctx.ui.icons.list()` / `render(name, size?)`（v1.30，内置 + Lucide 图标） |
| 命令枚举 / 执行 | `ctx.commands.list({ includeHidden?, includeDisabled? })` / `run(id)` / `onChange(cb)`（v1.30，含内置与所有插件命令） |
| 文件读写事务 / 链接 / 媒体 URL | `ctx.vault.process / mkdir / uniquePath / resolveLink / resourceUrl`（v1.30） |
| 公式 / Mermaid / PDF 渲染 | `ctx.render.math / diagram / pdf`（v1.30，复用宿主库） |
| 打开文档 | `ctx.openFile` |
| 网络请求 | `ctx.http.request/json`（REST/JSON 文本；`responseType:"bytes"` 可下载二进制资产） |
| 图表工具栏 | `ctx.markdown.diagramControls(host)`（复用 mermaid 的缩放/全屏，别自造） |
| 每日笔记 | `ctx.daily` |
| 图床上传器 | `ctx.images.registerUploader` |
| 图片压缩 / 缩放 | `ctx.images.compress(blob, { type, quality, maxEdge })` |
| 定时器 / 防抖 / 节流 | `ctx.timers` |
| 主题变量 / 暗色判断 | `ctx.theme`（v1.30 起可用 Obsidian 变量别名 `--background-primary` 等） |
| 平台限制 | manifest `platforms: ["desktop"]` 或 `isDesktopOnly: true`（v1.30；不兼容平台拒绝加载） |
| 插件界面多语言 | `ctx.i18n.t(key, { en, zh })` / `ctx.i18n.language()`（自带译文，宿主只做回退） |

## 5. Obsidian → Morz 映射

| Obsidian | Morz | 备注 |
|---|---|---|
| `Plugin.onload/onunload` | `activate(ctx)` / `deactivate()` | 清理用 `ctx.lifecycle` |
| `addCommand` | `ctx.ui.command` | `checkCallback` 在 `run` 里判断 |
| `addRibbonIcon` | `ctx.ui.ribbon` | — |
| `addStatusBarItem` | `ctx.ui.statusBar` | 用返回句柄 `refresh()` |
| `addSettingTab` / `Setting` | `ctx.settings.defineSchema` | 不移植 Obsidian 表单 DOM |
| `Modal` | `ctx.ui.floating` / `panel` / `settings.openForm` | 没有通用 Modal |
| `Notice` | `ctx.ui.notice` | — |
| `loadData/saveData` | `ctx.settings` + `ctx.storage` | 配置与状态分开 |
| `app.vault.*` | `ctx.vault.*` | 不用 `Vault.adapter` |
| `app.metadataCache.*` | `ctx.meta.*` | 不暴露原始 cache 形状 |
| `app.workspace.getActiveFile` | `ctx.active.path()` | — |
| `app.workspace.openLinkText` | `ctx.openFile` | — |
| `registerMarkdownCodeBlockProcessor` | `ctx.markdown.codeBlock` | 导出管线也会调用 |
| `registerEditorExtension`（CM6） | `ctx.editor.registerExtension` | 运行期异常自己 catch |
| `Editor` 文本操作 | `ctx.active` | 不改 DOM 选区 |
| `requestUrl` | `ctx.http` | REST/JSON 文本 + 二进制下载（sha256 校验后实例化）；Web 受 CORS |
| `moment` | 自带日期库 / 原生 `Date` | SDK 没有 `require` |
| `Platform` / `isDesktopOnly` | 无对应 | 不要保留平台分支 |
| `registerCodeMirror`（CM5） | 不支持 | 用 CM6 重写或放弃 |
| `registerEditorSuggest` | 不支持 | 用 CM6 autocomplete 重写或放弃 |
| `registerMarkdownPostProcessor` | 不支持 | 改成代码块/视图或放弃 |
| `electron` / Node 模块 | 不支持 | 重写或放弃 |

## 6. 转换流程

1. **列功能**：命令、Ribbon、状态栏、面板/视图、设置、代码块、编辑器行为、数据、网络。
2. **逐项映射**：按上表标“直译 / 部分 / 重写 / 不支持”；不支持的不要用兼容层硬绕。
3. **写 manifest**：`sdk: 1` + 最小权限。
4. **写 activate**：设置 → 命令/UI → 数据/网络 → 编辑器，按这个顺序装配。
5. **重写编辑器行为**：只读高亮用 `ctx.editor.highlight`；装饰/keymap 用 CM6 扩展；
   文本修改用 `ctx.active`。
6. **重写设置/面板**：`ctx.settings.defineSchema`、`ctx.ui.panel` / `floating`；
   不自建全屏 Modal。
7. **验收**：按用户可见流程跑，不看“能加载”。

## 7. 不要迁移的情况

- 核心依赖 CM5、`registerEditorSuggest`、`.view-content` / `.cm-*` DOM 结构；
- 核心依赖 `registerMarkdownPostProcessor` 的全局改写；
- 核心依赖任意 workspace leaf/split/拖拽布局；
- 核心依赖 Node/Electron、二进制/流式/多部分上传下载；
- `isDesktopOnly` 且没有 Web 替代路径；
- 迁移成本高于重写。

## 8. 验收清单

- [ ] 命令能搜到并执行；Ribbon/状态栏入口正常，卸载后消失；
- [ ] 所有用户可见文案有 en + zh（manifest 的 `*I18n` 与 `ctx.i18n.t`），中文界面无英文、英文界面无中文；
- [ ] 面板/视图能开、刷新、关闭，不遮挡编辑器；
- [ ] 设置能保存、重载恢复；密钥不落明文；
- [ ] 文件读写、元数据、代码块渲染符合预期；
- [ ] 高亮/扩展生效，不破坏撤销与所见即所得；
- [ ] 断网/报错有用户可见提示，不白屏；
- [ ] 停用后无残留监听、定时器、DOM、编辑器扩展；
- [ ] 桌面与 Web（如目标包含）都跑过主要流程。

## 9. 主题 / 样式片段开发速查

- **完整主题**：公开仓库根目录放 `manifest.json` + `theme.css`（可选 `theme-dark.css` /
  `theme-light.css` / `export.css` / `assets/`），打与 `manifest.version` 一致的 tag；
  仓库 topic 用 `morz-theme`，市场会自动发现，不需要提 PR。
- **可混搭主题**：额外提供 `modules/<slot>.css`（+ 可选 `<slot>-dark.css` / `<slot>-light.css`）。
  11 个槽位：`colors`、`typography`、`headings`、`code`、`lists`、`quote`、`tables`、`misc`、
  `sidebar`、`titlebar`、`statusbar`，另可有 `base`（光标/默认字体与主 `@settings`，不参与混搭）。
  文件名就是槽位名，`manifest.json` 与市场索引都要列出相同的 `slots`。
- **样式片段（`kind: "style"`）**：只提供 `manifest.json` + `modules/<slot>.css`（可带明暗补丁），
  不写 `theme.css`、不能当底主题，只作为混搭来源；`slots` 必须非空，发布时
  `manifest.json` 与索引条目都要写 `"kind": "style"` 和相同 `slots`，并写
  `minAppVersion >= "0.4.0"`。装好后出现在「已安装样式」区，不会替换当前主题。
- **一个仓库多个样式片段（合集仓库）**：根目录不放 `manifest.json`，每个片段一个顶层子目录
  （`manifest.json` + `modules/<slot>.css` + 可选 `preview.png`），整个仓库仍用一个 `morz-theme` topic
  和 Release tag；索引条目的 `repo` 相同，但 `manifest` 指向各自子目录（如 `colored-folders/manifest.json`），
  `preview` 写仓库根相对路径（如 `colored-folders/preview.png`）。扫描器与 `validate.mjs` 都会校验
  `kind` / `slots` / `minAppVersion >= 0.4.0` 并拒绝重复的 `repo` + `manifest` 组合。
- **槽位设置项**：模块 CSS 可带 Style Settings 注释块（`/* @settings ... */`），每个可配置项
  标 `slot: <槽位>`；用户混搭该槽位后会看到对应设置，混搭下拉里该来源名前会自动标 `⚙`。
- **外壳背景约定**：`sidebar` / `titlebar` / `statusbar` 混搭时默认「背景色跟随主题」，
  组合器会追加背景覆盖（侧栏取 `--ui-panel`，标题栏/状态栏取
  `--ui-titlebar-bg` / `--ui-statusbar-bg` 回退 `--ui-bg`）。外壳模块不要写死背景色或只依赖
  自己 `colors` 模块里的私有变量；主题若想固定自己的标题栏/状态栏底色，在 `colors` 模块定义
  `--ui-titlebar-bg` / `--ui-statusbar-bg`（如 Blue Topaz 取 `var(--bt-sidebar)`）。
- **通用字段**：`id`（务必写，稳定不变）、`name` / `nameEn`、`version`、`author`、
  `description`、`repo`、`homepage`、`preview`（建议 512×288）、`modes`、`kind`、`slots`、
  `minAppVersion`（写核心 `0.4.x`，不要写免费线 `0.2.x`）。市场索引条目必须带 `repo`、
  `version` 与 `tag`/`commit`；`repo` 也用于 README 说明弹窗和仓库入口。
- **README**：仓库放 `README.zh.md` / `README_zh.md` 等时中文界面优先读中文，缺失回退
  `README.md`；主题/样式片段的 README 在已安装卡片、混搭行、主题设置页和市场卡片都能直接打开。
- **校验与底线**：老式只有 `theme.css` 的整包主题继续保持可用；别改插件 SDK、`.md` 格式、
  `src/obsidian/` 兼容层。改主题模块后跑 `node scripts/theme-check.mjs <主题目录>`；
  发布规则与索引校验见 https://morz.app/docs/publishing 和 `registry/validate.mjs`。
- 详细主题规范：https://morz.app/docs/theme-development

## 10. 参考

- 完整插件开发：https://morz.app/docs/plugin-development
- API 全表：https://morz.app/docs/plugin-sdk
- 主题开发：https://morz.app/docs/theme-development
- 插件 / 主题发布：https://morz.app/docs/publishing
  （作者在自己的 GitHub 仓库发布：根目录 `manifest.json` + 入口文件 + Release tag + topic
  `morz-plugin` / `morz-theme`，扫描器自动收录；**不需要向官方仓库提 PR**）
- 公开插件示例：https://github.com/cumany/morz-reading-progress
- 图床插件示例：https://github.com/cumany/morz-image-host
