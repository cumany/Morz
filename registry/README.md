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
| `minAppVersion` | no | Minimum core app version (`0.3.x`). Do not use the free-line display version (`0.1.x`); compatibility is checked against the core version |
| `icon` | no | Plugins only. One image: repo-relative path, `https:` or `data:`. 128×128 recommended (market shows 24px) |
| `changelog` | no | Short release note; shown transiently when updating, never persisted |
| `preview` | no | Themes only. One 16:9 image, 512×288 recommended; repo-relative path or `https:` |

`tag`/`commit` are enforced by CI; entries without either are rejected.
`probe.json` next to this file is a tiny connectivity probe the client uses to rank sources.
Images live in the author's repository; do not upload binaries to the registry.

Themes use the same fields plus `theme` (CSS path, default `theme.css`), `manifest`, `preview`,
and `modes`.

## Updating

1. Bump `version` in the plugin/theme manifest, push it to the plugin/theme repo, and create
   a matching release tag. **Wait until the tag actually exists** before touching this index.
2. Update the entry's `version`, `tag` (or `commit`) and `sha256` in `index.json`.
   The order matters: an entry that runs ahead of its repository makes every installed user
   see "update available" and then fail with HTTP 404.
3. Run `node registry/validate.mjs --remote` (or `npm run registry:validate`). This checks the
   schema, then fetches `manifest.json` + `main.js` (themes: theme file) from the pinned ref and
   compares the manifest version and every declared `sha256`. Deploy the index only when it passes.

`registry-audit.yml` runs the same `--remote` check weekly and on changes under
`public-repo/registry/`, so a stale entry is caught even if someone forgets step 3.

The client pins installs to the tag/commit; it never silently follows the default branch when a
fixed ref is present.
