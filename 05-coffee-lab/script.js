const brewRoot = document.documentElement;
const brewToggle = document.querySelector("[data-theme-toggle]");
const savedBrewTheme = localStorage.getItem("theme");

const updateBrewLabel = () => {
  if (!brewToggle) {
    return;
  }
  const isDark = brewRoot.dataset.theme === "dark";
  brewToggle.textContent = isDark ? "Roast day" : "Roast night";
};

const applyBrewTheme = (nextTheme) => {
  brewRoot.dataset.theme = nextTheme;
  localStorage.setItem("theme", nextTheme);
  updateBrewLabel();
};

if (savedBrewTheme) {
  brewRoot.dataset.theme = savedBrewTheme;
}

updateBrewLabel();

if (brewToggle) {
  brewToggle.addEventListener("click", () => {
    const nextTheme = brewRoot.dataset.theme === "dark" ? "light" : "dark";
    applyBrewTheme(nextTheme);
  });
}

const navToggle = document.querySelector(".menu-toggle");
const navPanel = document.querySelector(".site-nav");
const roastButtons = document.querySelectorAll(".roast-btn");

if (navToggle && navPanel) {
  navToggle.addEventListener("click", () => {
    const isOpen = navPanel.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

roastButtons.forEach((button) => {
  button.addEventListener("click", () => {
    roastButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
  });
});

const faqToggles = document.querySelectorAll(".faq-toggle");
faqToggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const panel = toggle.nextElementSibling;
    const isExpanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isExpanded));
    if (panel) {
      panel.hidden = isExpanded;
    }
  });
});
