/* CVBench project page: demo, image viewer, tabs, navigation and BibTeX copy. */
(function () {
  "use strict";
  const el = (id) => document.getElementById(id);
  const examples = window.CVBENCH_DEMO || [];

  /* ---------------- Demo: one question per task ---------------- */
  const tabs = el("demo-tabs");
  const grid = el("demo-grid");
  const somToggle = el("som-toggle");
  const somSwitch = el("som-switch");
  const player = el("demo-player");
  const slider = el("frame-slider");
  const playBtn = el("frame-play");
  const state = { i: 0, answered: false, frame: 1, timer: null };
  let ex = null;

  const isClip = (e) => e.split === "temporal";
  const grainLabel = (e) => `${e.grain.startsWith("Coarse") ? "Coarse-grained" : "Fine-grained"} ${e.split}`;

  function viewSrc(e, v) {
    if (isClip(e)) return `${e.dir}/f${state.frame}_v${v}.webp`;
    if (e.som && somToggle && !somToggle.checked) return `${e.dir}/clean/view_${v}.webp`;
    return `${e.dir}/view_${v}.jpg`;
  }

  function preload(e) {
    if (isClip(e)) {
      for (let f = 1; f <= e.frames; f++) for (let v = 1; v <= e.views; v++) new Image().src = `${e.dir}/f${f}_v${v}.webp`;
    } else {
      for (let v = 1; v <= e.views; v++) new Image().src = `${e.dir}/view_${v}.jpg`;
    }
  }

  function renderTabs() {
    [["spatial", "Spatial"], ["temporal", "Temporal"]].forEach(([split, name]) => {
      const row = document.createElement("div");
      row.className = "case-row";
      const group = document.createElement("span");
      group.className = "case-group";
      group.textContent = name;
      row.appendChild(group);
      examples.forEach((e, i) => {
        if (e.split !== split) return;
        const b = document.createElement("button");
        b.type = "button";
        b.className = "demo-tab";
        b.setAttribute("role", "tab");
        b.setAttribute("aria-selected", "false");
        b.dataset.index = String(i);
        b.textContent = e.label;
        b.addEventListener("click", () => select(i));
        row.appendChild(b);
      });
      tabs.appendChild(row);
    });
  }

  function renderViews() {
    grid.querySelectorAll(".view-cell").forEach((cell) => {
      const v = Number(cell.dataset.view);
      cell.hidden = v > ex.views;
      const img = cell.querySelector("img");
      img.src = viewSrc(ex, v);
      img.alt = `View ${v} of ${ex.dataset} question ${ex.number}` + (isClip(ex) ? `, frame ${state.frame} of ${ex.frames}` : "");
    });
    if (isClip(ex)) {
      slider.value = String(state.frame);
      el("frame-label").textContent = `Frame ${state.frame} / ${ex.frames}`;
    }
  }

  function setFrame(f) {
    state.frame = ((f - 1 + ex.frames) % ex.frames) + 1;
    renderViews();
    if (!lightbox.hidden && lbMode === "demo") showDemoView();
  }

  function stopPlay() {
    clearInterval(state.timer);
    state.timer = null;
    playBtn.textContent = "▶ Play";
    playBtn.setAttribute("aria-pressed", "false");
  }

  function togglePlay() {
    if (state.timer) { stopPlay(); return; }
    state.timer = setInterval(() => setFrame(state.frame + 1), 700);
    playBtn.textContent = "❚❚ Pause";
    playBtn.setAttribute("aria-pressed", "true");
  }

  function renderQuestion() {
    el("demo-chips").innerHTML = "";
    [[ex.task, "chip"], [grainLabel(ex), "chip blue"], [`${ex.dataset} · question #${ex.number}`, "chip blue"]]
      .forEach(([text, cls]) => {
        const c = document.createElement("span");
        c.className = cls;
        c.textContent = text;
        el("demo-chips").appendChild(c);
      });
    el("demo-question").textContent = ex.question;
    const box = el("demo-options");
    box.innerHTML = "";
    ex.options.forEach(([letter, text]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "option";
      b.dataset.letter = letter;
      const k = document.createElement("b");
      k.textContent = letter;
      const t = document.createElement("span");
      t.textContent = text;
      b.append(k, t);
      b.addEventListener("click", () => answer(letter));
      box.appendChild(b);
    });
    el("demo-result").hidden = true;
  }

  function answer(letter) {
    if (state.answered) return;
    state.answered = true;
    const ok = letter === ex.gt;
    el("demo-options").querySelectorAll(".option").forEach((b) => {
      b.disabled = true;
      if (b.dataset.letter === ex.gt) b.classList.add("correct");
      else if (b.dataset.letter === letter) b.classList.add("wrong");
    });
    const res = el("demo-result");
    res.innerHTML = "";
    const verdict = document.createElement("p");
    verdict.className = `verdict ${ok ? "good" : "bad"}`;
    verdict.textContent = ok ? `Correct: the answer is ${ex.gt}.` : `Not quite: the answer is ${ex.gt}.`;
    res.append(verdict);
    res.hidden = false;
  }

  function reset() {
    state.answered = false;
    renderQuestion();
  }

  function select(i) {
    if (state.timer) stopPlay();
    state.i = i;
    ex = examples[i];
    state.answered = false;
    state.frame = 1;
    tabs.querySelectorAll(".demo-tab").forEach((b) => b.setAttribute("aria-selected", String(Number(b.dataset.index) === i)));
    somSwitch.hidden = !ex.som;
    player.hidden = !isClip(ex);
    if (isClip(ex)) slider.max = String(ex.frames);
    renderViews();
    renderQuestion();
    preload(ex);
    if (examples[i + 1]) preload(examples[i + 1]);
  }

  /* ---------------- Full-resolution viewer (lightbox) ---------------- */
  const lightbox = el("lightbox");
  const stage = el("lightbox-stage");
  const lbImg = el("lightbox-image");
  const lbLabel = el("lightbox-label");
  const lbScale = el("lightbox-scale");
  const lbHint = el("lightbox-hint");
  const lbMoves = [...document.querySelectorAll(".lightbox-move")];
  const MIN_SCALE = 1;
  const MAX_SCALE = 6;
  let zoom = { s: 1, x: 0, y: 0 };
  let lbMode = null;          // "demo": a view of the current demo question; "figure": a static figure
  let lbView = 1;
  let lbReturnFocus = null;
  const pointers = new Map();
  let gesture = null;
  let moved = false;
  let downOnImage = false;

  function applyZoom() {
    const maxX = (zoom.s - 1) * lbImg.offsetWidth / 2;
    const maxY = (zoom.s - 1) * lbImg.offsetHeight / 2;
    zoom.x = Math.max(-maxX, Math.min(maxX, zoom.x));
    zoom.y = Math.max(-maxY, Math.min(maxY, zoom.y));
    lbImg.style.transform = `translate(${zoom.x}px, ${zoom.y}px) scale(${zoom.s})`;
    lbScale.textContent = `${Math.round(zoom.s * 100)}%`;
  }

  function zoomAt(clientX, clientY, s) {
    s = Math.max(MIN_SCALE, Math.min(MAX_SCALE, s));
    const r = stage.getBoundingClientRect();
    const px = clientX - (r.left + r.width / 2);
    const py = clientY - (r.top + r.height / 2);
    zoom.x = px - (s / zoom.s) * (px - zoom.x);
    zoom.y = py - (s / zoom.s) * (py - zoom.y);
    zoom.s = s;
    applyZoom();
  }

  function zoomCenter(s) {
    const r = stage.getBoundingClientRect();
    zoomAt(r.left + r.width / 2, r.top + r.height / 2, s);
  }

  // Switching views keeps the zoom level, so the same region can be compared across cameras.
  function showDemoView() {
    lbImg.src = viewSrc(ex, lbView);
    lbImg.alt = `View ${lbView} of ${ex.dataset} question ${ex.number}`;
    lbLabel.textContent = `View ${lbView} / ${ex.views}` + (isClip(ex) ? ` · frame ${state.frame} / ${ex.frames}` : "");
  }

  function openLightbox(mode, returnFocus) {
    lbMode = mode;
    lbReturnFocus = returnFocus;
    zoom = { s: 1, x: 0, y: 0 };
    lightbox.classList.toggle("is-demo", mode === "demo");
    lightbox.classList.toggle("is-clip", mode === "demo" && isClip(ex));
    lbHint.textContent = mode !== "demo"
      ? "Scroll or pinch to zoom · drag to pan · double-click to zoom in · Esc to close"
      : isClip(ex)
        ? "← → switch views · ↑ ↓ previous / next frame · scroll or pinch to zoom · drag to pan · Esc to close"
        : "← → switch views · scroll or pinch to zoom · drag to pan · Esc to close";
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    applyZoom();
    el("lightbox-close").focus();
  }

  function openDemoView(v, button) {
    lbView = v;
    showDemoView();
    openLightbox("demo", button);
  }

  function stepView(d) {
    lbView = ((lbView - 1 + d + ex.views) % ex.views) + 1;
    showDemoView();
  }

  function openFigure(button) {
    const figImg = button.querySelector("img");
    lbImg.src = figImg.currentSrc || figImg.src;
    lbImg.alt = figImg.alt;
    lbLabel.textContent = button.dataset.label || "";
    openLightbox("figure", button);
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");
    pointers.clear();
    gesture = null;
    if (lbReturnFocus) lbReturnFocus.focus();
  }

  const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

  function startGesture() {
    const [a, b] = [...pointers.values()];
    gesture = b
      ? { kind: "pinch", d: distance(a, b), s: zoom.s }
      : { kind: "pan", x: a.x, y: a.y, zx: zoom.x, zy: zoom.y };
  }

  if (lightbox) {
    document.querySelectorAll(".case-zoom").forEach((b) => b.addEventListener("click", () => openFigure(b)));
    lbMoves.forEach((b) => b.addEventListener("click", () => stepView(b.dataset.move === "prev" ? -1 : 1)));
    lightbox.querySelectorAll("[data-frame]").forEach((b) => b.addEventListener("click", () => setFrame(state.frame + (b.dataset.frame === "prev" ? -1 : 1))));
    el("lightbox-close").addEventListener("click", closeLightbox);
    lightbox.querySelectorAll("[data-zoom]").forEach((b) => b.addEventListener("click", () => {
      const k = b.dataset.zoom;
      if (k === "fit") { zoom = { s: 1, x: 0, y: 0 }; applyZoom(); }
      else zoomCenter(zoom.s * (k === "in" ? 1.5 : 1 / 1.5));
    }));

    stage.addEventListener("wheel", (e) => {
      e.preventDefault();
      zoomAt(e.clientX, e.clientY, zoom.s * Math.exp(-e.deltaY * 0.0015));
    }, { passive: false });

    stage.addEventListener("dblclick", (e) => {
      if (zoom.s < 1.5) zoomAt(e.clientX, e.clientY, 2.5);
      else { zoom = { s: 1, x: 0, y: 0 }; applyZoom(); }
    });

    stage.addEventListener("pointerdown", (e) => {
      stage.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 1) { moved = false; downOnImage = e.target === lbImg; }
      startGesture();
      stage.classList.add("is-dragging");
    });

    stage.addEventListener("pointermove", (e) => {
      if (!pointers.has(e.pointerId) || !gesture) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const [a, b] = [...pointers.values()];
      if (gesture.kind === "pinch" && b) {
        zoomAt((a.x + b.x) / 2, (a.y + b.y) / 2, gesture.s * distance(a, b) / gesture.d);
        moved = true;
      } else if (gesture.kind === "pan") {
        const dx = a.x - gesture.x, dy = a.y - gesture.y;
        if (Math.abs(dx) + Math.abs(dy) > 3) moved = true;
        zoom.x = gesture.zx + dx;
        zoom.y = gesture.zy + dy;
        applyZoom();
      }
    });

    const endPointer = (e) => {
      if (!pointers.delete(e.pointerId)) return;
      if (pointers.size) { startGesture(); return; }
      gesture = null;
      stage.classList.remove("is-dragging");
      // A plain click on the dark background (not on the image) closes the viewer.
      if (!moved && !downOnImage && e.type === "pointerup") closeLightbox();
    };
    stage.addEventListener("pointerup", endPointer);
    stage.addEventListener("pointercancel", endPointer);

    document.addEventListener("keydown", (e) => {
      if (lightbox.hidden) return;
      if (e.key === "Escape") { closeLightbox(); e.preventDefault(); }
      if (e.key === "+" || e.key === "=") { zoomCenter(zoom.s * 1.5); e.preventDefault(); }
      if (e.key === "-") { zoomCenter(zoom.s / 1.5); e.preventDefault(); }
      if (lbMode === "demo" && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
        stepView(e.key === "ArrowLeft" ? -1 : 1);
        e.preventDefault();
      }
      if (lbMode === "demo" && isClip(ex) && (e.key === "ArrowUp" || e.key === "ArrowDown")) {
        setFrame(state.frame + (e.key === "ArrowUp" ? -1 : 1));
        e.preventDefault();
      }
      if (e.key === "Tab") {  // keep keyboard focus inside the dialog
        const items = [...lightbox.querySelectorAll("button")].filter((b) => b.offsetParent !== null && !b.disabled);
        const i = items.indexOf(document.activeElement);
        const next = e.shiftKey ? (i <= 0 ? items.length - 1 : i - 1) : (i + 1) % items.length;
        items[next].focus();
        e.preventDefault();
      }
    });
    window.addEventListener("resize", () => { if (!lightbox.hidden) applyZoom(); });
  }

  if (examples.length && tabs && grid) {
    renderTabs();
    grid.querySelectorAll(".view-cell").forEach((cell) => cell.addEventListener("click", () => openDemoView(Number(cell.dataset.view), cell)));
    somToggle.addEventListener("change", () => { renderViews(); if (!lightbox.hidden && lbMode === "demo") showDemoView(); });
    el("frame-prev").addEventListener("click", () => { if (state.timer) stopPlay(); setFrame(state.frame - 1); });
    el("frame-next").addEventListener("click", () => { if (state.timer) stopPlay(); setFrame(state.frame + 1); });
    playBtn.addEventListener("click", togglePlay);
    slider.addEventListener("input", () => { if (state.timer) stopPlay(); setFrame(Number(slider.value)); });
    el("demo-reset").addEventListener("click", reset);
    select(0);
  }

  /* ---------------- Generic tab groups (examples, results) ---------------- */
  document.querySelectorAll("[data-tabs]").forEach((group) => {
    const groupTabs = [...group.querySelectorAll("[role=tab]")];
    groupTabs.forEach((tab) => tab.addEventListener("click", () => {
      groupTabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute("aria-selected", String(on));
        el(t.getAttribute("aria-controls")).hidden = !on;
      });
    }));
  });

  /* ---------------- Keep at least two words on the last line of a paragraph ---------------- */
  document.querySelectorAll(".lead, figcaption, .card p, .table-note, .abstract p, .ack, .settings dd")
    .forEach((p) => {
      const walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
      let last = null;
      for (let n; (n = walker.nextNode());) if (n.data.trim()) last = n;
      if (!last) return;
      const text = last.data.trimEnd();
      const i = text.lastIndexOf(" ");
      if (i > 0) last.data = text.slice(0, i) + " " + text.slice(i + 1) + last.data.slice(text.length);
    });

  /* ---------------- Highlight the current section in the top navigation ---------------- */
  const navLinks = [...document.querySelectorAll(".topnav-links a")];
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    const visible = new Map();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((en) => visible.set(en.target.id, en.isIntersecting ? en.intersectionRatio : 0));
      let best = null;
      sections.forEach((sec) => { if ((visible.get(sec.id) || 0) > 0 && best === null) best = sec.id; });
      navLinks.forEach((a) => a.classList.toggle("is-active", best !== null && a.getAttribute("href") === `#${best}`));
    }, { rootMargin: "-60px 0px -55% 0px", threshold: [0, 0.01] });
    sections.forEach((sec) => observer.observe(sec));
  }

  /* ---------------- BibTeX copy ---------------- */
  const copyBtn = el("copy-bibtex");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const text = el("bibtex-text").textContent;
      try {
        await navigator.clipboard.writeText(text);
        copyBtn.textContent = "Copied!";
      } catch (err) {
        const range = document.createRange();
        range.selectNodeContents(el("bibtex-text"));
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        copyBtn.textContent = "Press Ctrl+C";
      }
      setTimeout(() => { copyBtn.textContent = "Copy"; }, 1600);
    });
  }
})();
