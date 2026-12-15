const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-links a");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navItems.forEach((item) => {
        item.classList.toggle("active", item.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach((section) => sectionObserver.observe(section));

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".section-card").forEach((section) => {
  section.classList.add("reveal");
  revealObserver.observe(section);
});


// Open destinations from buttons instead of anchors, so the browser does not show URL previews on hover.
document.addEventListener("click", (event) => {
  const control = event.target.closest("[data-open], [data-action]");
  if (!control) return;
  if (control.dataset.open) {
    window.open(control.dataset.open, "_blank", "noopener,noreferrer");
    return;
  }
  if (control.dataset.action === "email") {
    window.location.href = `mailto:${control.dataset.value}`;
  } else if (control.dataset.action === "external") {
    window.open(control.dataset.value, "_blank", "noopener,noreferrer");
  }
});
