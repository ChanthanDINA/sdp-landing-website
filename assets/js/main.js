// =========================
// INIT
// =========================
// Script is at the bottom of <body> so DOM is already ready — call init directly.
init();

function init() {
  [
    navigation,
    scrollEffects,
    modalImages,
    architectureViewer,
    buttons,
    animations,
    darkMode,
    techMarquee,
    cookieConsent
  ].forEach(fn => {
    try { fn(); } catch (e) { console.error("[init] " + fn.name + ":", e); }
  });
}

// =========================
// NAVIGATION
// =========================
function navigation() {
  const navLinks = document.querySelectorAll(".nav-links a");
  const samePageLinks = document.querySelectorAll("a[href^='#']");
  const sections = document.querySelectorAll("section[id]");

  // Smooth scroll + immediately mark clicked link as active
  samePageLinks.forEach(link => {
    link.addEventListener("click", e => {
      const href = link.getAttribute("href");
      const target = href && href !== "#" ? document.querySelector(href) : null;
      if (!target) return;

      e.preventDefault();
      navLinks.forEach(l => l.classList.toggle("active", l.getAttribute("href") === href));
      scrollToSection(target);
    });
  });

  // Scrollspy: only update when a section is actually in view (prevents flickering mid-scroll)
  const updateActiveLink = () => {
    let current = "";
    sections.forEach(section => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 130 && rect.bottom >= 130) {
        current = section.id;
      }
    });
    if (current) {
      navLinks.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + current);
      });
    }
  };

  updateActiveLink();
  window.addEventListener("scroll", updateActiveLink);
}

function getStickyHeaderOffset(targetTop) {
  const header = document.querySelector(".header");
  if (!header) return 78;

  const willBeScrolled = targetTop > 50;
  const finalHeaderHeight = willBeScrolled ? 60 : header.offsetHeight;
  return finalHeaderHeight + 18;
}

function scrollToSection(target) {
  const absoluteTop = target.getBoundingClientRect().top + window.scrollY;
  const top = Math.max(absoluteTop - getStickyHeaderOffset(absoluteTop), 0);

  window.scrollTo({ top, behavior: "smooth" });
}

// =========================
// SCROLL EFFECTS
// =========================
function scrollEffects() {
  const progressBar = document.getElementById("progressBar");
  const toTopBtn = document.getElementById("toTopBtn");
  const header = document.querySelector(".header");

  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    // Progress bar
    if (progressBar) {
      const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = percent + "%";
    }
  };

  const animateReloadProgress = () => {
    if (!progressBar) return;

    progressBar.classList.add("loading");
    progressBar.style.width = "0%";

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        progressBar.style.width = "100%";
      });
    });

    window.setTimeout(() => {
      progressBar.classList.remove("loading");
      updateProgress();
    }, 800);
  };

  animateReloadProgress();

  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;

    updateProgress();

    // To-top button
    if (toTopBtn) {
      toTopBtn.classList.toggle("show", scrollTop > 320);
    }

    // Navbar shrink
    if (header) {
      header.classList.toggle("scrolled", scrollTop > 50);
    }
  });

  // Click to top
  if (toTopBtn) {
    toTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

// =========================
// IMAGE MODAL (ABOUT)
// =========================
function modalImages() {
  const modal = document.getElementById("imageModal");
  const modalImg = document.getElementById("modalImg");
  const closeBtn = document.querySelector(".close-modal");

  if (!modal || !modalImg) return;

  document.querySelectorAll(".image-hover img").forEach(img => {
    img.addEventListener("click", () => {
      modal.style.display = "flex";
      modalImg.src = img.src;
    });
  });

  closeBtn?.addEventListener("click", () => {
    modal.style.display = "none";
  });

  modal.addEventListener("click", e => {
    if (e.target === modal) modal.style.display = "none";
  });
}

// =========================
// ARCHITECTURE VIEWER
// =========================
function architectureViewer() {
  const archImg = document.getElementById("archImage");
  const modal = document.getElementById("archModal");
  const zoomImg = document.getElementById("archZoomImg");
  const closeBtn = document.querySelector(".arch-close");

  if (!archImg || !modal || !zoomImg) return;

  let scale = 1;

  archImg.addEventListener("click", () => {
    modal.style.display = "flex";
    zoomImg.src = archImg.src;
  });

  closeBtn?.addEventListener("click", () => {
    modal.style.display = "none";
    scale = 1;
    zoomImg.style.transform = "scale(1)";
  });

  modal.addEventListener("click", e => {
    if (e.target === modal) modal.style.display = "none";
  });

  // Zoom
  zoomImg.addEventListener("wheel", e => {
    e.preventDefault();
    scale += e.deltaY < 0 ? 0.1 : -0.1;
    scale = Math.min(Math.max(1, scale), 3);
    zoomImg.style.transform = `scale(${scale})`;
  });
}

// =========================
// BUTTONS
// =========================
function buttons() {
  const btnConsult = document.getElementById("btnConsult");
  const btnSolution = document.getElementById("btnSolution");

  btnConsult?.addEventListener("click", e => {
    e.preventDefault();
    const contact = document.getElementById("contact");
    if (contact) scrollToSection(contact);
  });

  btnSolution?.addEventListener("click", e => {
    e.preventDefault();
    const services = document.getElementById("services");
    if (services) scrollToSection(services);
  });
}

// =========================
// ANIMATIONS
// =========================
function animations() {
  const elements = document.querySelectorAll(
    ".about-header, .image-hover, .insight-heading, .outcome-stat, .standard-card, .card, .lifecycle-node, .arch-container, .tech-scroll, .faq-header, .faq-item, .contact-inner, .cta"
  );

  if (!("IntersectionObserver" in window)) {
    elements.forEach(el => el.classList.add("show"));
    return;
  }

  elements.forEach(el => el.classList.add("reveal"));

  requestAnimationFrame(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    elements.forEach(el => observer.observe(el));
  });
}

