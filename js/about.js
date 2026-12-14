const teamProfile = document.querySelector(".team-profile");

if (teamProfile) {
  const photoTrack = teamProfile.querySelector(".team-photo-track");
  const detailsTrack = teamProfile.querySelector(".team-details-track");
  const photoSlides = Array.from(
    teamProfile.querySelectorAll(".team-photo")
  );
  const detailsSlides = Array.from(
    teamProfile.querySelectorAll(".team-profile-details")
  );
  const indicators = Array.from(
    teamProfile.querySelectorAll(".team-indicators button")
  );

  if (
    photoTrack &&
    detailsTrack &&
    photoSlides.length > 1 &&
    photoSlides.length === detailsSlides.length &&
    indicators.length === photoSlides.length
  ) {
    let activeIndex = 0;
    let autoplayId;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const showSlide = (index) => {
      activeIndex = (index + photoSlides.length) % photoSlides.length;
      const offset = `translateX(-${activeIndex * 100}%)`;
      photoTrack.style.transform = offset;
      detailsTrack.style.transform = offset;

      [...photoSlides, ...detailsSlides].forEach((slide, slideIndex) => {
        const slideNumber =
          slideIndex < photoSlides.length
            ? slideIndex
            : slideIndex - photoSlides.length;
        const isActive = slideNumber === activeIndex;
        slide.setAttribute("aria-hidden", String(!isActive));
        slide.inert = !isActive;
      });

      indicators.forEach((indicator, indicatorIndex) => {
        const isActive = indicatorIndex === activeIndex;
        indicator.classList.toggle("is-active", isActive);
        indicator.setAttribute("aria-pressed", String(isActive));
      });
    };

    const pauseAutoplay = () => {
      window.clearInterval(autoplayId);
      autoplayId = undefined;
    };

    const startAutoplay = () => {
      pauseAutoplay();

      if (prefersReducedMotion.matches) {
        return;
      }

      autoplayId = window.setInterval(() => {
        showSlide(activeIndex + 1);
      },3500);
    };

    indicators.forEach((indicator, index) => {
      indicator.addEventListener("click", () => {
        showSlide(index);
        startAutoplay();
      });
    });

    window.addEventListener("pagehide", pauseAutoplay, { once: true });

    showSlide(activeIndex);
    startAutoplay();
  }
}

AOS.init({
  delay: 0,
  duration: 1000,
  easing: "ease-in-out",
  mirror: false,
  once: true,
});

const siteHeader = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");

if (siteHeader && menuToggle) {
  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    menuToggle.textContent = "☰";
  };

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    const shouldExpand = !isExpanded;

    menuToggle.setAttribute("aria-expanded", String(shouldExpand));
    menuToggle.setAttribute(
      "aria-label",
      shouldExpand ? "Close navigation menu" : "Open navigation menu"
    );
    menuToggle.textContent = shouldExpand ? "×" : "☰";
  });

  siteHeader
    .querySelectorAll("a, .main-nav button, .nav-actions button")
    .forEach((item) => {
      item.addEventListener("click", closeMenu);
    });

  document.addEventListener("click", (event) => {
    if (
      menuToggle.getAttribute("aria-expanded") === "true" &&
      !siteHeader.contains(event.target)
    ) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      menuToggle.getAttribute("aria-expanded") === "true"
    ) {
      closeMenu();
      menuToggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1023) {
      closeMenu();
    }
  });
}