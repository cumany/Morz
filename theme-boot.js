// 首帧启动页跟随上次主题底色：index.html 的 #boot 在 JS bundle 解析前就会出现，
// 读 localStorage 里 applyThemePreference 留下的小快照，避免暗色/第三方主题
// 冷启动时先闪一下默认纸色启动页。独立文件而不是内联：生产 CSP 只允许 'self'。
(function () {
  try {
    var raw = localStorage.getItem("morz.theme.boot.v1");
    if (!raw) return;
    var boot = JSON.parse(raw);
    if (!boot || boot.version !== 1 || typeof boot.id !== "string" || typeof boot.background !== "string") return;
    var prefs = JSON.parse(localStorage.getItem("morz.preferences") || "{}");
    if (!prefs || prefs.theme !== boot.id) return;
    var root = document.documentElement;
    root.style.setProperty("--boot-bg", boot.background);
    if (typeof boot.foreground === "string" && boot.foreground) root.style.setProperty("--boot-fg", boot.foreground);
    if (boot.dark) root.dataset.bootAppearance = "dark";
    root.style.backgroundColor = boot.background;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", boot.background);
  } catch (e) { /* 存储不可用 / 旧数据：保持默认启动页 */ }
})();
