---
aliases:
  - 插件开发
---

# 插件开发

Morz 有两种插件：**原生 SDK 插件**（推荐）和通过 Obsidian 兼容层加载的旧插件（仅供迁移对照）。本文只讲前者。

先说清边界：**Obsidian 兼容层不是“免改造运行 Obsidian 插件”的兼容承诺**，也不是
Morz 的插件方向。它的用途是**迁移**——把已有 Obsidian 插件的功能拆出来，对照 SDK
重写成 Morz 插件；兼容层只提供一部分 `obsidian` API 的形状，方便旧代码先跑起来、
对照行为，并且已经冻结。新插件和准备长期维护的移植插件，都应该直接落在 Native SDK 上。

当前状态（如实）：兼容层覆盖命令、Ribbon、状态栏、设置、数据读写、代码块和
简单面板/视图等一部分常用 API；编辑器装饰、复杂工作区布局、Node/Electron 能力
不在保证范围内。内部回归基线是真实插件 9/11、移植样例 26/68——这不是兼容率承诺，只是
“哪些地方还能用来对照”的参考。迁移验收以用户可见功能为准，不以 `onload` 不报错为准。

完整的 API 表在 [[PLUGIN-SDK|插件 SDK]]，这里讲怎么从零做一个能装、能调、
能发出去的插件。

## 插件长什么样

一个文件夹，两个文件：

```
morz-reading-progress/
├── manifest.json
└── main.js
```

`manifest.json`：

```json
{
  "id": "morz.reading-progress",
  "name": "Reading progress",
  "nameI18n": { "zh": "阅读进度" },
  "version": "1.0.0",
  "description": "Show the current document's word count and reading time in the status bar",
  "descriptionI18n": { "zh": "在状态栏显示当前文档的字数与预计阅读时间" },
  "category": "editing",
  "author": "Your name",
  "sdk": 1,
  "permissions": ["workspace", "settings"]
}
```

| 字段 | 说明 |
|---|---|
| `id` | 唯一 id，建议只使用小写字母、数字、`.`、`-`、`_`（以字母或数字开头）。**建议以 `morz.` 开头**（如 `morz.my-plugin`），不强制；已有不带前缀的 id 继续有效。发布后不要修改，也不要复用官方内置插件已有 id。同一个 id 视为同一个插件 |
| `sdk` | 必须是 `1`，否则会被当成 Obsidian 兼容插件加载 |
| `main` | 入口文件名，默认 `main.js` |
| `styles` | 可选 CSS 文件名，例如 `"styles.css"`；原生插件不写就不会请求样式文件（用 `ctx.ui.addStyle` 注入时也不要写）。写 `false` 可显式关闭 |
| `permissions` | 需要的能力：`vault:read`、`vault:write`、`workspace`、`editor:insert`、`editor:highlight`、`editor:direct`、`views`、`settings`、`http`。不写等于全部放行，建议显式写 |
| `platforms` | 可选，声明支持的平台：`["desktop"]` / `["desktop", "android"]` 等，取值为 `desktop`、`web`、`android`（也接受 `windows`/`mac`/`linux`、`browser`/`pwa`、`mobile` 别名）。不兼容的平台会拒绝安装/启用；兼容 Obsidian 的 `isDesktopOnly: true` 等价于只支持桌面 |

`main.js` 是 **CommonJS/IIFE** 脚本（不是 ES module，不能写 `import`），导出 `activate(ctx)`，
可选导出 `deactivate()`：

```js
module.exports = {
  async activate(ctx) {
    // 注册命令、面板、状态栏……
  },
  deactivate() {
    // 释放自己申请的定时器、事件、DOM
  },
};
```

## 从零写一个：阅读进度

`main.js`：

