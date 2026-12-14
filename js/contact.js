const siteHeader = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");

if (siteHeader && menuToggle) {
  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    menuToggle.textContent = "☰";
  };

  menuToggle.addEventListener("click", () => {
    const shouldExpand = menuToggle.getAttribute("aria-expanded") !== "true";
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