// =========================
// DARK MODE
// =========================
function darkMode() {
  // Click is handled by inline onclick on the button.
  // This just restores saved theme on page load.
  try {
    if (localStorage.getItem("theme") === "dark") {
      document.body.classList.add("dark");
    }
  } catch (_) {}
}

// =========================
// TECH MARQUEE
// =========================
function techMarquee() {
  document.querySelectorAll(".tech-scroll .track-inner").forEach(track => {
    if (track.dataset.cloned === "true") return;

    const items = [...track.children];

    items.forEach(item => {
      const clone = item.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      clone.setAttribute("tabindex", "-1");
      track.appendChild(clone);
    });

    track.dataset.cloned = "true";
  });
}

// =========================
// CONTACT FORM — STORAGE & TOAST
// =========================
function contactFormCSV() {
  const form = document.getElementById("consultationForm");
  if (!form) return;

  // ── validation ───────────────────────────────────
  function getField(name) { return form.querySelector(`[name="${name}"]`); }

  function setError(field, msg) {
    field.classList.toggle("invalid", !!msg);
    const el = field.parentElement.querySelector(".field-error");
    if (el) el.textContent = msg;
  }

  function validate() {
    let ok = true;
    const name    = getField("name");
    const email   = getField("email");
    const message = getField("message");

    if (!name.value.trim())
      { setError(name, "Full name is required."); ok = false; }
    else setError(name, "");

    if (!email.value.trim())
      { setError(email, "Email is required."); ok = false; }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()))
      { setError(email, "Enter a valid email address."); ok = false; }
    else setError(email, "");

    if (!message.value.trim())
      { setError(message, "Please describe your challenge."); ok = false; }
    else setError(message, "");

    return ok;
  }

  form.querySelectorAll("input, textarea").forEach(el => {
    el.addEventListener("input", () => setError(el, ""));
  });

  // ── toast notification ────────────────────────────
  let toastTimer = null;

  function showToast(text, type, sub) {
    document.getElementById("formToast")?.remove();
    clearTimeout(toastTimer);

    const isSuccess = type !== "error";
    const toast = document.createElement("div");
    toast.id = "formToast";
    toast.className = "form-toast";
    toast.setAttribute("role", "alert");
    toast.setAttribute("aria-live", "polite");
    toast.innerHTML = `
      <div class="form-toast-icon${isSuccess ? "" : " form-toast-icon--error"}" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          ${isSuccess
            ? ‘<circle cx="12" cy="12" r="10"/><polyline points="9 12 11 14 15 10"/>’
            : ‘<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>’}
        </svg>
      </div>
      <div class="form-toast-body">
        <strong>${text}</strong>
        ${sub ? `<span>${sub}</span>` : ""}
      </div>
      <button class="form-toast-close" aria-label="Close notification" type="button">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
      <div class="form-toast-bar"></div>
    `;

    document.body.appendChild(toast);
    requestAnimationFrame(() => requestAnimationFrame(() => toast.classList.add("show")));

    toast.querySelector(".form-toast-close").addEventListener("click", () => dismiss(toast));
    toastTimer = setTimeout(() => dismiss(toast), 5000);
  }

  function dismiss(toast) {
    toast.classList.remove("show");
    toast.classList.add("hide");
    clearTimeout(toastTimer);
    toastTimer = null;
    setTimeout(() => toast?.remove(), 380);
  }

  // ── submit ───────────────────────────────────────
  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (!validate()) return;

    const btn = document.getElementById("btnSubmitForm");
    btn.classList.add("loading");

    const entry = {
      timestamp: new Date().toISOString(),
      name:      getField("name").value.trim(),
      email:     getField("email").value.trim(),
      company:   getField("company").value.trim(),
      service:   getField("service").value,
      message:   getField("message").value.trim()
    };

    // POST to local server → saves to data/submissions.csv
    try {
      await fetch("/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entry)
      });
    } catch (_) {
      // Server not running — fall through to Netlify Forms below
    }

    // Also submit to Netlify Forms (works on Netlify deployment)
    try {
      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString()
      });
    } catch (_) { /* silent */ }

    btn.classList.remove("loading");
    form.reset();

    showToast(
      "Message sent!",
      "success",
      "We’ll be in touch within one business day."
    );
  });
}

