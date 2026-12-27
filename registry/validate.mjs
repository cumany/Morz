// Zero-dependency registry validator. Run: node registry/validate.mjs
// 加 --remote 会联网核对每个条目：tag/commit 是否存在、manifest/main（主题为 theme）
// 能否读取、manifest 版本是否与索引一致、sha256 是否匹配。索引指到未发布的版本时
// 用户会看到「有更新」但下载 404，所以发布索引前必须跑 --remote。
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const file = join(root, "index.json");
const errors = [];
const semver = /^v?\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$/;
const repoPattern = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;
const idPattern = /^[a-z0-9][a-z0-9._-]*$/;
const commitPattern = /^[0-9a-fA-F]{7,40}$/;
const THEME_SLOTS = ["colors", "typography", "headings", "code", "lists", "quote", "tables", "misc", "sidebar", "titlebar", "statusbar"];

let data;
try {
  data = JSON.parse(readFileSync(file, "utf8"));
} catch (error) {
  console.error(`registry/index.json is not valid JSON: ${error.message}`);
  process.exit(1);
}

if (!data || typeof data !== "object" || Array.isArray(data)) {
  console.error("registry/index.json root must be an object");
  process.exit(1);
}
if (data.schemaVersion !== 1) errors.push("schemaVersion must be 1");
if (typeof data.name !== "string" || !data.name.trim()) errors.push("name is required");
for (const key of ["plugins", "themes"]) {
  if (!Array.isArray(data[key])) errors.push(`${key} must be an array`);
}

const seenIds = new Set();
const seenRepos = { plugins: new Set(), themes: new Set() };
const STYLE_MIN_APP_VERSION = "0.4.0";

function versionParts(value) {
  const match = /^v?(\d+)\.(\d+)\.(\d+)/.exec(String(value ?? "").trim());
  return match ? match.slice(1).map(Number) : null;
}

function versionAtLeast(value, minimum) {
  const left = versionParts(value);
  const right = versionParts(minimum);
  if (!left || !right) return false;
  for (let i = 0; i < 3; i++) {
    if (left[i] !== right[i]) return left[i] > right[i];
  }
  return true;
}

/** 主题/片段的 manifest 路径：默认根 manifest.json；合集仓库可写子目录路径。 */
function manifestPathOf(entry) {
  return typeof entry.manifest === "string" && entry.manifest.trim() ? entry.manifest.trim() : "manifest.json";
}

function checkRepoPath(value, at) {
  if (value === undefined) return;
  if (typeof value !== "string" || !value.trim()) {
    errors.push(`${at} must be a non-empty string`);
    return;
  }
  if (value.startsWith("/") || /^[a-z][a-z0-9+.-]*:/i.test(value) || value.replace(/\\/g, "/").split("/").includes("..")) {
    errors.push(`${at} must be a repo-relative path (no leading /, scheme or ..)`);
  }
}

function checkImage(value, at) {
  if (value === undefined) return;
  if (typeof value !== "string" || !value.trim()) { errors.push(`${at} must be a non-empty string`); return; }
  if (/^(https:|data:)/i.test(value)) return;
  if (/^[a-z][a-z0-9+.-]*:/i.test(value)) { errors.push(`${at} must be https:, data: or a repo-relative path`); return; }
  if (value.startsWith("/") || value.replace(/\\/g, "/").split("/").includes("..")) {
    errors.push(`${at} must be repo-relative (no leading / or ..)`);
  }
}

