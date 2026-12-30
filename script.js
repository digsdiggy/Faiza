const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const navGroups = document.querySelectorAll(".nav-group");

// Open and close the mobile navigation
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("active");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );

  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Dropdown controls
navGroups.forEach(group => {
  const button = group.querySelector(".nav-button");

  button.addEventListener("click", event => {
    event.stopPropagation();

    const wasOpen = group.classList.contains("open");

    navGroups.forEach(item => {
      item.classList.remove("open");
      item.querySelector(".nav-button").setAttribute("aria-expanded", "false");
    });

    if (!wasOpen) {
      group.classList.add("open");
      button.setAttribute("aria-expanded", "true");
    }
  });
});

// Close dropdowns when clicking elsewhere
document.addEventListener("click", event => {
  if (!event.target.closest(".nav-group")) {
    navGroups.forEach(group => {
      group.classList.remove("open");
      group.querySelector(".nav-button").setAttribute("aria-expanded", "false");
    });
  }
});

// Close mobile menu after selecting a destination
mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    menuToggle.textContent = "☰";

    navGroups.forEach(group => group.classList.remove("open"));
  });
});

// Close menus using Escape
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    mainNav.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";

    navGroups.forEach(group => {
      group.classList.remove("open");
      group.querySelector(".nav-button").setAttribute("aria-expanded", "false");
    });
  }
});
