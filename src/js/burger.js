export const initBurger = () => {
  const burger = document.querySelector(".header__burger");
  const nav = document.querySelector(".header__nav");
  const navLinks = document.querySelectorAll(".nav__link");

  if (burger && nav) {
    const toggleMenu = (forceState) => {
      const isOpen =
        typeof forceState === "boolean"
          ? forceState
          : !nav.classList.contains("is-open");

      burger.classList.toggle("is-open", isOpen);
      nav.classList.toggle("is-open", isOpen);
      document.body.classList.toggle("disable-scroll", isOpen);
      burger.setAttribute("aria-expanded", String(isOpen));
      burger.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    };

    burger.addEventListener("click", () => toggleMenu());

    navLinks.forEach((link) => {
      link.addEventListener("click", () => toggleMenu(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        toggleMenu(false);
      }
    });
  }
};
