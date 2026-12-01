(() => {
  const r = document.documentElement, P = ["ember", "amber", "forest", "retro"];
  let t = null, p = null;
  try { t = localStorage.getItem("pu-theme"); p = localStorage.getItem("pu-palette"); } catch {}
  const q = new URLSearchParams(location.search).get("palette");
  if (P.includes(q)) { p = q; try { localStorage.setItem("pu-palette", q); } catch {} }
  if (t !== "light" && t !== "dark") t = matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  if (!P.includes(p)) p = "retro";
  r.dataset.theme = t;
  r.dataset.palette = p;
})();
