// Shared header for every sb-lab page: home link + theme switch.
(function () {
  var root = document.documentElement;
  var saved = localStorage.getItem("sb-lab-theme");
  if (saved) root.setAttribute("data-theme", saved);
  var base = document.currentScript.getAttribute("data-base") || "./";
  var bar = document.createElement("div");
  bar.className = "lab-bar";
  var home = document.createElement("a");
  home.className = "home"; home.href = base; home.textContent = "sb-lab";
  var btn = document.createElement("button");
  function label() { btn.textContent = root.getAttribute("data-theme") === "dark" ? "☀" : "☾"; }
  btn.onclick = function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next); localStorage.setItem("sb-lab-theme", next); label();
  };
  label();
  bar.appendChild(home); bar.appendChild(btn);
  document.addEventListener("DOMContentLoaded", function () { document.body.prepend(bar); });
})();