function checkEntry(kind, entry, index) {
  const at = `${kind}[${index}]`;
  if (!entry || typeof entry !== "object" || Array.isArray(entry)) { errors.push(`${at} must be an object`); return; }
  for (const key of ["id", "name", "repo", "version"]) {
    if (typeof entry[key] !== "string" || !entry[key].trim()) errors.push(`${at}.${key} is required`);
  }
  if (typeof entry.id === "string") {
    if (!idPattern.test(entry.id)) errors.push(`${at}.id must match ${idPattern}`);
    if (seenIds.has(entry.id)) errors.push(`${at}.id duplicates another entry: ${entry.id}`);
    seenIds.add(entry.id);
  }
  if (typeof entry.repo === "string") {
    if (!repoPattern.test(entry.repo)) errors.push(`${at}.repo must be owner/repo`);
    // 主题允许同一仓库放多个样式片段，但每条必须指向不同的 manifest 子路径；
    // 插件不支持 manifest 子路径，仍按 repo 唯一。
    const repoKey = kind === "themes"
      ? `${entry.repo.toLowerCase()}#${manifestPathOf(entry).replace(/^\.?\//, "").toLowerCase()}`
      : entry.repo.toLowerCase();
    if (seenRepos[kind].has(repoKey)) {
      errors.push(kind === "themes"
        ? `${at} duplicates repo + manifest: ${entry.repo} (${manifestPathOf(entry)})`
        : `${at}.repo duplicates another ${kind} entry: ${entry.repo}`);
    }
    seenRepos[kind].add(repoKey);
  }
  if (typeof entry.version === "string" && !semver.test(entry.version)) errors.push(`${at}.version must be semver`);
  if (!entry.tag && !entry.commit) errors.push(`${at} needs tag or commit (installs must be pinned)`);
  if (entry.commit && !commitPattern.test(entry.commit)) errors.push(`${at}.commit must be a 7–40 char hex hash`);
  if (entry.trust && entry.trust !== "community") errors.push(`${at}.trust must be community in PRs`);
  if (entry.permissions && (!Array.isArray(entry.permissions) || entry.permissions.some(item => typeof item !== "string"))) {
    errors.push(`${at}.permissions must be an array of strings`);
  }
  if (entry.sha256 && (typeof entry.sha256 !== "object" || Array.isArray(entry.sha256) ||
    Object.values(entry.sha256).some(value => typeof value !== "string"))) {
    errors.push(`${at}.sha256 must be an object of strings`);
  }
  if (entry.changelog !== undefined && typeof entry.changelog !== "string") errors.push(`${at}.changelog must be a string`);
  if (kind === "plugins") checkImage(entry.icon, `${at}.icon`);
  if (kind === "themes") {
    checkImage(entry.preview, `${at}.preview`);
    if (entry.kind !== undefined && entry.kind !== "theme" && entry.kind !== "style") {
      errors.push(`${at}.kind must be "theme" or "style"`);
    }
    if (entry.slots !== undefined) {
      if (!Array.isArray(entry.slots) || entry.slots.some(slot => typeof slot !== "string" || !THEME_SLOTS.includes(slot))) {
        errors.push(`${at}.slots must be an array of known theme slots (${THEME_SLOTS.join(", ")})`);
      } else if (new Set(entry.slots).size !== entry.slots.length) {
        errors.push(`${at}.slots must not repeat a slot`);
      }
    }
    if (entry.kind === "style" && (!Array.isArray(entry.slots) || entry.slots.length === 0)) {
      errors.push(`${at}.kind="style" requires a non-empty slots array`);
    }
    if (entry.kind === "style") {
      if (typeof entry.minAppVersion !== "string" || !entry.minAppVersion.trim()) {
        errors.push(`${at}.kind="style" requires minAppVersion >= ${STYLE_MIN_APP_VERSION}`);
      } else if (!semver.test(entry.minAppVersion)) {
        errors.push(`${at}.minAppVersion must be semver`);
      } else if (!versionAtLeast(entry.minAppVersion, STYLE_MIN_APP_VERSION)) {
        errors.push(`${at}.kind="style" requires minAppVersion >= ${STYLE_MIN_APP_VERSION} (first core version with style snippets)`);
      }
    }
    if (entry.slots !== undefined && Array.isArray(entry.slots) && entry.slots.length === 0) {
      errors.push(`${at}.slots must not be empty when present`);
    }
    if (entry.modes !== undefined && (!Array.isArray(entry.modes) || entry.modes.some(mode => mode !== "light" && mode !== "dark"))) {
      errors.push(`${at}.modes must be an array of "light" / "dark"`);
    }
    for (const key of ["theme", "manifest"]) checkRepoPath(entry[key], `${at}.${key}`);
  }
}

if (Array.isArray(data.plugins)) data.plugins.forEach((entry, index) => checkEntry("plugins", entry, index));
if (Array.isArray(data.themes)) data.themes.forEach((entry, index) => checkEntry("themes", entry, index));

if (errors.length) {
  console.error(`registry/index.json has ${errors.length} error(s):`);
  for (const error of errors) console.error(` - ${error}`);
  process.exit(1);
}

const sha256 = text => createHash("sha256").update(text).digest("hex");

