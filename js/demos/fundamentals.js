import { log, Telescope, Reflector, Refractor, TelescopeStatus } from "../index.js";

export function run() {
  "use strict";
  const newton = new Reflector("Newton 200mm", 200);
  const refractor = new Refractor("Refractor 90mm", 90);

  log("Polymorphism: same method, different result per type");
  for (const t of [newton, refractor]) {
    log(`  ${t.model}: ${t.calculateMaxMagnification()}x (illustrative) | status: ${t.status}`);
  }

  try {
    new Telescope("generic", 100);
  } catch (e) {
    log("Abstraction: Telescope is abstract and cannot be instantiated.");
  }

  try {
    newton.status = TelescopeStatus.INACTIVE;
  } catch (e) {
    log("Encapsulation: the status cannot be changed directly.");
  }

  newton.startMaintenance();
  log("Through the proper method: " + newton.status);
  newton.finishMaintenance();
  log("After finishing: " + newton.status);
}
