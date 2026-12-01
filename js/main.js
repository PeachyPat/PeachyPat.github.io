(() => {
  const r = document.documentElement;
  const $ = (s, ctx = document) => ctx.querySelector(s);
  const $$ = (s, ctx = document) => [...ctx.querySelectorAll(s)];
  const save = (k, v) => { try { localStorage.setItem(k, v); } catch {} };

  // Theme toggle
  const themeBtn = $("#theme-toggle");
  const syncTheme = () => {
    if (!themeBtn) return;
    const light = r.dataset.theme === "light";
    themeBtn.setAttribute("aria-pressed", String(light));
    themeBtn.textContent = light ? "Dark" : "Light";
  };
  syncTheme();
  themeBtn?.addEventListener("click", () => {
    r.dataset.theme = r.dataset.theme === "dark" ? "light" : "dark";
    save("pu-theme", r.dataset.theme);
    syncTheme();
  });

  // Palette swatches
  const swatches = $$(".swatch");
  const syncSwatches = () => swatches.forEach((s) => s.setAttribute("aria-pressed", String(s.dataset.palette === r.dataset.palette)));
  syncSwatches();
  swatches.forEach((s) => s.addEventListener("click", () => {
    r.dataset.palette = s.dataset.palette;
    save("pu-palette", s.dataset.palette);
    syncSwatches();
  }));

  // Mobile nav
  const navBtn = $("#nav-toggle"), nav = $("#primary-nav");
  if (navBtn && nav) {
    navBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      navBtn.setAttribute("aria-expanded", String(open));
    });
    $$(".nav-link", nav).forEach((a) => a.addEventListener("click", () => {
      nav.classList.remove("is-open");
      navBtn.setAttribute("aria-expanded", "false");
    }));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        navBtn.setAttribute("aria-expanded", "false");
        navBtn.focus();
      }
    });
  }

  // Projects, Labs & Notes filtering (delegated on filter-bar so it never misses clicks)
  const filterBar = $(".filter-bar");
  const grid = $("#work-cards-grid");
  if (filterBar && grid) {
    const pills = $$(".filter-pill[data-filter]", filterBar);
    const cards = $$(".work-card[data-category]", grid);
    filterBar.addEventListener("click", (e) => {
      const pill = e.target.closest(".filter-pill[data-filter]");
      if (!pill) return;
      const filter = pill.dataset.filter || "all";
      pills.forEach((b) => {
        const on = b === pill;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      cards.forEach((c) => {
        const show = filter === "all" || c.dataset.category === filter;
        c.classList.toggle("is-hidden", !show);
        c.hidden = !show;
      });
    });
  }

  // Active section highlight
  const navLinks = $$(".nav-link[data-nav-section]");
  const setActive = (target) => navLinks.forEach((l) => l.classList.toggle("active", l === target));
  if (navLinks.length) {
    navLinks.forEach((l) => l.addEventListener("click", () => setActive(l)));
    if ("IntersectionObserver" in window) {
      const map = new Map();
      navLinks.forEach((l) => { const s = document.getElementById(l.dataset.navSection); if (s) map.set(s, l); });
      const obs = new IntersectionObserver((entries) => {
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
          setActive(navLinks[navLinks.length - 1]);
          return;
        }
        const top = entries.filter((x) => x.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (top) setActive(map.get(top.target));
      }, { rootMargin: "-20% 0px -50% 0px", threshold: [0.05, 0.2, 0.5] });
      map.forEach((_, s) => obs.observe(s));
      window.addEventListener("scroll", () => {
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) setActive(navLinks[navLinks.length - 1]);
      }, { passive: true });
    }
  }

  // Year
  const yr = $("#year");
  if (yr) yr.textContent = String(Math.max(2026, new Date().getFullYear()));
})();
