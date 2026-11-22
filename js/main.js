/* Minimalistische vanilla JS: nav-toggle, header-status, reveal, image-fallback */
(function () {
  "use strict";

  /* Zonder JS blijven .reveal-elementen zichtbaar: stijl is gated op .js */
  document.documentElement.classList.add("js");

  /* 1. Mobiel menu */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  var setMenu = function (open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Menu sluiten" : "Menu openen");
  };
  toggle.addEventListener("click", function () {
    setMenu(!nav.classList.contains("is-open"));
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") setMenu(false);
  });
  /* Menu ook sluiten met Escape; bij resize naar desktop menu resetten */
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      setMenu(false);
      toggle.focus();
    }
  });
  window.matchMedia("(min-width: 64.01em)").addEventListener("change", function (e) {
    if (e.matches) setMenu(false);
  });

  /* 2. Header krijgt vaste achtergrond na scrollen */
  var header = document.querySelector(".site-header");
  var onScroll = function () {
    header.classList.toggle("site-header--solid", window.scrollY > 40);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* 3. Reveal bij scrollen (met reduced-motion respect) */
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* 4. Als een placeholder-afbeelding niet laadt, gradient-fallback tonen */
  document.querySelectorAll("img").forEach(function (img) {
    img.addEventListener("error", function () { img.classList.add("is-hidden"); });
  });

  /* 5. Scrollspy: aria-current="true" op de actieve nav-link */
  var navLinks = Array.prototype.slice.call(nav.querySelectorAll(".nav-link"));
  var spyTargets = [];
  navLinks.forEach(function (link) {
    var target = document.querySelector(link.getAttribute("href"));
    if (target) spyTargets.push({ link: link, target: target });
  });
  if ("IntersectionObserver" in window && spyTargets.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (l) { l.removeAttribute("aria-current"); });
        var active = spyTargets.filter(function (s) { return s.target === entry.target; })[0];
        if (active) active.link.setAttribute("aria-current", "true");
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    spyTargets.forEach(function (s) { spy.observe(s.target); });
  }
})();
