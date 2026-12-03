import { REQUIREMENTS, USE_CASES } from "../index.js";
import { escapeHtml } from "./highlight.js";

export function renderRequirementsTable() {
  const body = document.querySelector("#requirements-table tbody");
  body.innerHTML = Object.keys(REQUIREMENTS).map((id) => {
    const cases = Object.keys(USE_CASES).filter((u) => USE_CASES[u][2].includes(id));
    return `<tr><td class="mono">${id}</td><td>${escapeHtml(REQUIREMENTS[id])}</td><td class="mono">${cases.join(", ") || "—"}</td></tr>`;
  }).join("");
}
