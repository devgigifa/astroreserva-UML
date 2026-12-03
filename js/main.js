import { DEMOS } from "./demos/index.js";
import { mountDemos } from "./ui/code-blocks.js";
import { renderRequirementsTable } from "./ui/requirements-table.js";
import { initLab } from "./ui/lab.js";
import { initTestMatrix } from "./ui/test-matrix.js";

// "Tamanho real" button on every diagram
document.addEventListener("click", (ev) => {
  const button = ev.target.closest?.(".zoom");
  if (!button) return;
  const real = button.closest(".fig").classList.toggle("real");
  button.textContent = real ? "Ajustar à tela" : "Tamanho real";
});

// Light/dark theme toggle
document.getElementById("theme-toggle").addEventListener("click", () => {
  const root = document.documentElement;
  const current = root.dataset.theme;
  const dark = current ? current === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = dark ? "light" : "dark";
});

renderRequirementsTable();
initLab();
initTestMatrix();
mountDemos(document, DEMOS);
