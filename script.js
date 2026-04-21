const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelectorAll(".site-nav a");
const root = document.documentElement;

const updateHeaderOffset = () => {
  if (!header) {
    return;
  }

  const offset = header.offsetHeight + 26;
  root.style.setProperty("--header-offset", `${offset}px`);
};

updateHeaderOffset();
window.addEventListener("resize", updateHeaderOffset);

if (navToggle && header) {
  navToggle.addEventListener("click", () => {
    const isOpen = header.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");
    const target = href ? document.querySelector(href) : null;

    if (target) {
      event.preventDefault();
      updateHeaderOffset();

      const offset = header ? header.offsetHeight + 24 : 120;
      const targetTop = window.scrollY + target.getBoundingClientRect().top - offset;

      window.scrollTo({
        top: Math.max(targetTop, 0),
        behavior: "smooth",
      });
    }

    if (header?.classList.contains("is-open")) {
      header.classList.remove("is-open");
      navToggle?.setAttribute("aria-expanded", "false");
    }
  });
});

const accordion = document.querySelector("[data-accordion]");
const accordionItems = accordion?.querySelectorAll("details");
const programAccordion = document.querySelector("[data-program-accordion]");
const programItems = programAccordion?.querySelectorAll("details");

accordionItems?.forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) {
      return;
    }

    accordionItems.forEach((other) => {
      if (other !== item) {
        other.open = false;
      }
    });
  });
});

programItems?.forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) {
      return;
    }

    programItems.forEach((other) => {
      if (other !== item) {
        other.open = false;
      }
    });
  });
});

const interactiveCards = document.querySelectorAll(
  ".feature-card, .program-card, .venue-main-card, .contacts-section, .final-cta-section"
);

interactiveCards.forEach((card) => {
  const defaultBackgroundImage = getComputedStyle(card).backgroundImage;

  card.addEventListener("pointermove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    card.style.backgroundImage = `radial-gradient(circle at ${x}% ${y}%, rgba(255, 142, 142, 0.10), transparent 22%), ${defaultBackgroundImage}`;
  });

  card.addEventListener("pointerleave", () => {
    card.style.backgroundImage = defaultBackgroundImage;
  });
});
