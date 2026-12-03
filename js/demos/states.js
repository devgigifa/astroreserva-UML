import { log, Period, Booking, BookingType, BusinessRuleError } from "../index.js";
import { baseScenario } from "./fixtures.js";

export function run() {
  const { now, ana, newton, p1, m45, b1 } = baseScenario();
  const attempt = (description, action) => {
    try {
      action();
      log(`  OK        ${description}`);
    } catch (e) {
      if (!(e instanceof BusinessRuleError)) throw e;
      log(`  BLOCKED   ${description} -> ${e.message}`);
    }
  };

  const obs = b1.observation;
  log(`Observation life cycle (current state: ${obs.status})`);
  attempt("start before the period (guard fails)", () => obs.start(now, p1));
  const during = new Date(2026, 10, 14, 21, 30);
  attempt("start during the period", () => obs.start(during, p1));
  log("  state: " + obs.status);
  attempt("start again (forbidden transition)", () => obs.start(during, p1));
  attempt("finish with sky conditions", () => obs.finish("clear sky, good seeing"));
  log(`  state: ${obs.status} | conditions: ${obs.skyConditions}`);
  attempt("cancel a completed observation (forbidden)", () => obs.cancel());

  log("\nBooking life cycle and rule RD04");
  const p2 = new Period(new Date(2026, 10, 15, 21, 0), new Date(2026, 10, 15, 23, 0));
  const b2 = new Booking(ana, newton, p2, m45, BookingType.RESEARCH);
  log("  initial state: " + b2.status);
  b2.confirm();
  log(`  after confirming: ${b2.status} | observation: ${b2.observation.status}`);
  attempt("cancel after the period started (RD04)", () => b2.cancel(new Date(2026, 10, 15, 21, 30)));
  attempt("cancel before the start", () => b2.cancel(now));
  log(`  booking: ${b2.status} | observation: ${b2.observation.status}`);
}
