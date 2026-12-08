/* ==========================================================================
   Zahra — Portfolio deck navigation
   ========================================================================== */
(function () {
  "use strict";

  var docEl = document.documentElement;
  var slides = Array.prototype.slice.call(document.querySelectorAll(".slide"));
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".tab"));
  var deck = document.getElementById("deck");
  var stage = document.getElementById("stage-frame");
  var stageWrap = document.getElementById("stage");
  var prevBtn = document.getElementById("prev-slide");
  var nextBtn = document.getElementById("next-slide");
  var counterNow = document.getElementById("slide-number");
  var dotsWrap = document.getElementById("dots");
  var railName = document.getElementById("rail-name");
  var railSub = document.getElementById("rail-sub");

  if (!slides.length) return;

  var SECTION_LABEL = {
    home: "Home",
    about: "About",
    education: "Education",
    skills: "Skills",
    projects: "Projects",
    achievements: "Achievements",
    contact: "Contact"
  };

  var sections = {};
  slides.forEach(function (slide, index) {
    var section = slide.dataset.section;
    (sections[section] = sections[section] || []).push(index);
    slide.setAttribute("aria-hidden", "true");
  });

  var current = -1;
  var isShot = new URLSearchParams(location.search).has("shot");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------ *
   * Stagger index for entrance animation
   * ------------------------------------------------------------------ */
  slides.forEach(function (slide) {
    var kids = slide.querySelectorAll(".scene > *");
    for (var i = 0; i < kids.length; i++) kids[i].style.setProperty("--i", i);
  });

  /* ------------------------------------------------------------------ *
   * Stage scaling
   * ------------------------------------------------------------------ */
  function fitStage() {
    if (isShot || docEl.classList.contains("is-mobile")) return;
    var cs = getComputedStyle(stageWrap);
    var availW = stageWrap.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    var availH = stageWrap.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    if (!availW || !availH) return;
    var scale = Math.min(availW / 1920, availH / 1080);
    scale = Math.max(0.15, Math.min(scale, 2));
    stage.style.width = Math.round(1920 * scale * 1000) / 1000 + "px";
    stage.style.height = Math.round(1080 * scale * 1000) / 1000 + "px";
    stage.style.setProperty("--scale", scale);
  }

  var resizeTimer = null;
  function onResize() {
    if (resizeTimer) cancelAnimationFrame(resizeTimer);
    resizeTimer = requestAnimationFrame(fitStage);
  }
  window.addEventListener("resize", onResize);
  if (window.ResizeObserver) {
    new ResizeObserver(onResize).observe(stageWrap);
  }

  function settleStage() {
    fitStage();
    requestAnimationFrame(function () {
      fitStage();
      setTimeout(fitStage, 120);
      setTimeout(fitStage, 400);
    });
  }

  /* ------------------------------------------------------------------ *
   * Rendering state
   * ------------------------------------------------------------------ */
  function sectionPosition(index) {
    var section = slides[index].dataset.section;
    var list = sections[section];
    return { section: section, list: list, pos: list.indexOf(index) };
  }

  function renderDots(index) {
    dotsWrap.innerHTML = "";
    slides.forEach(function (slide, slideIndex) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("role", "tab");
      var label = SECTION_LABEL[slide.dataset.section] || "Slide";
      btn.setAttribute("aria-label", label + " — slide " + (slideIndex + 1) + " of " + slides.length);
      btn.setAttribute("aria-selected", slideIndex === index ? "true" : "false");
      btn.setAttribute("aria-current", slideIndex === index ? "true" : "false");
      btn.addEventListener("click", function () {
        goTo(slideIndex, true);
      });
      dotsWrap.appendChild(btn);
    });
  }

  function render(index) {
    var slide = slides[index];
    var info = sectionPosition(index);
    var total = slides.length;

    slides.forEach(function (s, i) {
      s.classList.toggle("is-active", i === index);
      if (i === index) s.removeAttribute("aria-hidden");
      else s.setAttribute("aria-hidden", "true");
    });

    counterNow.textContent = String(index + 1).padStart(2, "0");
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === total - 1;

    tabs.forEach(function (tab) {
      var active = tab.dataset.section === info.section;
      if (active) {
        tab.setAttribute("aria-current", "page");
        if (tab.scrollIntoView) {
          try {
            tab.scrollIntoView({ block: "nearest", inline: "center", behavior: "auto" });
          } catch (e) {
            tab.scrollIntoView(false);
          }
        }
      } else {
        tab.removeAttribute("aria-current");
      }
    });

    railName.textContent = SECTION_LABEL[info.section] || info.section;
    railSub.textContent = info.list.length > 1 ? info.pos + 1 + " / " + info.list.length : "";
    renderDots(index);

    var title = slide.dataset.title;
    if (title) document.title = title;

    if (docEl.classList.contains("is-mobile")) {
      window.scrollTo(0, 0);
    }
  }

  /* ------------------------------------------------------------------ *
   * Navigation
   * ------------------------------------------------------------------ */
  function slideIndexFromHash(hash) {
    var id = (hash || "").replace("#", "");
    if (!id) return 0;
    for (var i = 0; i < slides.length; i++) {
      if (slides[i].id === id) return i;
    }
    if (sections[id]) return sections[id][0];
    return 0;
  }

  function syncHash(index, replace) {
    var id = slides[index].id;
    if (location.hash === "#" + id) return;
    var url = "#" + id;
    try {
      if (replace) history.replaceState(null, "", url);
      else history.pushState(null, "", url);
    } catch (e) {
      location.hash = id;
    }
  }

  function goTo(index, push, direction) {
    if (index < 0 || index >= slides.length) return;
    if (index === current) return;
    if (push !== false) syncHash(index, false);
    if (direction == null) direction = index > current ? "next" : "prev";
    if (current >= 0) deck.setAttribute("data-dir", direction);
    current = index;
    render(index);
    settleStage();
  }

  function step(delta) {
    var target = Math.min(Math.max(current + delta, 0), slides.length - 1);
    goTo(target, true);
  }

  prevBtn.addEventListener("click", function () {
    step(-1);
  });
  nextBtn.addEventListener("click", function () {
    step(1);
  });

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function (event) {
      var section = tab.dataset.section;
      if (!sections[section]) return;
      event.preventDefault();
      goTo(sections[section][0], true);
    });
  });

  window.addEventListener("hashchange", function () {
    var index = slideIndexFromHash(location.hash);
    if (index !== current) goTo(index, false);
  });

  window.addEventListener("keydown", function (event) {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
    var tag = (event.target && event.target.tagName) || "";
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(tag)) return;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
      case "PageDown":
      case " ":
        event.preventDefault();
        step(1);
        break;
      case "ArrowLeft":
      case "ArrowUp":
      case "PageUp":
        event.preventDefault();
        step(-1);
        break;
      case "Home":
        event.preventDefault();
        goTo(0, true);
        break;
      case "End":
        event.preventDefault();
        goTo(slides.length - 1, true);
        break;
      default:
        break;
    }
  });

  /* Touch swipe */
  var touchStart = null;
  stageWrap.addEventListener(
    "touchstart",
    function (event) {
      if (event.touches.length !== 1) return;
      touchStart = { x: event.touches[0].clientX, y: event.touches[0].clientY };
    },
    { passive: true }
  );
  stageWrap.addEventListener(
    "touchend",
    function (event) {
      if (!touchStart) return;
      var touch = event.changedTouches[0];
      var dx = touch.clientX - touchStart.x;
      var dy = touch.clientY - touchStart.y;
      touchStart = null;
      if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
      if (dx < 0) step(1);
      else step(-1);
    },
    { passive: true }
  );

  /* ------------------------------------------------------------------ *
   * Boot
   * ------------------------------------------------------------------ */
  function isMobileViewport() {
    return window.matchMedia("(max-width: 860px)").matches;
  }

  function applyViewportClass() {
    var mobile = isMobileViewport();
    var changed = docEl.classList.contains("is-mobile") !== mobile;
    docEl.classList.toggle("is-mobile", mobile);
    if (changed && !mobile) settleStage();
  }

  applyViewportClass();
  window.addEventListener("resize", applyViewportClass);
  window.addEventListener("resize", function () {
    if (window.ResizeObserver) return;
    onResize();
  });

  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  var startIndex;
  if (isShot) {
    docEl.classList.add("shot");
    startIndex = Math.max(
      0,
      Math.min(slides.length - 1, parseInt(new URLSearchParams(location.search).get("shot"), 10) - 1 || 0)
    );
    current = -1;
    slides[startIndex].classList.add("is-active");
    for (var i = 0; i < slides.length; i++) {
      slides[i].classList.toggle("is-active", i === startIndex);
    }
    void document.body.offsetHeight;
    current = startIndex;
    render(startIndex);
    if (reduceMotion) docEl.classList.add("no-anim");
  } else {
    startIndex = slideIndexFromHash(location.hash);
    if (location.hash) syncHash(startIndex, true);
    goTo(startIndex, false);
  }

  settleStage();
  window.addEventListener("load", settleStage);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(settleStage);

})();
