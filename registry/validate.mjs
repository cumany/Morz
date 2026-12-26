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
    if (seenRepos[kind].has(entry.repo.toLowerCase())) errors.push(`${at}.repo duplicates another ${kind} entry: ${entry.repo}`);
    seenRepos[kind].add(entry.repo.toLowerCase());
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
  if (kind === "themes") checkImage(entry.preview, `${at}.preview`);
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
  const manifestResult = await fetchRepoFile(entry.repo, ref, "manifest.json");
  if (!manifestResult.ok) {
    problems.push(`${at} manifest.json 不可读取（${entry.repo}@${ref}，HTTP ${manifestResult.status || manifestResult.error}）——tag 可能还没发布`);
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
  const mainPath = kind === "plugins"
    ? (manifest.main || "main.js")
    : (entry.theme || manifest.theme || "theme.css");
  const mainHashKey = kind === "plugins" ? "main" : "theme";
  const mainResult = await fetchRepoFile(entry.repo, ref, mainPath);
  if (!mainResult.ok) {
    problems.push(`${at} ${mainPath} 不可读取（HTTP ${mainResult.status || mainResult.error}）`);
  } else {
    const expected = hashes[mainHashKey] ?? hashes[mainPath];
    if (expected && sha256(mainResult.text) !== expected) problems.push(`${at} ${mainPath} sha256 不匹配`);
  }
  // 其余显式哈希（styles 等）：索引写了就必须能下载且一致。
  for (const [key, expected] of Object.entries(hashes)) {
    if (key === "manifest" || key === mainHashKey || key === mainPath) continue;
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
