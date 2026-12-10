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
  if (location.protocol === "file:") {
    place = path.indexOf("/_public/") >= 0 ? "public" : path.indexOf("/_safe/") >= 0 ? "safe" : "local";
  } else {
    place = /github\.io$/.test(location.hostname) ? "public" : "safe";
  }
  var isHub = document.currentScript.getAttribute("data-hub") === "1";
  var brand = "sb-lab " + (isHub ? "hub" : PLACE_NAMES[place]);
  var own = document.title.replace(/\s*\u00b7\s*sb-lab\s*$/, "");
  document.title = (document.currentScript.getAttribute("data-base") === "./") ? brand : brand + " " + own;
  var bar = document.createElement("div");
  bar.className = "lab-bar";
  var home = document.createElement("a");
  home.className = "home"; home.href = base + "index.html"; home.textContent = brand;
  var btn = document.createElement("button");
  function label() { btn.textContent = root.getAttribute("data-theme") === "dark" ? "\u2600" : "\u263e"; }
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
  if (location.protocol === "file:" && place === "local") {
    var dev = document.createElement("button");
    function devLabel() { dev.textContent = root.getAttribute("data-device") === "phone" ? "\ud83d\udda5" : "\ud83d\udcf1"; }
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
    if (chips) right.insertBefore(chips, btn);
    // Safe copy can jump to public; public knows nothing about safe or hub.
    if (place === "safe") {
      var go = document.createElement("a");
      go.className = "chip"; go.href = PUBLIC_URL; go.textContent = PLACE_NAMES["public"];
      right.insertBefore(go, btn);
    }
    document.body.prepend(bar);
  });
})();
