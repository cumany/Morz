# 看板市场（模板 / 组件）

Morz 内置「数据看板」的官方市场索引。应用只读取**官方维护**的索引；不提供应用内上传，
投稿走 GitHub Pull Request。

- 索引：`market/index.json`
- 模板包：`market/templates/<id>.md`（含 ```` ```dashboard ```` 围栏）
- 组件包：`market/components/<id>.json`（`morz.dashboard-component/1`）

## 索引格式

```json
{
  "schema": "morz.dashboard-market/1",
  "updatedAt": "2026-12-08",
  "items": [
    {
      "id": "official/template/bento",
      "type": "template",
      "name": "卡片工作台",
      "description": "一句话说明",
      "version": "1.0.0",
      "minApp": "0.3.0",
      "url": "builtin:bento",
      "official": true
    },
    {
      "id": "official/component/daily-quote",
      "type": "component",
      "name": "每日金句",
      "version": "1.0.0",
      "minApp": "0.3.0",
      "url": "components/daily-quote.json",
      "sha256": "64 位小写十六进制",
      "official": true,
      "author": "Morz"
    }
  ]
}
```

- `id` 一旦发布不要复用；更新同一作品时递增 `version`。
- `version` 用 `x.y.z`；`minApp` 是能正常加载该包的最低 Morz **核心**版本（0.3.x），不是免费线展示的 0.1.x。
- `official` 只由维护者标记；社区条目默认 false。
- `url` 支持相对索引的路径、`https://…`，模板也支持 `builtin:<template-id>`（随应用内置）。
- 非 `builtin:` 的包**必须**提供 `sha256`，应用下载后会校验。

## 模板包

一个普通 Markdown，至少包含一个 ```` ```dashboard ```` 围栏：

````markdown
---
title: 我的工作台
---

# 我的工作台

```dashboard
title: 我的工作台
width: wide
cards:
  - type: greeting
    span: 12
```
````

安装后会写入用户的 `模板/`（或 `Templates/`）目录；用户可以直接编辑、导出或删除。

## 组件包

格式与 `morz.dashboard-component/1` 一致：

```json
{
  "schema": "morz.dashboard-component/1",
  "id": "daily-quote",
  "name": "每日金句",
  "version": "1.0.0",
  "author": "your-name",
  "icon": "❝",
  "defaults": { "span": 6, "rows": 2 },
  "js": "el.textContent = '…';",
  "css": "",
  "fallback": "<div>静态兜底</div>"
}
```

组件 `js` 会在应用内执行（与 `dataviewjs` 同一信任边界）。请只提交可审查的最小代码，
不要请求无关权限，不要做静默网络上传。

## 投稿流程

1. Fork `cumany/Morz`，在 `market/` 下新增包文件。
2. 在同一 PR 的 `market/index.json` 里加条目；`url` 用相对路径。
3. 计算组件包的 SHA-256，填入 `sha256`。
4. 在 PR 描述里写清：用途、截图/预览、是否包含自定义 JS、测试过的 Morz 版本。
5. 维护者审核后合并；官方 R2 索引会随发布流程更新，应用「市场」里出现新条目。

## 版本与回滚

- 应用记录已安装版本；索引版本更高时显示「更新」。
- 更新前会把上一版保存到本机设置，可「回滚」；不会自动更新。
- 模板是用户笔记，更新会覆盖同一路径，但上一版仍保留用于回滚。
- 删除模板走回收站；删除组件会从组件库移除。

## 安全

- 组件和模板都可能包含自定义卡片 JS；应用在安装/导入前会提示，只有用户确认才执行。
- 官方索引由维护者审核；社区条目请先在本地验证。
- 不提供应用内上传、账号或评论；不要在包内放密钥、个人信息或大体积二进制。
