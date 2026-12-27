# Morz registry

This folder contains the **bundled official (featured) index** shipped with the app as a
fallback and hand-maintained by the Morz team.

Plugins and themes are **self-published** by their authors: publish a public GitHub repo with
`manifest.json` + the entry file at the root and a matching release tag, then add the topic
`morz-plugin` (plugins) or `morz-theme` (themes). The scanner in
[cumany/morz-registry](https://github.com/cumany/morz-registry) discovers topic-tagged repos
daily and lists them in the auto-generated community index — no PR, no queue. Authors do not
need to open a PR against this repository. The field reference below documents the shared
entry schema; author-facing spec: **[../docs/PUBLISHING.md](../docs/PUBLISHING.md)**.

## Fields

| Field | Required | Notes |
|---|---|---|
| `id` | yes | Unique across plugins and themes; lowercase letters/digits/`.`/`_`/`-` |
| `name` | yes | Display name |
| `repo` | yes | `owner/repo` on GitHub |
| `version` | yes | Semver; update is offered only when this is newer than the installed version |
| `tag` / `commit` | one of | Pin installs to a release tag or commit (recommended: `tag`) |
| `description` / `author` | no | Shown in the market |
| `permissions` | no | `vault:read`, `vault:write`, `workspace`, `editor:insert`, `settings` |
| `sha256` | no | Optional file checksums (`manifest`, `main`, `styles`, or file paths) |
| `trust` | no | PRs must use `community`; `official`/`verified` are assigned by maintainers |
| `minAppVersion` | style: yes | Minimum core app version (`0.4.x`). Style snippets require `0.4.0` or newer (the first core version with style-snippet support); older clients would mistake them for full themes. The validator rejects style snippets below `0.4.0`. Do not use the free-line display version (`0.2.x`); compatibility is checked against the core version |
| `icon` | no | Plugins only. One image: repo-relative path, `https:` or `data:`. 128×128 recommended (market shows 24px) |
| `changelog` | no | Short release note; shown transiently when updating, never persisted |
| `preview` | no | Themes and style snippets. One 16:9 image, 512×288 recommended; repo-relative path or `https:`. In a multi-snippet repo, use the repo-relative path (`<dir>/preview.png`); a package-relative path is also accepted by the client |
| `kind` | no | Themes only: `"theme"` (default) or `"style"` for a style snippet. Must match `manifest.json`; style snippets must write `"kind": "style"` in both places |
| `slots` | style: yes | Provided slot ids: `colors`, `typography`, `headings`, `code`, `lists`, `quote`, `tables`, `misc`, `sidebar`, `titlebar`, `statusbar`. Every slot needs `modules/<slot>.css` (+ optional `-dark.css` / `-light.css`); keep the index and manifest arrays identical |
| `theme` | no | Theme CSS path, default `theme.css`; style snippets do not need it |
| `manifest` | no | Manifest path, default `manifest.json`. For multiple style snippets in one repo, each entry must point at its own subdirectory manifest (e.g. `colored-folders/manifest.json`); duplicate `repo` + `manifest` pairs are rejected |
| `modes` | no | `["light", "dark"]` or a subset when the package ships both appearances |

`tag`/`commit` are enforced by CI; entries without either are rejected.
`probe.json` next to this file is a tiny connectivity probe the client uses to rank sources.
Images live in the author's repository; do not upload binaries to the registry.

Themes use the same fields plus `theme` (CSS path, default `theme.css`), `manifest`, `preview`,
`modes`, `kind` (`theme` default, or `style` for a style snippet), and `slots` (the provided
slot ids: `colors`, `typography`, `headings`, `code`, `lists`, `quote`, `tables`, `misc`,
`sidebar`, `titlebar`, `statusbar`).

- **Theme** (`kind: "theme"` or omitted): a complete theme package. If it ships
  `modules/<slot>.css` (+ `-dark.css` / `-light.css`), list the slots in `slots` (and in
  `manifest.json`) so the market installs those module files too.
- **Style snippet** (`kind: "style"`): only provides one or more slots, for example
  `slots: ["sidebar"]` with `modules/sidebar.css` (+ `modules/sidebar-dark.css`). It must list
  its slots, has no required `theme.css`, cannot be applied as a base theme, and appears in the
  theme mixer as a source for those slots. The repo still needs `manifest.json` with
  `"kind": "style"` and the same `slots` array.

#### Multiple style snippets in one repository

A repository can contain several style snippets. Put each package in its own top-level
directory with `manifest.json` (`"kind": "style"`) and `modules/<slot>.css`, and **do not** put
a `manifest.json` at the repository root (a root manifest makes the repo a single-package repo).
Use one `morz-theme` topic and one release tag for the repository. Every index entry uses the
same `repo`, sets `"manifest": "<directory>/manifest.json"`, and points `preview` at the
repo-relative image (`"<directory>/preview.png"`). The registry validator allows the shared
`repo` only when the `manifest` paths differ, and rejects duplicate `repo` + `manifest` pairs.
The community scanner walks the top-level directories, requires `kind: "style"` for each
subdirectory package, validates `slots` / `minAppVersion >= 0.4.0`, checks every
`modules/<slot>.css`, and hashes the manifest, modules and optional light/dark patches.

### Style snippet example

Repository layout (topic `morz-theme`):

```text
morz-colored-folders/
├── manifest.json
├── modules/
│   ├── sidebar.css
│   └── sidebar-dark.css
└── preview.jpg
```

`manifest.json`:

```json
{
  "id": "colored-folders",
  "name": "Colored folders",
  "nameEn": "Colored folders",
  "version": "1.0.0",
  "description": "Colorful folders and file icons for the file tree.",
  "author": "Your name",
  "kind": "style",
  "slots": ["sidebar"],
  "modes": ["light", "dark"],
  "preview": "preview.jpg",
  "minAppVersion": "0.4.0"
}
```

Index entry:

```json
{
  "id": "colored-folders",
  "name": "彩色文件夹",
  "nameEn": "Colored folders",
  "description": "Colorful folders and file icons for the file tree.",
  "author": "Your name",
  "repo": "you/morz-colored-folders",
  "version": "1.0.0",
  "tag": "v1.0.0",
  "kind": "style",
  "slots": ["sidebar"],
  "preview": "preview.jpg",
  "minAppVersion": "0.4.0",
  "sha256": {
    "manifest": "<sha256>",
    "modules/sidebar.css": "<sha256>"
  }
}
```

A style snippet needs no `theme.css` and is never applied as a base theme. In the theme
mixer it appears as a source for its slots; installing or updating it keeps the current base
theme. `validate.mjs --remote` checks that `kind` and `slots` agree between the index and
`manifest.json`, verifies `minAppVersion >= 0.4.0`, then downloads every declared
`modules/<slot>.css` (resolved under the manifest's directory) plus any hashed files from the
pinned ref.

## Updating

1. Bump `version` in the plugin/theme manifest, push it to the plugin/theme repo, and create
   a matching release tag. **Wait until the tag actually exists** before touching this index.
2. Update the entry's `version`, `tag` (or `commit`) and `sha256` in `index.json`.
   The order matters: an entry that runs ahead of its repository makes every installed user
   see "update available" and then fail with HTTP 404.
3. Run `node registry/validate.mjs --remote` (or `npm run registry:validate`). This checks the
   schema, then fetches `manifest.json` + `main.js` (themes: the theme file; style snippets:
   every `modules/<slot>.css`) from the pinned ref and compares the manifest version, kind/slots
   and every declared `sha256`. Deploy the index only when it passes.

`registry-audit.yml` runs the same `--remote` check weekly and on changes under
`public-repo/registry/`, so a stale entry is caught even if someone forgets step 3.

The client pins installs to the tag/commit; it never silently follows the default branch when a
fixed ref is present.