async function fetchText(url, timeoutMs = 15000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { signal: controller.signal, redirect: "follow" });
    return response.ok
      ? { ok: true, text: await response.text() }
      : { ok: false, status: response.status };
  } catch (error) {
    return { ok: false, status: 0, error: String(error?.message || error) };
  } finally {
    clearTimeout(timer);
  }
}

/** 先 raw.githubusercontent，再 jsDelivr；两者都 404 说明 ref/文件确实不存在。 */
async function fetchRepoFile(repo, ref, path) {
  const encoded = path.split("/").map(encodeURIComponent).join("/");
  const sources = [
    `https://raw.githubusercontent.com/${repo}/${ref}/${encoded}`,
    `https://cdn.jsdelivr.net/gh/${repo}@${ref}/${encoded}`,
  ];
  let last = { ok: false, status: 0 };
  for (const url of sources) {
    last = await fetchText(url);
    if (last.ok) return last;
  }
  return last;
}

async function verifyRemoteEntry(kind, entry) {
  const problems = [];
  const at = `${kind}:${entry.id}`;
  const ref = entry.commit || entry.tag;
  const hashes = entry.sha256 ?? {};
  const manifestPath = entry.manifest || "manifest.json";
  const manifestResult = await fetchRepoFile(entry.repo, ref, manifestPath);
  if (!manifestResult.ok) {
    problems.push(`${at} ${manifestPath} 不可读取（${entry.repo}@${ref}，HTTP ${manifestResult.status || manifestResult.error}）——tag 可能还没发布`);
    return problems;
  }
  if (hashes.manifest && sha256(manifestResult.text) !== hashes.manifest) problems.push(`${at} manifest.json sha256 不匹配`);
  let manifest;
  try {
    manifest = JSON.parse(manifestResult.text);
  } catch {
    problems.push(`${at} manifest.json 不是合法 JSON`);
    return problems;
  }
  if (String(manifest.version ?? "") !== String(entry.version)) {
    problems.push(`${at} manifest 版本 ${manifest.version ?? "(缺失)"} ≠ 索引 ${entry.version}`);
  }
  if (manifest.id && manifest.id !== entry.id) problems.push(`${at} manifest id ${manifest.id} ≠ 索引 ${entry.id}`);
  if (kind === "themes" && entry.kind === "style" && !manifest.minAppVersion) {
    problems.push(`${at} 样式片段 manifest.json 需要 minAppVersion（0.4.0 起支持样式片段）`);
  }
  if (entry.minAppVersion && manifest.minAppVersion && String(manifest.minAppVersion) !== String(entry.minAppVersion)) {
    problems.push(`${at} manifest minAppVersion ${manifest.minAppVersion} ≠ 索引 ${entry.minAppVersion}`);
  }
  const themeEntry = kind === "themes";
  const styleEntry = themeEntry && entry.kind === "style";
  const mainPath = kind === "plugins"
    ? (manifest.main || "main.js")
    : (entry.theme || manifest.theme || "theme.css");
  const mainHashKey = kind === "plugins" ? "main" : "theme";
  if (themeEntry) {
    // 索引缺省 kind 按 theme 处理；manifest 显式声明时必须与索引一致，
    // 样式片段必须写明 kind: "style"，否则客户端会把 manifest 当主题安装。
    if (styleEntry && manifest.kind !== "style") {
      problems.push(`${at} 样式片段 manifest.json 需要 "kind": "style"`);
    } else if (!styleEntry && manifest.kind === "style") {
      problems.push(`${at} manifest kind=style 与索引 kind=theme 不一致（需要同步 kind）`);
    } else if (manifest.kind !== undefined && manifest.kind !== "theme" && manifest.kind !== "style") {
      problems.push(`${at} manifest kind 无效：${manifest.kind}`);
    }
  }
  if (!styleEntry) {
    const mainResult = await fetchRepoFile(entry.repo, ref, mainPath);
    if (!mainResult.ok) {
      problems.push(`${at} ${mainPath} 不可读取（HTTP ${mainResult.status || mainResult.error}）`);
    } else {
      const expected = hashes[mainHashKey] ?? hashes[mainPath];
      if (expected && sha256(mainResult.text) !== expected) problems.push(`${at} ${mainPath} sha256 不匹配`);
    }
  }
  // 样式片段 / 模块化主题：索引与 manifest 的 slots 必须一致，且每个槽位都要有
  // modules/<slot>.css（相对 manifest / 主题文件所在目录）。
  const entrySlots = themeEntry && Array.isArray(entry.slots) ? entry.slots : [];
  const manifestSlots = themeEntry && Array.isArray(manifest.slots) ? manifest.slots : [];
  if (themeEntry) {
    if (styleEntry && !entrySlots.length) problems.push(`${at} 样式片段缺少索引 slots 清单`);
    if (styleEntry && !manifestSlots.length) problems.push(`${at} 样式片段 manifest.json 缺少 slots 数组`);
    if (manifest.slots !== undefined && (!Array.isArray(manifest.slots) || manifest.slots.some(slot => typeof slot !== "string" || !THEME_SLOTS.includes(slot)))) {
      problems.push(`${at} manifest slots 必须是已知槽位数组（${THEME_SLOTS.join(", ")}）`);
    } else if (manifestSlots.length && new Set(manifestSlots).size !== manifestSlots.length) {
      problems.push(`${at} manifest slots 不能重复`);
    }
    const entrySet = new Set(entrySlots);
    const manifestSet = new Set(manifestSlots);
    if (entrySet.size && manifestSet.size && (entrySet.size !== manifestSet.size || [...entrySet].some(slot => !manifestSet.has(slot)))) {
      problems.push(`${at} manifest slots [${manifestSlots.join(", ")}] 与索引 slots [${entrySlots.join(", ")}] 不一致`);
    }
  }
  const installRoot = kind === "plugins"
    ? manifestPath
    : styleEntry ? (entry.theme || manifestPath) : (entry.theme || manifest.theme || "theme.css");
  const baseDir = installRoot.includes("/") ? installRoot.slice(0, installRoot.lastIndexOf("/") + 1) : "";
  const slots = [...new Set([...entrySlots, ...manifestSlots])];
  const slotPaths = new Set();
  for (const slot of slots) {
    if (typeof slot !== "string" || !THEME_SLOTS.includes(slot)) { problems.push(`${at} slots 含未知槽位 ${slot}`); continue; }
    const path = `${baseDir}modules/${slot}.css`;
    const shortPath = `modules/${slot}.css`;
    slotPaths.add(path);
    slotPaths.add(shortPath);
    const result = await fetchRepoFile(entry.repo, ref, path);
    if (!result.ok) {
      problems.push(`${at} ${path} 不可读取（HTTP ${result.status || result.error}）`);
    } else {
      const expected = hashes[path] ?? hashes[shortPath] ?? hashes[slot];
      if (expected && sha256(result.text) !== expected) problems.push(`${at} ${path} sha256 不匹配`);
    }
  }
  // 其余显式哈希（styles 等）：索引写了就必须能下载且一致。
  for (const [key, expected] of Object.entries(hashes)) {
    if (key === "manifest" || key === mainHashKey || key === mainPath || slotPaths.has(key)) continue;
    if (slots.includes(key)) continue;
    const path = key === "styles" ? "styles.css" : key;
    const result = await fetchRepoFile(entry.repo, ref, path);
    if (!result.ok) problems.push(`${at} ${path} 不可读取（HTTP ${result.status || result.error}）`);
    else if (sha256(result.text) !== expected) problems.push(`${at} ${path} sha256 不匹配`);
  }
  return problems;
}

if (process.argv.includes("--remote")) {
  const entries = [
    ...(Array.isArray(data.plugins) ? data.plugins : []).map(entry => ["plugins", entry]),
    ...(Array.isArray(data.themes) ? data.themes : []).map(entry => ["themes", entry]),
  ];
  const problems = [];
  for (const [kind, entry] of entries) {
    const found = await verifyRemoteEntry(kind, entry);
    if (found.length) problems.push(...found);
    else console.log(`OK ${kind}:${entry.id} ${entry.version} @ ${entry.commit || entry.tag}`);
  }
  if (problems.length) {
    console.error(`\nremote check failed (${problems.length}):`);
    for (const problem of problems) console.error(` - ${problem}`);
    process.exit(1);
  }
  console.log(`remote check OK (${entries.length} entries)`);
}

console.log(`registry/index.json OK (${Array.isArray(data.plugins) ? data.plugins.length : 0} plugins, ${Array.isArray(data.themes) ? data.themes.length : 0} themes)`);
