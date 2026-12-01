(function () {
  var theme = "dark";
  try {
    var saved = window.localStorage.getItem("alsharma.theme.v1");
    if (saved === "light" || saved === "dark") {
      theme = saved;
    }
  } catch {
    // Storage unavailable; keep default dark theme.
  }
  document.documentElement.setAttribute("data-theme", theme);
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", theme === "light" ? "#eceef2" : "#07080a");
  }
})();
