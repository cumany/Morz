# 插件与主题发布教程

本文面向第一次发布 Morz 插件 / 主题的作者。**插件和主题由作者在自己的 GitHub 仓库发布，市场自动发现，不需要向官方仓库提 PR。**

发布只需三步：

1. 仓库根目录放 `manifest.json` 与入口文件（插件 `main.js`，主题 `theme.css`，样式片段只需 `modules/<slot>.css`）；
   如果想在一个仓库里放多个样式片段，见 §2.1 的「合集仓库」约定（根目录不放 `manifest.json`，每个顶层子目录各放一套）；
2. 打一个与 `manifest.version` 一致的 Release tag（如 `v1.0.0`）；
3. 给仓库加 topic：插件 `morz-plugin`，主题与样式片段 `morz-theme`。

`cumany/morz-registry` 的扫描器每天自动扫描带 topic 的仓库，做确定性校验（配置 LLM key 时再做 AI 审核），通过后生成社区索引；客户端默认市场直接读取。更新版本同样只需改 `manifest.json` 的 `version`、打新 tag，扫描器下次刷新就会看到。

> 扫描器 cron 是每天 `03:00 UTC`（北京 11:00）；GitHub 的 scheduled workflow 可能排队延后几小时，以扫描报告为准，不要按固定钟点等。
>
> 官方内置 / 精选索引（`cumany/Morz` 的 `registry/index.json`）由 Morz 团队按需手工维护；普通作者不需要也不应为此提 PR，自发布即可被市场发现。

## 0. 先选类型

| | 插件 | 主题 | 样式片段 |
|---|---|---|---|
| 入口 | `main.js`（导出 `activate`） | `theme.css` | `modules/<slot>.css`（可省略 `theme.css`） |
| 清单 | `manifest.json`（`sdk: 1`） | `manifest.json` | `manifest.json`（`kind: "style"` + `slots`） |
| 能力 | 命令、面板、设置、读写文件、网络等 | CSS 变量与 `#write` 排版 | 只替换某几个槽位（侧栏与文件树 / 标题栏 / 状态栏 / 标题 / 代码块…） |
| 适合 | 增加功能 | 换整套配色/排版 | 只做一块样式，让所有底主题可混搭 |

