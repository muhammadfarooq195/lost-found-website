document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Hamburger Menu Toggle
  const menuToggle = document.querySelector(".nav-toggle, .menu-toggle, .hamburger");
  const mainNav = document.querySelector(".main-nav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      mainNav.classList.toggle("active");
      mainNav.classList.toggle("open");
    });
  }

  // 2. Hero Flickity Slider (2.5s Auto-Scroll + 3rd to 1st Back-Scroll)
  const heroCarouselEl = document.querySelector(".hero-carousel");

  if (heroCarouselEl && typeof Flickity !== "undefined") {
    const flkty = new Flickity(heroCarouselEl, {
      cellAlign: "left",
      contain: true,
      wrapAround: false,
      prevNextButtons: true,
      pageDots: true,
      autoPlay: false,
      draggable: true
    });

    const slideCount = flkty.slides.length;
    let autoScrollTimer = null;

    const startAutoScroll = () => {
      clearInterval(autoScrollTimer);
      autoScrollTimer = setInterval(() => {
        if (flkty.selectedIndex < slideCount - 1) {
          flkty.next();
        } else {
          flkty.select(0);
        }
      }, 2500);
    };

    startAutoScroll();

    flkty.on("select", () => {
      startAutoScroll();
    });
  }
});