```js
module.exports = {
  async activate(ctx) {
    // 1) 设置：每个插件有独立的持久化空间
    const settings = { speed: 300, ...(await ctx.settings.get()) };

    // 2) 命令 + 快捷键
    ctx.ui.command({
      id: "reset-speed",
      name: "重置阅读速度",
      run: async () => {
        settings.speed = 300;
        await ctx.settings.set({ speed: 300 });
        ctx.ui.notice("阅读速度已重置为 300 字/分钟");
      },
    });

    // 3) 状态栏：text 是函数时，文档变化会自动重算
    ctx.ui.statusBar({
      text: () => {
        const text = ctx.active.text();
        if (!text.trim()) return "";
        const words = (text.match(/[\u4e00-\u9fa5]|[A-Za-z0-9]+/g) ?? []).length;
        const minutes = Math.max(1, Math.round(words / settings.speed));
        return `${words} 字 · 约 ${minutes} 分钟`;
      },
      title: "由「阅读进度」统计",
      onClick: () => ctx.ui.notice(`当前速度：${settings.speed} 字/分钟`),
    });

    // 4) 面板：按标签列出文档（meta.index 是现成的查询原语）
    ctx.ui.panel({
      id: "by-tag",
      name: "按标签浏览",
      icon: '<path d="M3 12V5a2 2 0 0 1 2-2h7l9 9-9 9z"/><circle cx="8" cy="8" r="1.5"/>',
      render: async () => {
        const wrap = document.createElement("div");
        wrap.style.padding = "8px";
        const files = await ctx.meta.index({ tag: "project" });
        if (!files.length) { wrap.textContent = "没有带 #project 标签的文档"; return wrap; }
        for (const file of files) {
          const button = document.createElement("button");
          button.textContent = file.basename;
          button.style.cssText = "display:block;width:100%;text-align:left;border:0;background:none;padding:6px;border-radius:4px;cursor:pointer;font:inherit;";
          button.addEventListener("click", () => ctx.openFile(file.path, { newTab: true }));
          wrap.append(button);
        }
        return wrap;
      },
    });
  },

  deactivate() {
    // ctx.ui.* 注册的东西由宿主统一回收；这里只处理自己额外申请的
  },
};
```

要点：

