export const initSearchForm = () => {
  const selects = document.querySelectorAll("[data-select]");

  const closeAllSelects = (exceptSelect = null) => {
    selects.forEach((select) => {
      if (select !== exceptSelect) {
        select.classList.remove("is-open");
        const trigger = select.querySelector("[data-select-trigger]");
        if (trigger) trigger.setAttribute("aria-expanded", "false");
      }
    });
  };

  selects.forEach((select) => {
    const trigger = select.querySelector("[data-select-trigger]");
    const valueDisplay = select.querySelector("[data-select-value]");
    const hiddenInput = select.querySelector("[data-select-input]");
    const options = select.querySelectorAll(".custom-select__option");

    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = select.classList.contains("is-open");
      closeAllSelects(select);

      select.classList.toggle("is-open", !isOpen);
      trigger.setAttribute("aria-expanded", String(!isOpen));
    });

    options.forEach((option) => {
      option.addEventListener("click", () => {
        options.forEach((opt) => opt.classList.remove("is-selected"));
        option.classList.add("is-selected");

        valueDisplay.textContent = option.textContent.trim();
        hiddenInput.value = option.dataset.value || "";

        closeAllSelects();
      });
    });
  });

  document.addEventListener("click", () => closeAllSelects());

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllSelects();
  });
};
