// Navigation menu and photo timeline controls.
document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      nav.classList.toggle("is-open", !isOpen);
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuButton.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
      });
    });
  }

  const timeline = document.querySelector(".timeline-window");
  if (timeline) {
    // A tap toggles pause/resume on touchscreens. Hover and keyboard focus
    // continue to pause automatically through CSS.
    timeline.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "touch") {
        timeline.classList.toggle("is-paused");
      }
    });
  }
});
