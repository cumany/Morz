# 插件与主题发布教程

本文面向第一次发布 Morz 插件 / 主题的作者。**插件和主题由作者在自己的 GitHub 仓库发布，市场自动发现，不需要向官方仓库提 PR。**

发布只需三步：

1. 仓库根目录放 `manifest.json` 与入口文件（插件 `main.js`，主题 `theme.css`）；
2. 打一个与 `manifest.version` 一致的 Release tag（如 `v1.0.0`）；
3. 给仓库加 topic：插件 `morz-plugin`，主题 `morz-theme`。

`cumany/morz-registry` 的扫描器每天自动扫描带 topic 的仓库，做确定性校验（配置 LLM key 时再做 AI 审核），通过后生成社区索引；客户端默认市场直接读取。更新版本同样只需改 `manifest.json` 的 `version`、打新 tag，扫描器下次刷新就会看到。

> 扫描器 cron 是每天 `03:00 UTC`（北京 11:00）；GitHub 的 scheduled workflow 可能排队延后几小时，以扫描报告为准，不要按固定钟点等。
>
> 官方内置 / 精选索引（`cumany/Morz` 的 `registry/index.json`）由 Morz 团队按需手工维护；普通作者不需要也不应为此提 PR，自发布即可被市场发现。

## 0. 先选类型

| | 插件 | 主题 |
|---|---|---|
| 入口 | `main.js`（导出 `activate`） | `theme.css` |
| 清单 | `manifest.json`（`sdk: 1`） | `manifest.json` |
| 能力 | 命令、面板、设置、读写文件、网络等 | CSS 变量与 `#write` 排版 |
| 适合 | 增加功能 | 换配色/排版 |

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

- `permissions` 取最小集：`vault:read` / `vault:write` / `workspace` /
  `editor:insert` / `editor:highlight` / `editor:direct` / `views` / `settings` / `http`。
- README 会按界面语言自动选文件（0.3.17 起）：中文优先 `README.zh.md`、
  `README.zh-CN.md`、`README.zh-Hans.md`、`README_zh.md`、`README_zh-CN.md`、
  `README-zh.md`、`README-zh-CN.md`，缺失再回退 `README.md`。不做机器翻译；
  市场卡片的名称/描述来自 manifest，不读 README。
- 需要外部 CSS 时在 `manifest.json` 写 `"styles": "styles.css"`；不写就不会请求样式文件。
  用 JS 注入样式的插件不用声明。
- 用 `http` 时必须写 `network` 允许的域名；首次访问还会让用户确认。
- `minAppVersion` 写你实际测试过的最低**核心版本（0.3.x）**；低版本客户端会拒绝安装。
  不要写免费线展示的 `0.1.x`——免费版内部也用核心版本做兼容检查，写 0.1.x 会让老核心误判为兼容。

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

不需要提交索引 PR。扫描器按 topic 找到仓库后会自动读取根目录并生成条目：

1. 读取 `manifest.json` 与入口文件（`main` / `theme`），优先使用最新 Release 的 tag 作为版本固定点（无 Release 时用默认分支 commit）；
2. 自动计算入口文件 `sha256`，把 manifest 的 `name` / `nameI18n` / `description` / `descriptionI18n` / `author` / `permissions` / `minAppVersion` / `icon` / `preview` / `changelog` 写入条目；
3. 确定性校验：manifest 字段、semver、入口导出（插件需含 `activate`）、危险模式（`eval` / `new Function`）、未声明 `vault:write` 却调用写操作、工具权限子集等；配置了 LLM key 时再做 AI 审核；
4. 校验或审核不通过的仓库不会进入社区索引，原因写在 `cumany/morz-registry` 的 `scan-report.json`（Actions 里也能看日志）。

市场条目字段（扫描器生成，供排查参考）：

| 字段 | 来源 / 说明 |
|---|---|
| `id` / `name` / `description` / `version` / `author` | 来自 `manifest.json`；`version` 必须为 semver |
| `repo` / `tag` / `commit` | 自动填入；安装固定到该 tag/commit，不跟随默认分支 |
| `permissions` / `minAppVersion` | 来自 manifest；`minAppVersion` 写核心版本 0.3.x，不写免费线 0.1.x |
| `sha256` | 扫描器自动计算入口文件哈希，供安装时校验 |
| `icon` / `preview` | 仓库相对路径，或自动探测根目录 `icon.*` / `preview.*`；不要 `/` 开头或含 `..` |
| `changelog` | 来自 manifest 或 Release 说明（截断展示） |
| `trust` | 由索引来源决定：社区索引为 `community`；官方精选由维护者设置 |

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
