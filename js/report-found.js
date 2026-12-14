document.addEventListener("DOMContentLoaded", () => {
  // =========================================
  // 1. MOBILE NAVBAR MENU TOGGLE
  // =========================================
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

  // =========================================
  // 2. REPORT FOUND MODAL DIALOG
  // =========================================
  const foundDialog = document.querySelector(".found-report-dialog");
 const openFoundButtons = document.querySelectorAll(".open-found-modal");

  const closeFoundButton = document.querySelector(".close-found-modal");
  const foundForm = document.querySelector(".found-report-form");
  let lastFoundTrigger;

  if (foundDialog && openFoundButtons.length > 0 && closeFoundButton) {
    openFoundButtons.forEach((button) => {
      button.addEventListener("click", () => {
        lastFoundTrigger = button;
        foundDialog.showModal();
        const firstInput = foundDialog.querySelector("#found-item-name");
        if (firstInput) {
          firstInput.focus();
        }
      });
    });

    closeFoundButton.addEventListener("click", () => {
      foundDialog.close();
    });

    foundDialog.addEventListener("click", (event) => {
      if (event.target === foundDialog) {
        foundDialog.close();
      }
    });

    foundDialog.addEventListener("close", () => {
      if (lastFoundTrigger) {
        lastFoundTrigger.focus();
      }
    });

    foundDialog.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        foundDialog.close();
      }
    });
  }

  if (foundForm) {
    foundForm.addEventListener("submit", (event) => {
      event.preventDefault();
    });
  }
});
