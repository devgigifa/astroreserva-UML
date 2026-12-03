import { log, pad2, formatDateTime } from "../index.js";
import { baseScenario } from "./fixtures.js";

export function run() {
  const { ana, newton, p1, m45, b1 } = baseScenario();
  log(`ana : ${ana.constructor.name}      name = '${ana.name}'`);
  log(`newton : ${newton.constructor.name}    model = '${newton.model}', aperture = ${newton.apertureMm}, status = ${newton.status}`);
  log(`p1 : Period         ${formatDateTime(p1.start)} to ${pad2(p1.end.getHours())}:${pad2(p1.end.getMinutes())}`);
  log(`m45 : CelestialObject  name = '${m45.name}', type = ${m45.type}`);
  log(`b1 : Booking        type = ${b1.type}, status = ${b1.status}`);
  log(`o1 : Observation    status = ${b1.observation.status}  (created by composition)`);
}
