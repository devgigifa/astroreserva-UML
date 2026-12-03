import { config } from "../config.js";
import { highlight, escapeHtml } from "./highlight.js";
import { sequenceFigure } from "./sequence-diagram.js";

async function loadSources(paths) {
  return Promise.all(paths.map(async (path) => {
    try {
      const response = await fetch(path);
      if (!response.ok) throw new Error(response.status);
      return { path, text: (await response.text()).trimEnd() };
    } catch {
      return { path, text: null };
    }
  }));
}

function run(el, demos) {
  const output = el.querySelector(".output");
  const figures = el.querySelector(".figs");
  const lines = [];
  figures.innerHTML = "";
  config.sink = (t) => lines.push(String(t));
  const sequence = (trace, caption) => figures.insertAdjacentHTML("beforeend", sequenceFigure(trace, caption));
  try {
    demos[el.dataset.fn]({ sequence });
  } catch (e) {
    lines.push("ERROR: " + e.message);
  }
  output.textContent = lines.join("\n");
}

async function copyText(button, text) {
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = "Copiado";
    setTimeout(() => (button.textContent = "Copiar código"), 1400);
  } catch {
    button.textContent = "Selecione e copie";
  }
}

// Builds every .demo block: shows the source files and wires the Run button.
export async function mountDemos(root, demos) {
  const blocks = [...root.querySelectorAll(".demo[data-fn]")];
  await Promise.all(blocks.map(async (el) => {
    const paths = el.dataset.files.split(" ");
    const sources = await loadSources(paths);
    const files = sources.map((s, i) => {
      const body = s.text === null
        ? "Não foi possível carregar este arquivo. Abra o projeto por um servidor (por exemplo GitHub Pages), e não direto do disco."
        : null;
      const lineCount = s.text ? s.text.split("\n").length : 0;
      return `<details class="source"${i === 0 ? " open" : ""}><summary>${escapeHtml(s.path)} (${lineCount} linhas)</summary>` +
        `<pre>${body ? escapeHtml(body) : highlight(s.text)}</pre></details>`;
    }).join("");
    el.innerHTML =
      `<div class="demo-head"><strong>${escapeHtml(el.dataset.title)}</strong>` +
      '<button class="btn secondary copy" type="button">Copiar código</button>' +
      '<button class="btn run" type="button">Executar</button></div>' +
      files + '<pre class="output"></pre><div class="figs"></div>';
    el.querySelector(".run").addEventListener("click", () => run(el, demos));
    el.querySelector(".copy").addEventListener("click", (ev) => copyText(ev.currentTarget, sources[0].text ?? ""));
    run(el, demos);
  }));
}
