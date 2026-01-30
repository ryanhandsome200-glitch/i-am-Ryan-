// Smooth scroll & active nav state
const navLinks = document.querySelectorAll(".nav-links a[href^='#']");
const sections = Array.from(navLinks)
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    const targetId = link.getAttribute("href");
    const targetEl = document.querySelector(targetId);
    if (!targetEl) return;

    e.preventDefault();
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const top = targetEl.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({
      top,
      behavior: prefersReduced ? "auto" : "smooth",
    });

    // Close mobile nav after selection
    const navList = document.querySelector(".nav-links");
    const toggle = document.querySelector(".nav-toggle");
    if (navList?.classList.contains("is-open")) {
      navList.classList.remove("is-open");
      toggle?.classList.remove("is-open");
    }
  });
});

// IntersectionObserver for section reveal & active nav
const observerOptions = {
  threshold: 0.18,
  rootMargin: "0px 0px -20% 0px",
};

const revealEls = document.querySelectorAll(".reveal-up");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealEls.forEach((el) => revealObserver.observe(el));

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const idx = sections.indexOf(entry.target);
      if (idx === -1) return;
      const link = navLinks[idx];
      if (!link) return;

      if (entry.isIntersecting) {
        navLinks.forEach((l) => l.classList.remove("active"));
        link.classList.add("active");
      }
    });
  }, observerOptions);

  sections.forEach((section) => sectionObserver.observe(section));
} else {
  // Fallback: show all reveal elements
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

// Mobile nav toggle
const navToggle = document.querySelector(".nav-toggle");
const navList = document.querySelector(".nav-links");

if (navToggle && navList) {
  navToggle.addEventListener("click", () => {
    navToggle.classList.toggle("is-open");
    navList.classList.toggle("is-open");
  });
}

// Hero parallax effect
const heroOrbit = document.querySelector(".hero-orbit");

if (heroOrbit) {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  const handleMove = (event) => {
    if (prefersReduced.matches) return;
    const rect = heroOrbit.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    const maxTilt = 6;
    const rotateX = y * -maxTilt;
    const rotateY = x * maxTilt;

    heroOrbit.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0)`;
  };

  const resetTilt = () => {
    heroOrbit.style.transform = "rotateX(0deg) rotateY(0deg) translateZ(0)";
  };

  heroOrbit.addEventListener("pointermove", handleMove);
  heroOrbit.addEventListener("pointerleave", resetTilt);
}

// Dynamic year in footer
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear().toString();
}

// Project image lightbox
const lightbox = document.getElementById("project-lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCaption = document.getElementById("lightbox-caption");

function openLightbox(src, title) {
  if (!lightbox || !lightboxImage || !lightboxCaption) return;
  lightboxImage.src = src;
  lightboxImage.alt = title || "";
  lightboxCaption.textContent = title || "";
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  if (!lightbox || !lightboxImage) return;
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
}

if (lightbox) {
  lightbox.addEventListener("click", (event) => {
    const target = event.target;
    if (
      target instanceof HTMLElement &&
      (target.dataset.lightboxClose !== undefined || target === lightbox)
    ) {
      closeLightbox();
    }
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox.classList.contains("is-open")) {
      closeLightbox();
    }
  });
}

document.querySelectorAll(".project-image-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const button = trigger;
    const article = button.closest("article.project-card");
    if (!article) return;

    const imgSrc =
      button.dataset.projectImage ||
      article.getAttribute("data-project-image") ||
      article.querySelector("img")?.getAttribute("src");
    const title =
      button.dataset.projectTitle ||
      article.getAttribute("data-project-title") ||
      article.querySelector("h3")?.textContent;

    if (!imgSrc) return;
    openLightbox(imgSrc, title || "");
  });
});

// About stats counter
const statEls = document.querySelectorAll(".about-stat-number[data-count-target]");
if (statEls.length && "IntersectionObserver" in window) {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  const runCount = (el) => {
    const target = Number(el.dataset.countTarget || "0");
    const suffix = el.dataset.countSuffix || "";
    const duration = prefersReduced.matches ? 0 : 1500;
    const start = performance.now();
    const startVal = 0;

    if (!duration || duration <= 0) {
      el.textContent = `${target.toString().padStart(2, "0")}${suffix}`;
      return;
    }

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const value = Math.floor(startVal + (target - startVal) * progress);
      const formatted = value.toString().padStart(2, "0");
      el.textContent = `${formatted}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  };

  const statObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        runCount(el);
        statObserver.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );

  statEls.forEach((el) => statObserver.observe(el));
}

// Contact form -> email handler
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = contactForm.querySelector("#name")?.value.trim() || "";
    const email = contactForm.querySelector("#email")?.value.trim() || "";
    const projectType =
      contactForm.querySelector("#projectType")?.value || "Not specified";
    const message = contactForm.querySelector("#message")?.value.trim() || "";

    const to = "skater.ryan11@gmai.com";
    const subject = encodeURIComponent(
      `New project inquiry from ${name || "website visitor"}`
    );

    const bodyLines = [
      `Name: ${name || "N/A"}`,
      `Email: ${email || "N/A"}`,
      `Project type: ${projectType}`,
      "",
      "Message:",
      message || "(no message provided)",
    ];

    const body = encodeURIComponent(bodyLines.join("\n"));

    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  });
}
