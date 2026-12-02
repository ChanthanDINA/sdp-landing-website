// =========================
// SDP — homepage enhancements
// =========================
// Loaded at the bottom of <body> on index.html, so the DOM is ready.
//
// Navigation, scrollspy, header shrink, progress bar, image modal, FAQ,
// contact form and back-to-top are handled by inline scripts in index.html
// (they must work even if this file fails). This file only adds:
//   1. scroll-reveal animations
//   2. seamless tech-logo marquee
(function () {
  "use strict";

  var reduceMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  [revealOnScroll, techMarquee].forEach(function (fn) {
    try { fn(); } catch (e) { console.error("[sdp] " + fn.name + ":", e); }
  });

  // =========================
  // SCROLL REVEAL
  // =========================
  // Animation timing lives in CSS (.reveal / .reveal.show, motion tokens).
  function revealOnScroll() {
    if (reduceMotion || !("IntersectionObserver" in window)) return;

    var elements = document.querySelectorAll(
      ".about-header, .image-hover, .insight-heading, .outcome-stat, .standard-card, .card, " +
      ".lifecycle-node, .arch-container, .tech-scroll, .faq-header, .faq-item, .contact-inner, .cta"
    );

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    elements.forEach(function (el) {
      el.classList.add("reveal");
      observer.observe(el);
    });
  }

  // =========================
  // TECH MARQUEE
  // =========================
  // The CSS loop translates -50%, so each track needs its items twice.
  function techMarquee() {
    document.querySelectorAll(".tech-scroll .track-inner").forEach(function (track) {
      if (track.dataset.cloned === "true") return;

      Array.prototype.slice.call(track.children).forEach(function (item) {
        var clone = item.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        clone.querySelectorAll("a, button").forEach(function (el) { el.setAttribute("tabindex", "-1"); });
        if (clone.matches("a, button")) clone.setAttribute("tabindex", "-1");
        track.appendChild(clone);
      });

      track.dataset.cloned = "true";
    });
  }
})();
