// PLNet-12 project page
(function () {
  "use strict";

  // ---------- highlight the current section in the top navigation ----------
  var links = Array.prototype.slice.call(document.querySelectorAll(".topnav-links a"));
  var sections = links
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    var visible = {};
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { visible[e.target.id] = e.isIntersecting ? e.intersectionRatio : 0; });
      var best = null, bestRatio = 0;
      sections.forEach(function (s) {
        if ((visible[s.id] || 0) > bestRatio) { best = s.id; bestRatio = visible[s.id]; }
      });
      links.forEach(function (a) { a.classList.toggle("is-active", best && a.getAttribute("href") === "#" + best); });
    }, { rootMargin: "-56px 0px -40% 0px", threshold: [0, 0.15, 0.4, 0.7] });
    sections.forEach(function (s) { io.observe(s); });
  }

  // ---------- results: switch between the two models ----------
  var segButtons = document.querySelectorAll(".seg button[data-model]");
  var tables = document.querySelectorAll(".results-wrap[data-model]");
  segButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var m = btn.getAttribute("data-model");
      segButtons.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
      tables.forEach(function (t) { t.hidden = t.getAttribute("data-model") !== m; });
    });
  });

  // ---------- skeleton animations: play when visible, pause on request ----------
  var videos = Array.prototype.slice.call(document.querySelectorAll(".move-stage video"));
  var toggle = document.getElementById("motion-toggle");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var paused = reduce;

  function play(v) { var p = v.play(); if (p && p.catch) { p.catch(function () {}); } }
  function sync() {
    if (toggle) {
      toggle.textContent = paused ? "Play animations" : "Pause animations";
      toggle.setAttribute("aria-pressed", String(paused));
    }
    videos.forEach(function (v) { if (paused) { v.pause(); } else if (v.dataset.visible === "1") { play(v); } });
  }
  if ("IntersectionObserver" in window) {
    var vio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        e.target.dataset.visible = e.isIntersecting ? "1" : "0";
        if (e.isIntersecting && !paused) { play(e.target); } else { e.target.pause(); }
      });
    }, { threshold: 0.2 });
    videos.forEach(function (v) { vio.observe(v); });
  } else {
    videos.forEach(function (v) { v.dataset.visible = "1"; });
  }
  if (toggle) { toggle.addEventListener("click", function () { paused = !paused; sync(); }); }
  sync();

  // ---------- copy BibTeX ----------
  var copyBtn = document.getElementById("copy-bibtex");
  var bib = document.getElementById("bibtex-text");
  if (copyBtn && bib) {
    copyBtn.addEventListener("click", function () {
      var text = bib.textContent;
      var done = function () { copyBtn.textContent = "Copied!"; setTimeout(function () { copyBtn.textContent = "Copy"; }, 1600); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () {});
      } else {
        var r = document.createRange(); r.selectNodeContents(bib);
        var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
        try { document.execCommand("copy"); done(); } catch (e) { /* ignore */ }
        s.removeAllRanges();
      }
    });
  }
})();
