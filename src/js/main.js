import "../styles/main.scss";
import flatpickr from "flatpickr";
import "flatpickr/dist/flatpickr.min.css";
import { Russian } from "flatpickr/dist/l10n/ru.js";

import { initBurger } from "./burger";
import { initSearchForm } from "./searchForm";

document.addEventListener("DOMContentLoaded", () => {
  initBurger();
  initSearchForm();

  const dateInput = document.querySelector("[data-date-range]");

  if (dateInput) {
    flatpickr(dateInput, {
      mode: "range", // Режим выбора диапазона дат (от и до)
      locale: { ...Russian, rangeSeparator: " - " }, // Русский язык (названия месяцев и дней недели)
      dateFormat: "d.m.Y", // Формат вывода: 12.12.2026 — 18.12.2026
      minDate: "today", // Запрещаем выбор прошедших дат
      disableMobile: true, // Принудительно используем кастомный дизайн даже на телефонах
    });
  }
});
