// Homepage behaviour: registry photo switch, mobile menu, active nav item, stage line, price accordion, sticky call bar.
// Everything works as plain links/content without this script.
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Registry: hover/focus on a name switches the photo; click goes to the project card (normal anchor). */
const frame = document.querySelector<HTMLElement>("[data-registry-frame]");
if (frame) {
  const imgs = Array.from(frame.querySelectorAll("img"));
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".registry__link"));
  const cap = document.querySelector<HTMLElement>("[data-registry-caption]");
  const type = document.querySelector<HTMLElement>("[data-registry-type]");
  const show = (i: number) => {
    imgs.forEach((img, k) => img.classList.toggle("is-current", k === i));
    links.forEach((a, k) => a.classList.toggle("is-current", k === i));
    const a = links[i];
    if (cap && a) cap.textContent = a.querySelector(".registry__name")?.textContent ?? "";
    if (type && a) type.textContent = a.querySelector(".registry__type")?.textContent ?? "";
  };
  links.forEach((a, i) => {
    a.addEventListener("mouseenter", () => show(i));
    a.addEventListener("focus", () => show(i));
  });
}

/* Mobile menu */
const burger = document.querySelector<HTMLButtonElement>(".site-header__burger");
const menu = document.getElementById("menu");
if (burger && menu) {
  const close = menu.querySelector<HTMLButtonElement>(".menu__close");
  const outside = [document.getElementById("main"), document.querySelector(".site-footer"), document.querySelector(".callbar")];
  const setOpen = (open: boolean, restore = true) => {
    menu.hidden = !open;
    burger.setAttribute("aria-expanded", String(open));
    document.documentElement.style.overflow = open ? "hidden" : "";
    outside.forEach((el) => el && ((el as HTMLElement).inert = open));
    if (open) close?.focus();
    else if (restore) burger.focus();
  };
  burger.addEventListener("click", () => setOpen(true));
  close?.addEventListener("click", () => setOpen(false));
  menu.addEventListener("click", (e) => {
    if ((e.target as HTMLElement).closest("a")) setOpen(false, false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !menu.hidden) setOpen(false);
  });
  window.matchMedia("(min-width: 1024px)").addEventListener("change", (m) => m.matches && !menu.hidden && setOpen(false, false));
}

/* Active nav item */
const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>(".site-nav__link"));
if (navLinks.length && "IntersectionObserver" in window) {
  const byId = new Map(navLinks.map((a) => [a.hash.slice(1), a]));
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      navLinks.forEach((a) => { a.classList.remove("is-active"); a.removeAttribute("aria-current"); });
      const a = byId.get(e.target.id);
      if (a) { a.classList.add("is-active"); a.setAttribute("aria-current", "true"); }
    }
  }, { rootMargin: "-45% 0px -50% 0px" });
  byId.forEach((_a, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
}

/* Stage line: drawn once when it enters the screen */
const stages = document.querySelector<HTMLElement>(".stages");
if (stages) {
  if (reduce || navigator.webdriver || !("IntersectionObserver" in window)) stages.classList.add("is-drawn");
  else {
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { stages.classList.add("is-drawn"); io.disconnect(); }
    }, { threshold: 0.3 });
    io.observe(stages);
  }
}

/* Price groups: accordion on phones, all open and static on desktop */
const groups = Array.from(document.querySelectorAll<HTMLDetailsElement>(".price-group"));
const prices = document.querySelector<HTMLElement>(".prices");
const wide = window.matchMedia("(min-width: 1024px)");
const applyPrices = () => {
  prices?.classList.toggle("is-static", wide.matches);
  if (wide.matches) groups.forEach((g) => (g.open = true));
};
groups.forEach((g) => g.querySelector("summary")?.addEventListener("click", (e) => { if (wide.matches) e.preventDefault(); }));
applyPrices();
wide.addEventListener("change", applyPrices);

/* Sticky call bar after the first screen (phones) */
const bar = document.querySelector<HTMLElement>(".callbar");
const hero = document.getElementById("top");
if (bar && hero && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(([e]) => {
    const shown = !e.isIntersecting && e.boundingClientRect.top < 0;
    bar.classList.toggle("is-shown", shown);
    bar.toggleAttribute("inert", !shown);
  });
  bar.setAttribute("inert", "");
  io.observe(hero);
}
export {};