- `ctx.ui.statusBar({ text })` 传函数时，宿主在文档变化时重算；传字符串就只显示一次。
- `ctx.ui.panel.render()` 每次打开面板都会重新调用，不要在闭包里缓存上一次的 DOM。
- `ctx.openFile(path, { newTab })`：`newTab` 对应界面上的 Ctrl/Cmd+点击语义。
- `ctx.settings.get()/set()` 返回的是纯 JSON，按插件 id 隔离。
- 绝大多数插件用 `ctx.` 上的窄接口就够了；需要 CodeMirror 视图本体时走
  [`ctx.editor` 直控](#编辑器直控cm6)（v1.2，需 `editor:direct` 权限），但 `window.app`
  和宿主内部对象仍然拿不到、也不应该用。

## 安装与调试

- **桌面插件目录（客户端为主）**：默认 `<appDataDir>/plugins/<插件>/`（manifest.json + main.js）。
  应用启动时自动扫描：新插件登记进列表（默认停用），改过的插件重启后读磁盘最新内容。
  设置 → 第三方插件 → 打开「已安装」右侧的图标：**刷新** / **打开目录** / **从本地文件夹安装** /
  **使用其他插件目录**。跟主题文件夹是同一套工作流。
- **安装**：从插件商店安装、或点「安装」图标选择本地插件文件夹；桌面端会把插件文件
  **复制到你的插件目录**（默认目录，或点「目录」图标指定的目录）。选到
  `.obsidian/plugins` 这类父目录时会批量识别。
- **使用其他目录**：点「目录」图标选一个目录即可（不使用默认插件目录时）；已打开的插件
  不会自动搬家，只是后续扫描/安装走新目录。
- **调试**：F12 打开开发者工具，插件里的 `console.log` 与宿主共用同一个控制台。
  激活失败会抛出带插件名的错误并回滚该插件注册的全部内容，不会拖垮其他插件。
- **打包**：把 `manifest.json` 和 `main.js` 放在压缩包根目录，或者直接分发文件夹。
- **发布**：把 `manifest.json` + `main.js` 推到一个公开 GitHub 仓库，打与 `manifest.version`
  一致的 Release tag，并给仓库加 topic `morz-plugin`。`cumany/morz-registry` 的扫描器每天自动发现
  并收录到社区索引，客户端默认市场直接读取——**不需要向官方仓库提 PR**。也可以在应用里通过
  「从仓库安装…」输入 `owner/repo` 直接安装。

### 更新与版本

- **`version` 是更新的唯一依据**：索引里的 `version` 必须大于已装 `manifest.version`，客户端才会
  显示“可更新”。没有 `version` 的条目只能安装，不能更新。
- **固定到一个 release tag**（推荐 `tag`，或 `commit`）：客户端按 `tag` 取文件，不会因为作者
  后来改了默认分支而装到不一致的版本。没有 `tag`/`commit` 时才回退默认分支。
- 更新版本：改 `manifest.json` 的 `version` → 打新 tag 并发 Release；扫描器下次刷新会自动更新
  市场条目，**不需要 PR**。插件数据（`data.json`）和设置不会因为更新被清掉；更新失败会自动回滚旧版本。
- 市场条目由扫描器从 manifest 生成，支持字段：`minAppVersion`、`permissions`、`sha256`（自动计算）、
  `homepage`、`changelog`、`icon`（一张图，128×128 推荐，市场显示 24px）；`trust` 由索引来源决定
  （社区索引为 `community`，官方精选由维护者设置）。插件不支持截图轮播。
- **`minAppVersion` 写核心版本（0.4.x），不是免费线展示的 0.2.x**：免费版客户端内部也用
  核心版本做兼容检查；写 `0.2.x` 会让老核心误判为兼容。取你实际测试通过的最低 `0.4.x`。
- 国内下载会自动走 jsDelivr / 公共 GitHub 加速线路（按延迟自动选）；作者不需要自己处理加速地址。

### 官方与社区索引

插件 / 主题市场默认读取**社区索引**：`cumany/morz-registry` 每天扫描带 `morz-plugin` / `morz-theme`
topic 的公开仓库自动生成（确定性校验 + 可选 AI 审核），市场统一展示，按 stars / 最近更新时间排序。

**官方内置 / 精选索引**（`cumany/Morz` 的 `registry/index.json`，本仓库 `public/registry/index.json`
是离线快照，主题用同一文件的 `themes` 数组）由 Morz 团队按需手工维护，随应用分发作为兜底；
普通作者不需要提 PR，按上面的 topic 方式自发布即可。


## 工作区与标签页

`ctx.workspace` 与 `ctx.tabs` 覆盖"多工作区 + 多标签"的操作：

```js
// 工作区：列出、当前、切换（可能需要授权）、打开磁盘文件夹（桌面）
const all = ctx.workspace.list();            // [{ id, name, kind }]
const now = ctx.workspace.current();
await ctx.workspace.switch(all[1].id);        // 失败返回 false
ctx.workspace.onChange(ws => refresh(ws));

// 标签页：读取、激活、新建、关闭、监听
const tabs = ctx.tabs.list();                 // [{ id, name, path, active, dirty }]
ctx.tabs.activate(tabs[0].id);
const id = ctx.tabs.create("# 新文档");        // 新建并激活，返回 id
await ctx.tabs.close(id);                     // 走"未保存"确认流程
ctx.tabs.onChange(() => rerender());
```

## 自定义文件类型视图（v1.30）

插件可以声明接管任意文件后缀，文件树、打开路径与链接跳转都会路由到插件视图：

```js
ctx.views.register({
  id: "canvas",
  name: "画布",
  accepts: [".canvas", ".excalidraw"],
  restoreOnReload: true,
  beforeClose(view) { return confirmDiscard(view.file); },
  keymap: { "Mod-s": () => saveAndReturnTrue() },
  render(container, view) {
    container.textContent = view.file || "未命名";
    view.setTitle(basename(view.file));
    return () => cleanup();
  },
});
```

- 后缀最长匹配优先（`.excalidraw.md` 胜过 `.md`），同后缀后注册优先；注销恢复。
- `ctx.vault.process/mkdir/uniquePath/resolveLink/resourceUrl/decodeDrag` 提供通用文件能力。
- 公式 / Mermaid / PDF 优先用 `ctx.render.math/diagram/pdf()` 复用宿主库，不要重复打包。
- `![[file.ext]]` 嵌入由 `ctx.markdown.embed([".canvas"], (el, context) => …)` 接管，
  实时预览 / 阅读 / 导出共用，`context.mode` 区分场景。
- 样式可直接使用 Obsidian 风格变量别名（`--background-primary`、`--text-normal`、`--interactive-accent` 等），
  宿主按当前主题注入；manifest 的 `platforms` 声明支持平台。
- 图标选择器用 `ctx.ui.icons.list()` / `render(name, size?)`；命令启动器或快捷键面板用
  `ctx.commands.list({ includeHidden?, includeDisabled? })` / `run(id)` / `onChange(cb)`，
  可枚举并执行内置和所有插件注册的命令。
- 接收文件树/系统文件/文本拖入用 `ctx.ui.dropTarget(element, { onDrop })`（三端统一，桌面壳
  原生拖放也按坐标路由）；从插件发起拖拽用 `ctx.ui.startDrag(pointerEvent, payload, opts)`。
- 完整 API 见 [[PLUGIN-SDK]]。

## 界面与样式一致性

插件不是独立网页，界面要对齐 Morz 外壳与既有组件，避免每个插件长成另一套产品：

- **别自己画标题栏**：主区域视图默认由宿主渲染 41px 标题栏（图标 + 标题 + 关闭）；
  需要操作按钮用 `toolbar(host)`，按钮加 `.toolbar-button`、分隔加 `.toolbar-sep`；
  只有画布 / 图谱这类沉浸视图才用 `headerless: true`，且自绘顶部栏也必须是 41px
  （`var(--mz-chrome-height, 41px)`）与 `--ui-border` 底边。
- **右栏面板**：标题和 tab 由宿主 `.rp-head` 承担，`render()` 直接从面板内容开始。
- **取色与尺寸**：颜色用 `--ui-*`（`--ui-bg` / `--ui-text` / `--ui-accent` / `--ui-border` 等），
  不要写死 hex；圆角 / 控件高 / 图标 / 字号 / 间距用 `--mz-*` token 并带 fallback
  （如 `var(--mz-radius-sm, 6px)`）。迁移旧样式可用 Obsidian 别名（`--background-primary` 等）。
- **组件复用**：`.button`、`.text-input`、`.toolbar-button`、`.toolbar-sep`、`.menu-item`、
  `.icon-button`。不要全局覆盖 `.plugin-view-*`；贴边内容在 `render` 里对 container 设
  `padding:0; overflow:hidden`。
- **交互状态**：hover 包在 `@media (hover: hover) and (pointer: fine)`；焦点可见；
  纯图标按钮有 `title` / `aria-label`；开关补 `aria-pressed` / `aria-expanded`；
  粗指针主要入口 ≥44px、密集工具 ≥40px；尊重 `prefers-reduced-motion`。
- 完整契约与基准值见 [[PLUGIN-SDK]] 的「插件界面与样式契约」。

## 脚本查询（dataviewjs）

内置 Dataview 插件支持 ```dataviewjs 代码块：脚本里用 `dv` 对象查询全库，
适合 DQL 表达不了的条件。`dv.el/table/list` 会自动插入输出区，页面名自动变成可点链接：

```js
const pages = await dv.pages("notes");          // front matter 已展开
const open = dv.where(pages, p => p.status === "doing");
const sorted = dv.sortBy(open, p => p.priority, "desc");
dv.table(["文件", "状态", "优先级"], sorted.map(p => [p.basename, p.status, p.priority]));
```

可用的 `dv` 方法：

- 取数：`pages(source?)`（`"folder"` / `#tag` / `[[note]]`）、`current()`、`page(path)`、`array(values)`
- 输出：`table(headers, rows)`、`list(items)`、`taskList(tasks, groupByFile?)`、`header(level, text)`、
  `paragraph(text)`、`span(text)`、`el(tag, text, { cls })`（兼容旧版 `el(tag, class, text)`）、
  `fileLink(path, embed?, display?)`
- 其他：`io.load/csv/json(path)`、`query/queryMarkdown(source)`、`tryQuery/tryQueryMarkdown(source)`、
  `markdownTable/List/TaskList`、`date(value)`、`open(path)`、`format(value)`、`compare/equal/clone`、
  `where(rows, fn)`、`sortBy(rows, key, dir?)`
- `luxon`：完整的 Luxon 命名空间（`DateTime` / `Duration` / `Interval`），按需加载，不拖累首屏。
  官方示例库的工时求和可直接用：`dv.luxon.Duration.fromISOTime(h)` → 相加（Duration 的
  `valueOf()` 是毫秒）→ `dv.luxon.Duration.fromMillis(sum)`；表格里的 Duration 会显示成
  「1 小时 30 分钟」而不是 `PT1H30M`。

`taskList` 的复选框在任务带 `path`/`line` 时会写回源文件（插件需声明 `vault:write`）。
`pages()` / `array()` 返回 **DataArray**，支持链式
`where / map / filter / sort(key, dir) / sortBy / groupBy / keyBy / distinct / limit / slice /
flatten / first / last / none / mutate / sum / min / max / mean / median / array`。
页面对象的 `file.tasks` / `file.lists` 也是 DataArray（`file.tasks.where(t => t.completed)` 可直接用）。

`mutate(fn)` 原地改写每个元素并返回自身，适合给页面补派生字段
（`dv.pages(...).mutate(p => p.total = ...)`）。

尚未对齐：`fileLink` 的嵌入渲染（目前是带 `!` 前缀的链接）。脚本异常会显示在该代码块内，
不影响其他块。

`dv.pages()` 和 DQL 都只读宿主的 **MetadataCache 增量索引**（`ctx.meta.pages()`），
不读正文、不自己全量解析：文件改动后索引只重解析变化的那篇，下一次查询直接拿到新值。
同一插件实例内页面投影缓存 1 秒（`meta.onChange` 立即失效），多个查询块共享一次投影；
`FROM ""` 仍受 200 篇上限保护。设置 → 插件 → Dataview 可调整：启用/禁用 DataviewJS、
DQL 单次匹配上限、TASK/表格/dv.pages 上限（已渲染的块刷新文档后生效）。
自己写聚合类插件时也用这个 API：

```js
const pages = await ctx.meta.pages();            // 全库；可选 { folder: "notes" }
pages[0].frontmatter;   // YAML front matter
pages[0].heading;       // 第一个一级标题（无则文件 basename）
pages[0].ctime;         // 创建时间（平台拿不到时回落为 mtime）
pages[0].ext;           // 扩展名（一般 "md"）
pages[0].tags;          // 正文 + frontmatter 标签（不带 #）
pages[0].inlineFields;  // `key:: value` / `[key:: value]`
pages[0].tasks;         // [{ line, text, state, checked, scheduled, deadline, priority }]
pages[0].lists;         // 所有列表项（含任务）
pages[0].inlinks;       // 反链来源路径
pages[0].outlinks;      // 出链目标（已解析为路径，未解析为原始 linkpath）
```

DQL 支持的子句：`FROM / WHERE / FLATTEN / SORT / GROUP BY / LIMIT`（顺序不限，表头可跨行）。
表达式内建 Dataview 常用函数：`date`、`dateformat`、`dur`、`choice`、`round`、`filter`、
`map`、`contains`、`default`、`length`；`date()` 返回 Luxon DateTime 并补了 `weekyear` / `week`
别名。标识符允许连字符（`cover-img`）与 `this`（当前页面）。表格/列表单元格按 Markdown/HTML
渲染（`![封面|50](url)`、`<div style=…>` 进度条都生效，走 `renderInline` 的 sanitize）。
frontmatter 支持一层嵌套映射（`wellbeing.mood`）。

DQL 的 `file.*` 字段：`path / name / basename / folder / ext / size / ctime / cday /
mtime / mday / day / heading / tags / etags / aliases / frontmatter / tasks / lists /
link / inlinks / outlinks`。
`size` 是 UTF-8 字节数；`tags` 会展开子标签，`etags` 保持原样；`day` 只从文件名日期或
frontmatter/行内 `date` 推导；`link / inlinks / outlinks` 是可点链接对象。

DQL 的默认范围与 Dataview 一致：**不写 FROM 查询当前文档**，`FROM ""` 查询整个库。
所有 ```dataview / ```dataviewjs 块 hover 时右上角出现 `</>`，点击回到源码编辑
（点击块内空白处也一样；块内的链接/按钮保留自己的点击行为）。

**性能兜底**（大库不拖死主线程，截断一律在块内提示）：

| 位置 | 上限 |
|---|---|
| DQL 单次查询 | 匹配 200 篇；超出只计算前 200 篇并提示用 `FROM` 缩小 |
| DQL `TASK` | 300 条任务（显式 `LIMIT` 小于 300 时按 `LIMIT`） |
| `dv.pages()` | 300 篇 |
| `dv.table` / `dv.list` | 500 行 / 500 项 |
| `dv.el` 输出 | 单块 800 个顶层节点、单段文本 20000 字符 |
| 脚本返回字符串 | 20000 字符 |

`dataviewjs` 是普通 JS，**同步死循环（`while (true)`）无法从宿主侧中断**——写脚本时
自己保证循环有终止条件；渲染量由上面的上限兜底。

## 数据视图（```data，小白路径）

不想写 DQL 时用 ` ```data ` 代码块：配置是 YAML，块本身是交互界面（排序/编辑/新建/展开）。
生成入口是 `/data` 斜杠指令或命令面板「插入数据视图」的**可视化构建器**（插件 `morz.dashboard`；整页拼装用 `dashboard` 块），
它会把配置写回 fence——所以视图是可以进 git、可以复制、AI 可以改的一段文本。

```yaml
title: 项目任务
source: 笔记/项目          # "" = 全库；"#标签" = 按标签
conditions:
  - { field: 状态, op: is, value: 进行中 }
columns: [状态, 截止]
sort: 截止
dir: asc
pageSize: 20
view: table                # table | list
```

数据视图和 Dataview 查询块共用同一套页面索引，不额外建缓存；配置始终写在
` ```dv ` 代码块里，视图本身不存进私有数据库，所以能进 git、能复制，也能交给 AI 改写。
字段、筛选与视图的日常用法见 [[organize#数据视图：把笔记当表用|整理与查找 › 数据视图]]。

## 网络与 AI 类插件

`fetch` 直接可用（CSP 放行 https/http）。**AI 类插件**的惯例：

- 走 OpenAI 兼容 `/chat/completions`（官方 API、各类中转、本地 Ollama 都是同一协议），
  端点/Key/模型放 **settings schema**（存 kv，不要写进文档）。
- 流式输出：`stream: true` + ReadableStream 按 `data:` 行分帧解析 `delta.content`；
  编辑器内用 `ctx.active.insert` 逐段追加，面板里逐字改气泡。
- 选区改写（润色/翻译）先取 `ctx.active.selection()` + `text()`，结果完整后
  `replaceSelection`，避免流式碎片直接进正文。

内置的 AI 助手就是按这套方式实现的：端点与 Key 存在插件设置里，流式结果写进当前文档。

## 编辑器直控（CM6）

v1.2 起插件可以直接操作 CodeMirror 6：装饰、keymap、lint、自定义行内部件都能做了。
三步走：

**1. 声明权限**

```json
{ "permissions": ["editor:direct"] }
```

**2. 从 `ctx.editor.cm` 取构造器**

插件环境没有 `require`，CodeMirror 的类从这里拿（与编辑器同一份模块实例）：

```js
const { ViewPlugin, Decoration, RangeSetBuilder } = ctx.editor.cm;
```

**3. `registerExtension` 装进编辑器**

```js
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
ctx.editor.registerExtension(ViewPlugin.fromClass(class {
  constructor(view) { this.decorations = build(view); }
  update(u) { if (u.docChanged) this.decorations = build(u.view); }
}, { decorations: p => p.decorations }));
```

扩展跑在独立 compartment 里：**插件停用或卸载时整组自动移除**。`registerExtension`
返回取消函数，想提前撤销就调它。

注意：宿主只能兜住"装载/重配置失败"；扩展**运行期**回调（update、装饰构建）抛错
会中断当次编辑器更新，宿主无法隔离——每个回调里自己 `try/catch` 并静默降级。

`ctx.editor.view()` 返回当前 `EditorView` 实例（未打开文档时 `null`，每次实时取、不要缓存），
拿到后就是标准 CodeMirror 6 API：`view.state`、`view.dispatch`、`view.visibleRanges`…
另外 `ctx.editor.runCommand("toggleFormat", "strong")` 可以复用内置格式命令
（加粗、标题、表格等，一步撤销），见 [[PLUGIN-SDK|插件 SDK]] 的命令表。

写 TypeScript 时 `npm i -D @codemirror/view @codemirror/state` 拿类型即可，
打包时把代码编译进 `main.js`（运行时对象由宿主提供）。

三条纪律：

- 改**文本**用 `ctx.active`（一步撤销、与索引联动），不要拿 `view.dispatch` 手搓；
- 只读**高亮**优先 `ctx.editor.highlight`（自带视口扫描与上限）；
- 用 `view.dispatch` 改渲染结构（块替换/隐藏行）属**自负区**——能力上有，但会破坏
  所见即所得映射与撤销语义，宿主不做兼容保证，发布前用真实文档自查。

## 权限

| 权限 | 允许做什么 |
|---|---|
| `vault:read` | `ctx.vault.list/read/readBlob`、`ctx.meta.*` |
| `vault:write` | `ctx.vault.write/create/rename/remove/writeBlob/setFrontmatter` |
| `workspace` | `ctx.ui.statusBar/ribbon/panel`、`ctx.active` |
| `editor:insert` | 在光标处插入/替换文本、`ctx.editor.runCommand` |
| `editor:highlight` | `ctx.editor.highlight` 受控高亮 |
| `editor:direct` | `ctx.editor.view / registerExtension / cm`（CM6 直控） |
| `views` | `ctx.views` 主区域自定义视图 |
| `settings` | 读写自己的设置 |
| `http` | `ctx.http` 访问网络（还需 `manifest.network` 声明 + 每域名用户授权） |
| `tools` | `ctx.tools` 运行宿主目录内的外部程序（0.3.15 起可用；还需 `manifest.tools` 声明） |

声明得越少，安装时用户越容易放心。没有声明 `permissions` 的插件会被视为要求全部能力，
在插件列表里会显示完整的权限说明。

> **`tools` 契约 v0.1，宿主 0.3.15 起可用。** 可以按契约开发并发布市场。
> 插件不能自带或下载可执行二进制，只能按 id 使用宿主维护的工具目录（Neovim / pandoc 等），
> 下载、校验、执行都由宿主负责。完整契约见
> [PLUGIN-TOOLS-CONTRACT.md](PLUGIN-TOOLS-CONTRACT.md)；内部设计与发布流程见仓库
> `docs/plans/host-tools-runtime.md`。

## 常见坑

- **`main.js` 不能写 `import`**。需要多文件就先打包成一个 IIFE/CommonJS 文件。
- **别长期持有 DOM**。面板每次打开都会重新 `render()`，旧的节点已经不在文档里。
- **面板默认隐藏、状态项默认显示**。`ctx.ui.panel` 注册的面板默认不挂载——用户在
  右栏空白处右键勾选后才出现；`ctx.ui.statusBar` 注册的条目默认显示，用户可在状态栏
  右键逐个隐藏。面板类功能请同时注册一个打开面板的命令，别指望用户自己发现。
- **右键菜单项会进二级**。`ctx.ui.menu` 的贡献一律收进「插件」子菜单；
  菜单项的 `enabled(pos)` 用来避免在无关位置出现空项。
- **文件树图标/右键**（v1.8）：`ctx.ui.decorateFileTree` 只加图标/徽标/颜色/提示，
  不接管行渲染；provider 每个可视行调用一次，必须同步、O(1)，不能读盘。
  `ctx.ui.fileTreeMenu` 的贡献同样进「插件」二级菜单。
- **同步耗时会被守护盯上**。单次回调 >400ms 或 10s 内累计 >600ms 会触发提醒，
  反复出现会被自动停用（第三方）——重活放 `ctx.timers.debounce` / 分片
  （`ctx.timers.nextTick`），大计算用异步任务。见 [[PLUGIN-SDK|插件 SDK]] 的「性能守护」。
- **异步错误要自己处理**。命令和面板里的 `await` 失败不会自动弹给用户，用
  `ctx.ui.notice(..., { kind: "error" })` 告诉用户。
- **不要在 `activate` 顶层做重活**。插件启动会拖慢编辑器首屏；把耗时的索引/网络放到
  第一次打开面板时再做。
- **桌面端的 CSP 不允许远程脚本**：依赖请打包进 `main.js`，不要在运行时
  `createElement("script")` 指向 CDN；`fetch` 不受影响。
- **不能直接打开库外文件/程序**：桌面端没有授予 `open_path`，`file://` 也不在白名单。
  外链用 `window.open` 或 opener 的 `openUrl`（http/https/mailto/tel 与
  obsidian/zotero 等常用软件 scheme 已放行）。
- **主题相关样式**：插件可以插入 `<style>`，但请用主题变量（`--text-color`、`--primary-color`、
  `--ui-bg` 等）而不是写死颜色，否则换主题会花。

## 从 Obsidian 插件迁移

**结论：目标是“转换”，不是“直接运行”。** 兼容层只用来对照旧行为；最终产物必须是
`manifest.json` + `main.js` 的 Native SDK 插件。推荐流程：

1. **列功能**：命令、Ribbon、状态栏、面板/视图、设置、代码块、编辑器行为、数据、网络。
2. **逐项找 `ctx` 对应**：[[PLUGIN-SDK|插件 SDK]] 里没有对应能力的，先标“不可迁移”，
   不要用兼容层硬绕。
3. **重写入口**：`manifest.json` 写 `"sdk": 1` 和最小 `permissions`；`main.js` 用
   `module.exports = { async activate(ctx) { … }, deactivate() { … } }`。
4. **编辑器行为**：只读高亮用 `ctx.editor.highlight`；装饰/keymap 用
   `ctx.editor.registerExtension`（CM6 官方 API）。不要依赖 `.view-content`、
   `registerCodeMirror`、`registerEditorSuggest`。
5. **设置/面板**：设置用 `ctx.settings.defineSchema`；面板用 `ctx.ui.panel` 或
   `ctx.ui.floating`。不要移植 Obsidian 的 `Modal` / `Setting` / `PluginSettingTab` DOM。
6. **数据与网络**：文件走 `ctx.vault`，元数据走 `ctx.meta`，配置走 `ctx.settings`，
   运行状态走 `ctx.storage`，请求走 `ctx.http`。不要用 Node/Electron。
7. **验收**：按用户可见流程验收（命令、面板、设置保存、数据读回、渲染/导出），
   不是只看插件能加载。

当前明确不迁移：CM5 的 `registerCodeMirror`、复杂 workspace 布局、
`registerMarkdownPostProcessor` 的全局改写、`registerEditorSuggest`、
`electron`/Node 模块、二进制/流式上传下载、依赖 `.view-content` 的 DOM 补丁。
这些需要重写功能，或判断该插件不适合迁移。

给 AI 批量迁移时，把原插件的 `manifest.json`、入口源码和功能清单一起给出，并要求
输出遵守 [[PLUGIN-SDK|插件 SDK]] 末尾的生成模板。明确要求：manifest 的
`nameI18n.zh` / `descriptionI18n.zh` 必须有，所有用户可见文案用
`ctx.i18n.t(key, { en, zh })` 成对提供；只写英文或只写中文都按未完成处理。

## 参考

- API 全表与类型：[[PLUGIN-SDK|插件 SDK]]
- 给 AI 的速查：[llm.md](https://morz.app/docs/llm)（边界、输出契约、API 映射）
- 一个完整的官方插件：[morz-reading-progress](https://github.com/cumany/morz-reading-progress)（状态栏刷新 + 滚动进度 + 设置实时生效）
- 图床上传器实例：[morz-image-host](https://github.com/cumany/morz-image-host)
- 发布到插件市场：[插件 / 主题发布教程](https://morz.app/docs/publishing)
