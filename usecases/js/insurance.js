document.addEventListener("DOMContentLoaded", () => {
  initHeader();
  initNavigation();
  initSubmenuToggle();
  initProgressBar();
  initDarkMode();
  initTechMarquee();
  initCapabilitiesCarousel();
  initImageModal();
  initRevealAnimations();
  initToTopButton();
});

function initHeader() {
  const header = document.querySelector(".page-header");
  if (!header) return;

  const updateHeader = () => {
    header.classList.toggle("scrolled", window.scrollY > 40);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader);
}

function initNavigation() {
  const links = document.querySelectorAll(".nav-links a[href^='#']");
  const samePageLinks = document.querySelectorAll("a[href^='#']");
  const sections = [...links]
    .map(link => {
      const href = link.getAttribute("href");
      if (!href || href === "#") return null;
      return document.querySelector(href);
    })
    .filter(Boolean);

  samePageLinks.forEach(link => {
    link.addEventListener("click", event => {
      const href = link.getAttribute("href");
      const target = href && href !== "#" ? document.querySelector(href) : null;
      if (!target) return;

      event.preventDefault();
      scrollToSection(target);
    });
  });

  if (!sections.length) return;

  const updateActiveLink = () => {
    let currentId = "";

    sections.forEach(section => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 130 && rect.bottom >= 130) {
        currentId = section.id;
      }
    });

    links.forEach(link => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  };

  updateActiveLink();
  window.addEventListener("scroll", updateActiveLink);
}

function initSubmenuToggle() {
  const submenuItems = document.querySelectorAll(".nav-item.has-submenu");
  
  submenuItems.forEach(item => {
    const parentLink = item.querySelector(".nav-parent");
    if (!parentLink) return;
    
    parentLink.addEventListener("click", (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        item.classList.toggle("active");
      }
    });
  });
}

function getStickyHeaderOffset(targetTop) {
  const header = document.querySelector(".page-header");
  if (!header) return 82;

  const willBeScrolled = targetTop > 40;
  const finalHeaderHeight = willBeScrolled ? 64 : header.offsetHeight;
  return finalHeaderHeight + 18;
}

function scrollToSection(target) {
  const absoluteTop = target.getBoundingClientRect().top + window.scrollY;
  const top = Math.max(absoluteTop - getStickyHeaderOffset(absoluteTop), 0);

  window.scrollTo({ top, behavior: "smooth" });
}

function initProgressBar() {
  const progressBar = document.getElementById("progressBar");
  if (!progressBar) return;

  const updateProgress = () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    progressBar.style.width = `${percent}%`;
  };

  progressBar.classList.add("loading");
  progressBar.style.width = "0%";

  requestAnimationFrame(() => {
    progressBar.style.width = "100%";
  });

  window.setTimeout(() => {
    progressBar.classList.remove("loading");
    updateProgress();
  }, 700);

  window.addEventListener("scroll", updateProgress);
  window.addEventListener("resize", updateProgress);
}

function initDarkMode() {
  const toggle = document.getElementById("darkToggle");

  const setToggleIcon = isDark => {
    if (!toggle) return;

    toggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    toggle.innerHTML = isDark
      ? '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v3M12 19v3M4.9 4.9 7 7M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"></path></svg></span>'
      : '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M21 14.7A8.5 8.5 0 0 1 9.3 3a7 7 0 1 0 11.7 11.7Z"></path></svg></span>';
  };

  // Sync body class with the html class applied by the early inline script
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.documentElement.classList.add("dark");
    document.body.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
    document.body.classList.remove("dark");
  }

  setToggleIcon(document.body.classList.contains("dark"));

  toggle?.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    document.documentElement.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    setToggleIcon(isDark);
  });
}

function initTechMarquee() {}

function initImageModal() {
  const modal = document.getElementById("imageModal");
  const modalImg = document.getElementById("modalImg");
  const closeBtn = document.querySelector(".close");

  if (!modal || !modalImg) return;

  const closeModal = () => {
    modal.classList.remove("open");
    modalImg.removeAttribute("src");
    modalImg.alt = "";
  };

  document.querySelectorAll(".zoom-btn").forEach(button => {
    button.addEventListener("click", () => {
      const image = button.parentElement?.querySelector("img");
      if (!image) return;

      modalImg.src = image.src;
      modalImg.alt = image.alt;
      modal.classList.add("open");
    });
  });

  closeBtn?.addEventListener("click", closeModal);

  modal.addEventListener("click", event => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });
}

function initCapabilitiesCarousel() {
  const carousel = document.querySelector(".capabilities-carousel");
  if (!carousel) return;

  const track = carousel.querySelector(".carousel-track");
  const slides = [...carousel.querySelectorAll(".carousel-slide")];
  const dots = [...carousel.querySelectorAll(".carousel-dots button")];

  if (!track || !slides.length) return;

  let activeIndex = 0;

  const setSlide = index => {
    activeIndex = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${activeIndex * 100}%)`;

    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle("is-active", slideIndex === activeIndex);
      slide.setAttribute("aria-hidden", slideIndex === activeIndex ? "false" : "true");
    });

    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle("is-active", dotIndex === activeIndex);
    });
  };

  carousel.addEventListener("click", event => {
    if (!(event.target instanceof Element)) return;

    const control = event.target.closest(".carousel-control");
    const dot = event.target.closest(".carousel-dots button");

    if (control && control.classList.contains("prev")) {
      event.preventDefault();
      setSlide(activeIndex - 1);
      return;
    }

    if (control && control.classList.contains("next")) {
      event.preventDefault();
      setSlide(activeIndex + 1);
      return;
    }

    if (dot) {
      event.preventDefault();
      const dotIndex = dots.indexOf(dot);
      if (dotIndex >= 0) {
        setSlide(dotIndex);
      }
    }
  });

  carousel.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") {
      setSlide(activeIndex - 1);
    }

    if (event.key === "ArrowRight") {
      setSlide(activeIndex + 1);
    }
  });

  setSlide(0);
}

function initRevealAnimations() {
  const elements = document.querySelectorAll(".section-heading, .split-layout, .signal-card, .decision-step, .stakeholder-panel, .stakeholder-card, .impact-card, .capabilities-carousel, .architecture-card, .step, .card, .tech-scroll, .cta");

  if (!("IntersectionObserver" in window)) {
    elements.forEach(element => element.classList.add("show"));
    return;
  }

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

  elements.forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
  });
}

function initToTopButton() {
  let toTopBtn = document.getElementById("toTopBtn");

  if (!toTopBtn) {
    toTopBtn = document.createElement("button");
    toTopBtn.id = "toTopBtn";
    toTopBtn.type = "button";
    toTopBtn.title = "Go to top";
    toTopBtn.setAttribute("aria-label", "Go to top");
    toTopBtn.innerHTML = "&uarr;";
    document.body.appendChild(toTopBtn);
  }

  const updateButton = () => {
    toTopBtn.classList.toggle("show", window.scrollY > 320);
  };

  updateButton();
  window.addEventListener("scroll", updateButton);

  toTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