插件开发细节见 [插件开发](https://morz.app/docs/plugin-development) 与
[插件 SDK](https://morz.app/docs/plugin-sdk)；主题 CSS 见
[主题开发](https://morz.app/docs/theme-development)。

## 1. 插件：准备仓库

```
morz-my-plugin/
├── manifest.json
├── main.js
├── styles.css        # 可选
├── icon.svg          # 可选，128×128 推荐
├── README.md         # 英文说明；插件介绍弹窗默认读它
└── README.zh.md      # 可选，中文说明；中文界面优先读它
```

`manifest.json`：

```json
{
  "id": "morz.my-plugin",
  "name": "My plugin",
  "nameI18n": { "zh": "我的插件" },
  "version": "1.0.0",
  "description": "One line about what the plugin does",
  "descriptionI18n": { "zh": "一句话说明插件做什么" },
  "category": "editing",
  "author": "Your name",
  "sdk": 1,
  "main": "main.js",
  "permissions": ["vault:read", "workspace"],
  "network": ["https://api.example.com/*"],
  "minAppVersion": "0.3.0",
  "icon": "icon.svg"
}
```

- 插件 `id` 建议以 `morz.` 开头（如 `morz.my-plugin`）；不是硬约束，已有不带前缀的 id 可继续使用。发布后不要修改 id（命令、设置、存储与 `morz://plugin/<id>` 都以它为键），也不要复用官方内置插件已占用的 id。
- `permissions` 取最小集：`vault:read` / `vault:write` / `workspace` /
  `editor:insert` / `editor:highlight` / `editor:direct` / `views` / `settings` / `http`。
- README 会按界面语言自动选文件（0.3.17 起）：中文优先 `README.zh.md`、
  `README.zh-CN.md`、`README.zh-Hans.md`、`README_zh.md`、`README_zh-CN.md`、
  `README-zh.md`、`README-zh-CN.md`，缺失再回退 `README.md`。不做机器翻译；
  市场卡片的名称/描述来自 manifest，不读 README。
- 需要外部 CSS 时在 `manifest.json` 写 `"styles": "styles.css"`；不写就不会请求样式文件。
  用 JS 注入样式的插件不用声明。
- 用 `http` 时必须写 `network` 允许的域名；首次访问还会让用户确认。
- `minAppVersion` 写你实际测试过的最低**核心版本（0.4.x）**；低版本客户端会拒绝安装。
  不要写免费线展示的 `0.2.x`——免费版内部也用核心版本做兼容检查，写 0.2.x 会让老核心误判为兼容。

`main.js`：

```js
module.exports = {
  async activate(ctx) {
    ctx.ui.command({
      id: "hello",
      name: ctx.i18n.t("hello", { en: "Say hello", zh: "打个招呼" }),
      run: () => ctx.ui.notice(ctx.i18n.t("hello.notice", { en: "Hello from my plugin", zh: "你好，来自我的插件" })),
    });
  },
  deactivate() {},
};
```

**本地测试**：设置 → 第三方插件 → 安装（选含 `manifest.json` 的目录），
开启插件，确认命令能执行、设置能保存、面板/状态栏正常、停用后没有残留。
发布前至少跑一遍目标平台（桌面 / Web）的主要流程。

## 2. 主题：准备仓库

```
morz-my-theme/
├── manifest.json
├── theme.css
├── theme-dark.css    # 可选，manifest.dark 指向它
├── theme-light.css   # 可选，manifest.light 指向它
├── export.css        # 可选，导出/打印专用
└── preview.jpg       # 建议 16:9，512×288
```

`manifest.json`：

```json
{
  "id": "my-theme",
  "name": "我的主题",
  "version": "1.0.0",
  "author": "你的名字",
  "description": "一句话说明",
  "modes": ["light", "dark"],
  "dark": "theme-dark.css",
  "light": "theme-light.css",
  "export": "export.css",
  "preview": "preview.jpg",
  "minAppVersion": "0.3.0"
}
```

- `theme.css` 是主 CSS；明暗成对时用 `dark` / `light` 指向补充文件。
- `export` 可选，只影响导出/打印。
- `preview` 放仓库根目录，不要写绝对路径或 `..`。

**本地测试**：设置 → 外观 → 主题文件夹，把主题目录放进去并刷新；检查亮/暗、
窄窗口、正文/标题/列表/表格/Callout/代码块，以及导出 HTML/PDF 的排版。

### 2.1 样式片段：只提供某几个槽位

样式片段（`kind: "style"`）不需要整套主题，只提供 1 个或多个可混搭槽位，安装后不会替换用户当前主题，
而是出现在「主题混搭」对应槽位的来源下拉里。槽位词表与写法见
[主题开发](https://morz.app/docs/theme-development) §12（`colors`、`typography`、`headings`、`code`、
`lists`、`quote`、`tables`、`misc`、`sidebar`、`titlebar`、`statusbar`）。

```text
morz-colored-folders/
├── manifest.json
├── modules/
│   ├── sidebar.css
│   └── sidebar-dark.css   # 可选：暗色补丁
└── preview.jpg            # 可选：16:9 预览图
```

`manifest.json` 必须写 `kind` 与 `slots`，且与市场索引条目一致：

```json
{
  "id": "colored-folders",
  "name": "彩色文件夹",
  "nameEn": "Colored folders",
  "version": "1.0.0",
  "author": "你的名字",
  "description": "给文件树加彩色文件夹和文件图标",
  "kind": "style",
  "slots": ["sidebar"],
  "modes": ["light", "dark"],
  "preview": "preview.jpg",
  "minAppVersion": "0.4.0"
}
```

市场索引条目（与主题同表，额外字段）：

```json
{
  "id": "colored-folders",
  "name": "彩色文件夹",
  "nameEn": "Colored folders",
  "description": "给文件树加彩色文件夹和文件图标",
  "author": "你的名字",
  "repo": "you/morz-colored-folders",
  "version": "1.0.0",
  "tag": "v1.0.0",
  "kind": "style",
  "slots": ["sidebar"],
  "preview": "preview.jpg",
  "minAppVersion": "0.4.0"
}
```

- `slots` 里每个槽位都必须有对应的 `modules/<slot>.css`（可配 `-dark.css` / `-light.css`）；
- `minAppVersion` 至少写 `0.4.0`（首个支持样式片段的版本）；否则旧客户端会把它当成整包主题去要 `theme.css`；
- 样式片段不需要 `theme.css`，也不能作为底主题；仓库仍使用 `morz-theme` topic，扫描与市场按 `kind` 区分；
- 本地自查：把目录放进主题文件夹后在「第三方主题 › 样式片段」看到它，再到「主题混搭」对应槽位选它；
  也可以运行 `npm run check:theme -- <目录>` 校验槽位文件名与 manifest。

#### 一个仓库放多个样式片段（合集仓库）

可以让一个 GitHub 仓库发布多个样式片段：根目录**不要放** `manifest.json`，每个片段放一个顶层子目录，
每个子目录里各有一套 `manifest.json` + `modules/<slot>.css` + 可选预览图。整个仓库仍只用一个
`morz-theme` topic 与一个 Release tag；扫描器会读取 Git tree，找出所有 `<目录>/manifest.json`
并逐条收录（每条在索引里带自己的 `manifest` 子路径）：

```text
morz-style-fragments/
├── README.md
├── colored-folders/
│   ├── manifest.json          # kind: "style", slots: ["sidebar"]
│   ├── modules/sidebar.css
│   └── preview.png
└── paper-headings/
    ├── manifest.json          # kind: "style", slots: ["headings"]
    ├── modules/headings.css
    └── preview.png
```

对应的市场索引条目（`preview` 写仓库根相对路径，或写片段目录相对路径由客户端自动补全）：

```json
[
  {
    "id": "colored-folders",
    "name": "彩色文件夹",
    "repo": "you/morz-style-fragments",
    "version": "1.0.0",
    "tag": "v1.0.0",
    "kind": "style",
    "slots": ["sidebar"],
    "manifest": "colored-folders/manifest.json",
    "preview": "colored-folders/preview.png",
    "minAppVersion": "0.4.0"
  },
  {
    "id": "paper-headings",
    "name": "纸张标题",
    "repo": "you/morz-style-fragments",
    "version": "1.0.0",
    "tag": "v1.0.0",
    "kind": "style",
    "slots": ["headings"],
    "manifest": "paper-headings/manifest.json",
    "preview": "paper-headings/preview.png",
    "minAppVersion": "0.4.0"
  }
]
```

合集仓库规则：

- 只支持**样式片段**（每个子目录 `manifest.json` 必须写 `"kind": "style"`）；完整主题仍按一仓库一主题发布；
- 根目录一旦存在 `manifest.json`，扫描器只把它当单包仓库，不再扫描子目录；
- 同一 repo 的多条索引必须指向不同的 `manifest` 子路径（校验器会拒绝重复的 repo + manifest）；
- 片段更新时提升对应子目录的 `version` 并打新 tag；同一 tag 下未变版本的其它片段不会收到更新；
- 索引里的 `preview` 推荐写仓库根相对路径（如 `colored-folders/preview.png`），片段自己的
  `manifest.json` 里仍写相对片段目录的 `preview.png`。

**本地测试**：设置 → 外观 → 主题文件夹，把主题目录放进去并刷新；检查亮/暗、
窄窗口、正文/标题/列表/表格/Callout/代码块，以及导出 HTML/PDF 的排版。

## 3. 打 tag 与 Release

1. 确认 `manifest.json` 的 `version` 是 semver，例如 `1.0.0`。
2. 提交并推送，打 tag：`git tag v1.0.0 && git push origin v1.0.0`。
3. 在 GitHub 创建 Release（tag 选 `v1.0.0`）。插件/主题不需要上传构建产物，
   客户端会从仓库该 tag 拉 `manifest.json` + 入口文件。

不要复用或强推已发布的 tag；更新版本请打新 tag。

## 4. 计算 sha256

客户端会在条目提供 `sha256` 时逐字节校验下载内容。社区扫描器会自动为入口文件计算 `sha256`；如想显式钉死，可在 manifest 旁自行核对：

Linux / macOS：

```bash
sha256sum manifest.json main.js
# 主题：sha256sum manifest.json theme.css
```

Windows：

```powershell
certutil -hashfile manifest.json SHA256
certutil -hashfile main.js SHA256
```

## 5. 自动收录与检查

不需要提交索引 PR。扫描器按 topic 找到仓库后会自动读取文件并生成条目：

1. 读取 `manifest.json` 与入口文件（插件 `main` / 主题 `theme` / 样式片段 `modules/<slot>.css`）；根目录没有 `manifest.json` 时按合集仓库处理，扫描顶层子目录里的 `<dir>/manifest.json`（必须 `kind: "style"`），优先使用最新 Release 的 tag 作为版本固定点（无 Release 时用默认分支 commit）；
2. 自动计算入口文件 `sha256`（样式片段还会哈希 manifest、每个 `modules/<slot>.css` 与可选的 `-dark/-light.css`，键按子目录路径记录），把 manifest 的 `name` / `nameEn` / `nameI18n` / `description` / `descriptionI18n` / `author` / `permissions` / `minAppVersion` / `icon` / `preview` / `changelog` / `kind` / `slots` 写入条目；合集条目额外写 `manifest` 子路径，`preview` 写成仓库根相对路径；
3. 确定性校验：manifest 字段、semver、入口导出（插件需含 `activate`）、危险模式（`eval` / `new Function`）、未声明 `vault:write` 却调用写操作、工具权限子集等；样式片段还要校验 `kind` / `slots` / `minAppVersion >= 0.4.0` 并确认每个槽位的模块文件存在且非空；配置了 LLM key 时再做 AI 审核；
4. 校验或审核不通过的仓库/片段不会进入社区索引，原因写在 `cumany/morz-registry` 的 `scan-report.json`（Actions 里也能看日志）。

市场条目字段（扫描器生成，供排查参考）：

| 字段 | 来源 / 说明 |
|---|---|
| `id` / `name` / `description` / `version` / `author` | 来自 `manifest.json`；`version` 必须为 semver |
| `repo` / `tag` / `commit` | 自动填入；安装固定到该 tag/commit，不跟随默认分支 |
| `permissions` / `minAppVersion` | 来自 manifest；`minAppVersion` 写核心版本 0.4.x，不写免费线 0.2.x |
| `sha256` | 扫描器自动计算入口文件哈希，供安装时校验；样式片段含 `manifest` 与每个模块（含明暗补丁）的哈希 |
| `icon` / `preview` | 仓库相对路径，或自动探测根目录/片段目录的 `icon.*` / `preview.*`；不要 `/` 开头或含 `..`；合集条目的 `preview` 为仓库根相对路径 |
| `kind` / `slots` / `manifest` | 主题与样式片段：`kind: "style"` 与 `slots` 来自 manifest；合集仓库条目用 `manifest` 指向各自子目录；扫描器与 `registry/validate.mjs --remote` 会核对索引与 manifest 一致，并检查每个 `modules/<slot>.css` |
| `changelog` | 来自 manifest 或 Release 说明（截断展示） |
| `trust` | 由索引来源决定：社区索引为 `community`；官方精选由维护者设置 |

**使用评分与徽章**：客户端会随「匿名使用数据」每天最多上报一次已启用插件的匿名使用快照（插件 ID、版本、使用次数档位与错误类别；不含笔记内容、路径、文件名或账号）。市场据此按留存、活跃、稳定性、好评率综合排序，并展示「高留存 / 稳定 / 活跃 / 好评 / 上升」等有样本门槛的徽章；插件详情页在安装并实际使用后也会提供「有用 / 没用」评价。评分不会公开原始数据，也不能购买或刷量。

## 6. 更新版本

1. 改 `manifest.json` 的 `version` 并提交；
2. 打新 tag（`git tag v1.0.1 && git push origin v1.0.1`）并创建 GitHub Release；
3. 等扫描器下次刷新，条目里的 `version` / `tag` / `sha256` 会自动更新——不需要 PR。

用户端的「检查更新」会对比索引版本并提示升级；安装固定在新 tag，不跟随默认分支。不要复用或强推已发布 tag。

## 7. 权限与安全

- 权限按实际使用取最小集；声明与实际调用不符会被拒绝。
- `http` 必须配 `network` 域名白名单；密钥用 `ctx.settings` 的 `secret` 字段，
  不要写进文档或仓库。
- 不要使用 `eval` / `new Function`、运行时加载远程脚本、Node/Electron 模块。
  **唯一例外（仅限官方索引的第一方插件）**：必须整段执行的第三方图形引擎
  （如 drawio GraphViewer）可以间接 `eval` 加载，但须同时满足：地址在
  `manifest.network` 的固定白名单内；首选源用 `sha256` 钉死并逐字节校验；
  下载后本地缓存、之后离线可用；不得拼接或执行用户内容；兜底源只允许厂商
  官方固定地址（如 `viewer.diagrams.net`）。例外须在条目 `changelog` 或
  仓库 README 写明（Morz drawio 即此例）。
- **社区索引**：确定性校验 + AI 审核（配置了 LLM key 时），`reject` 或审核失败不收录。AI 审核是辅助门禁，不是安全保证；市场统一展示，不显示来源徽章；安装前请自己确认权限。官方内置 / 精选条目由维护者额外人工审查。
- 发现问题可以在插件市场卡片查看仓库来源并举报；确认后进入 denylist。

## 8. 常见拒绝与排查

| 现象 | 原因 |
|---|---|
| 扫描报告 `id duplicates` | id 已被其它条目占用 |
| `repo duplicates` | 同一仓库在同一类目重复 |
| `version must be semver` | 版本写成 `1.0`（缺修订号）；version 用 `1.0.0`，tag 用 `v1.0.0` |
| `needs tag or commit` | 没打 Release/tag，且无法固定版本 |
| 根目录没有 `manifest.json` | 文件不在仓库根目录（或文件名大小写不对） |
| `icon` / `preview` 报路径 | 用了 `/` 开头、`..` 或非 https/data 的 URL |
| 安装后命令没出现 | `main.js` 没导出 `activate`，或权限/入口路径不对 |
| 主题不生效 | `theme` 路径不对，或 CSS 选择器没按主题约定写 |
| 用户看不到更新 / 市场里搜不到 | 扫描器每天只跑一次；确认 topic 拼写（`morz-plugin` / `morz-theme`）和根目录 `manifest.json`，再看 `scan-report.json`；客户端索引有 6 小时缓存 |

## 9. 现状与后续

- **默认市场**：读取 `cumany/morz-registry` 每日扫描 topic 生成的社区索引；确定性校验 + AI 审核后自动收录，市场统一展示，按 stars / 最近更新时间排序。
- **官方内置 / 精选索引**：`cumany/Morz` 的 `registry/index.json` 由 Morz 团队按需手工维护，随应用分发作为兜底；普通作者无需提 PR。
- **后续**：更多信任信号、社区索引托管优化；会另行公告。
