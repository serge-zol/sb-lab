// Shared header for every sb-lab page: home link + theme switch.
(function () {
  var root = document.documentElement;
  var saved = localStorage.getItem("sb-lab-theme");
  if (saved) root.setAttribute("data-theme", saved);
  var base = document.currentScript.getAttribute("data-base") || "./";
  // Place of this copy: local (lab on PC), public (GitHub), safe (safe hosting).
  var PLACE_NAMES = { local: "local", public: "public", safe: "safe" };
  var path = location.pathname.replace(/\\/g, "/");
  var place;
  if (location.protocol === "file:" || /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
    place = path.indexOf("/_public/") >= 0 ? "public" : path.indexOf("/_safe/") >= 0 ? "safe" : "local";
  } else {
    place = /github\.io$/.test(location.hostname) ? "public" : "safe";
  }
  var isHub = document.currentScript.getAttribute("data-hub") === "1";
  var brand = "sb-lab " + (isHub ? "hub" : PLACE_NAMES[place]);
  var own = document.title.replace(/\s*\u00b7\s*sb-lab\s*$/, "");
  document.title = (document.currentScript.getAttribute("data-base") === "./") ? brand : brand + " " + own;
  var ICON = {
    "maximize": '<path d="M15 3h6v6" /> <path d="m21 3-7 7" /> <path d="m3 21 7-7" /> <path d="M9 21H3v-6" />',
    "smartphone": '<rect x="6" y="2" width="12" height="20" rx="2" ry="2" /> <path d="M12 18h.01" />',
    "monitor": '<rect width="20" height="14" x="2" y="3" rx="2" /> <line x1="8" x2="16" y1="21" y2="21" /> <line x1="12" x2="12" y1="17" y2="21" />',
    "moon": '<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />',
    "sun": '<circle cx="12" cy="12" r="4" /> <path d="M12 2v2" /> <path d="M12 20v2" /> <path d="m4.93 4.93 1.41 1.41" /> <path d="m17.66 17.66 1.41 1.41" /> <path d="M2 12h2" /> <path d="M20 12h2" /> <path d="m6.34 17.66-1.41 1.41" /> <path d="m19.07 4.93-1.41 1.41" />'
  };
  function ico(n) { return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-3px">' + ICON[n] + "</svg>"; }
  var bar = document.createElement("div");
  bar.className = "lab-bar";
  var home = document.createElement("a");
  home.className = "home"; home.href = base + "index.html"; home.textContent = brand;
  var btn = document.createElement("button");
  function label() { btn.innerHTML = ico(root.getAttribute("data-theme") === "dark" ? "sun" : "moon"); }
  btn.onclick = function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next); localStorage.setItem("sb-lab-theme", next); label();
  };
  label();
  bar.appendChild(home);
  var PUBLIC_URL = "https://serge-zol.github.io/sb-lab/";
  var right = document.createElement("div");
  right.className = "lab-right";
  bar.appendChild(right);
  right.appendChild(btn);
  // Phone-width preview (Redmi Note 10 Pro, 393 css px): only on the PC copy (hub and local pages).
  if ((location.protocol === "file:" || /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) && place === "local") {
    var dev = document.createElement("button");
    function devLabel() { dev.innerHTML = ico(root.getAttribute("data-device") === "phone" ? "maximize" : "smartphone"); }
    if (localStorage.getItem("sb-lab-device") === "phone") root.setAttribute("data-device", "phone");
    dev.title = "phone / desktop";
    dev.onclick = function () {
      var on = root.getAttribute("data-device") !== "phone";
      if (on) root.setAttribute("data-device", "phone"); else root.removeAttribute("data-device");
      localStorage.setItem("sb-lab-device", on ? "phone" : "desktop"); devLabel();
    };
    devLabel();
    right.insertBefore(dev, btn);
  }
  document.addEventListener("DOMContentLoaded", function () {
    // Level 1 filter (place): only the hub page has it; move it into the bar.
    var chips = document.getElementById("lab-place");
    if (chips) { right.insertBefore(chips, right.firstChild); var sep = document.createElement("span"); sep.className = "lab-sep"; sep.textContent = "|"; chips.after(sep); }
    // Safe copy can jump to public; public knows nothing about safe or hub.
    if (place === "safe") {
      var go = document.createElement("a");
      go.className = "chip"; go.href = PUBLIC_URL; go.textContent = PLACE_NAMES["public"];
      right.insertBefore(go, btn);
    }
    document.body.prepend(bar);
    // Contents: highlight the section being read.
    var links = document.querySelectorAll(".rail-l a[href^='#']");
    if (links.length && "IntersectionObserver" in window) {
      var map = {};
      links.forEach(function (l) { map[l.getAttribute("href").slice(1)] = l; });
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) { links.forEach(function (l) { l.classList.remove("on"); }); if (map[e.target.id]) map[e.target.id].classList.add("on"); }
        });
      }, { rootMargin: "-80px 0px -70% 0px" });
      document.querySelectorAll(".article h2[id]").forEach(function (h) { io.observe(h); });
    }
    // Zoom: any card image that is not inside a link opens full screen; click or Esc closes.
    var box = document.createElement("div");
    box.className = "lab-zoom";
    var big = document.createElement("img");
    box.appendChild(big);
    document.body.appendChild(box);
    var blk = document.createElement("div");
    blk.className = "lab-zoom-blk";
    box.appendChild(blk);
    function shut() { box.classList.remove("on", "blk"); big.removeAttribute("src"); blk.innerHTML = ""; }
    box.onclick = shut;
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") shut(); });
    // Live text samples (class "live"): show the same text large.
    document.querySelectorAll(".card .live").forEach(function (lv) {
      lv.classList.add("zoomable");
      lv.onclick = function () { blk.innerHTML = lv.innerHTML; blk.style.cssText = lv.style.cssText; box.classList.add("on", "blk"); };
    });
    // Images wrapped in a.zoom (work without JS: open the file); with JS: overlay.
    document.querySelectorAll("a.zoom").forEach(function (lk) {
      lk.onclick = function (e) { e.preventDefault(); var im = lk.querySelector("img"); big.src = im.currentSrc || im.src; big.alt = im.alt; box.classList.add("on"); };
    });
    document.querySelectorAll(".card img, .article figure img").forEach(function (im) {
      if (im.closest("a") || im.closest(".hubcard")) return;
      im.classList.add("zoomable");
      im.onclick = function () { big.src = im.currentSrc || im.src; big.alt = im.alt; box.classList.add("on"); };
    });
  });
})();
