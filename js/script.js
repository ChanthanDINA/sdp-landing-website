// =========================
// INIT
// =========================
document.addEventListener("DOMContentLoaded", () => {
  init();
});

function init() {
  navigation();
  scrollEffects();
  modalImages();
  architectureViewer();
  buttons();
  animations();
  darkMode();
  techMarquee();
  hamburgerMenu();
}

// =========================
// NAVIGATION
// =========================
function navigation() {
  const navLinks = document.querySelectorAll(".nav-links a");
  const samePageLinks = document.querySelectorAll("a[href^='#']");
  const sections = document.querySelectorAll("section[id]");

  // Smooth scroll
  samePageLinks.forEach(link => {
    link.addEventListener("click", e => {
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return;

      e.preventDefault();
      scrollToSection(target);
    });
  });

  window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 120 && rect.bottom >= 120) {
        current = section.id;
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");

      if (link.getAttribute("href") === "#" + current) {
        link.classList.add("active");
      }
    });
  });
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
      progressBar.style.width = "100%";
    });

    window.setTimeout(() => {
      progressBar.classList.remove("loading");
      updateProgress();
    }, 700);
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
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll(".about-header, .about-cards-premium, .insight-heading, .outcome-panel, .standards-grid, .lifecycle-figure, .grid, .arch-container, .tech-scroll, .cta, .card").forEach(el => {
    el.classList.add("fade-in");
    observer.observe(el);
  });
}

// =========================
// DARK MODE
// =========================
function darkMode() {
  const toggle = document.getElementById("darkToggle");

  const setToggleIcon = isDark => {
    if (!toggle) return;
    toggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    toggle.innerHTML = isDark
      ? '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v3M12 19v3M4.9 4.9 7 7M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"></path></svg></span>'
      : '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M21 14.7A8.5 8.5 0 0 1 9.3 3a7 7 0 1 0 11.7 11.7Z"></path></svg></span>';
  };

  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
  }
  setToggleIcon(document.body.classList.contains("dark"));

  toggle?.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    setToggleIcon(isDark);
  });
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
