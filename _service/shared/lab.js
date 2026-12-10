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
  home.className = "home"; home.href = base; home.textContent = brand;
  var btn = document.createElement("button");
  function label() { btn.textContent = root.getAttribute("data-theme") === "dark" ? "\u2600" : "\u263e"; }
  btn.onclick = function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next); localStorage.setItem("sb-lab-theme", next); label();
  };
  label();
  bar.appendChild(home); bar.appendChild(btn);
  document.addEventListener("DOMContentLoaded", function () { document.body.prepend(bar); });
})();
