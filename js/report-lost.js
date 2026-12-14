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

const reportDialog = document.querySelector(".lost-report-dialog");
const openReportButtons = document.querySelectorAll(".open-report-modal");
const closeReportButton = document.querySelector(".close-report-modal");
const reportForm = document.querySelector(".lost-report-form");
let lastReportTrigger;

if (reportDialog && openReportButtons.length > 0 && closeReportButton) {
  openReportButtons.forEach((button) => {
    button.addEventListener("click", () => {
      lastReportTrigger = button;
      reportDialog.showModal();
      reportDialog.querySelector("#lost-item-name").focus();
    });
  });

  closeReportButton.addEventListener("click", () => {
    reportDialog.close();
  });

  reportDialog.addEventListener("click", (event) => {
    if (event.target === reportDialog) {
      reportDialog.close();
    }
  });

  reportDialog.addEventListener("close", () => {
    if (lastReportTrigger) {
      lastReportTrigger.focus();
    }
  });

  reportDialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      reportDialog.close();
    }
  });
}

if (reportForm) {
  reportForm.addEventListener("submit", (event) => {
    event.preventDefault();
  });
}
