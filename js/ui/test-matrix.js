import { config, REQUIREMENTS } from "../index.js";
import { runTests, TESTS } from "../../tests/booking.tests.js";
import { escapeHtml, highlight } from "./highlight.js";

function render() {
  config.rd04Enabled = !document.getElementById("break-rd04").checked; // the "break a rule" experiment
  config.sink = () => {};
  const results = runTests();
  config.rd04Enabled = true;

  const failures = results.filter((r) => !r.ok).length;
  document.querySelector("#matrix tbody").innerHTML = results.map((r) =>
    `<tr><td class="mono">${r.req}</td><td>${escapeHtml(REQUIREMENTS[r.req])}</td><td>` +
    (r.ok ? '<span class="status-ok">OK</span>' : `<span class="status-bad">FALHOU</span> ${escapeHtml(r.error)}`) +
    "</td></tr>").join("");

  const untested = Object.keys(REQUIREMENTS).filter((r) => !TESTS[r]);
  document.getElementById("tests-summary").textContent =
    `${results.length - failures} de ${results.length} testes passaram.\nRequisitos ainda sem teste: ${untested.join(", ")}`;
}

export async function initTestMatrix() {
  document.getElementById("tests-run").addEventListener("click", render);
  document.getElementById("break-rd04").addEventListener("change", render);
  render();
  try {
    const text = await (await fetch("tests/booking.tests.js")).text();
    document.getElementById("tests-source").innerHTML = highlight(text.trim());
  } catch {
    document.getElementById("tests-source").textContent = "Abra o projeto por um servidor para ver o código dos testes.";
  }
}