// =========================
// FAQ ACCORDION
// =========================
function faqAccordion() {
  document.querySelectorAll(".faq-question").forEach(btn => {
    btn.addEventListener("click", () => {
      const answer = btn.nextElementSibling;
      const isOpen = btn.getAttribute("aria-expanded") === "true";

      // Close all others
      document.querySelectorAll(".faq-question").forEach(other => {
        if (other !== btn) {
          other.setAttribute("aria-expanded", "false");
          other.nextElementSibling.classList.remove("open");
        }
      });

      btn.setAttribute("aria-expanded", String(!isOpen));
      answer.classList.toggle("open", !isOpen);
    });
  });
}

// =========================
// COOKIE CONSENT
// =========================
function cookieConsent() {
  const banner = document.getElementById("cookieBanner");
  if (!banner) return;

  let answered = false;
  try { answered = !!localStorage.getItem("cookieConsent"); } catch (_) {}

  if (!answered) {
    setTimeout(() => { banner.removeAttribute("hidden"); }, 1200);
  }

  function dismiss(choice) {
    try { localStorage.setItem("cookieConsent", choice); } catch (_) {}
    banner.classList.add("hiding");
    setTimeout(() => {
      banner.setAttribute("hidden", "");
      banner.classList.remove("hiding");
    }, 400);
  }

  document.getElementById("cookieAccept")?.addEventListener("click", () => dismiss("accepted"));
  document.getElementById("cookieDecline")?.addEventListener("click", () => dismiss("declined"));
}

// =========================
// HAMBURGER MENU
// =========================
function hamburgerMenu() {
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");

  const overlay = document.createElement("div");
  overlay.id = "navOverlay";
  document.body.appendChild(overlay);

  function openMenu() {
    hamburger.classList.add("active");
    navLinks.classList.add("active");
    overlay.classList.add("active");
    document.body.classList.add("nav-open");
    hamburger.setAttribute("aria-expanded", "true");
  }

  function closeMenu() {
    hamburger.classList.remove("active");
    navLinks.classList.remove("active");
    overlay.classList.remove("active");
    document.body.classList.remove("nav-open");
    hamburger.setAttribute("aria-expanded", "false");
  }

  hamburger?.addEventListener("click", () => {
    hamburger.classList.contains("active") ? closeMenu() : openMenu();
  });

  document.getElementById("navClose")?.addEventListener("click", closeMenu);
  overlay.addEventListener("click", closeMenu);

  // Close menu on any nav link click (let the href navigate normally)
  navLinks?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });
}
