import { log, REQUIREMENTS, USE_CASES } from "../index.js";

export function run() {
  log("Coverage of functional requirements by use cases:");
  for (const fr of Object.keys(REQUIREMENTS).filter((r) => r.startsWith("RF"))) {
    const cases = Object.entries(USE_CASES)
      .filter(([, [, , reqs]]) => reqs.includes(fr))
      .map(([id]) => id);
    log(`  ${fr}: ${cases.length ? cases.join(", ") : "NO USE CASE!"}`);
  }
}
