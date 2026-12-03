import {
  Researcher, Reflector, Period, CelestialObject, ObjectType, Booking, BookingType,
} from "../index.js";

// Base scenario reused by several demos (the "snapshot" of the object diagram).
export function baseScenario() {
  const now = new Date(2026, 10, 9, 20, 0);
  const ana = new Researcher("Ana Souza", "ana@exemplo.org");
  const newton = new Reflector("Newton 200mm", 200);
  const p1 = new Period(new Date(2026, 10, 14, 21, 0), new Date(2026, 10, 14, 23, 0));
  const m45 = new CelestialObject("Plêiades (M45)", ObjectType.CLUSTER);
  const b1 = new Booking(ana, newton, p1, m45, BookingType.RESEARCH);
  b1.confirm();
  return { now, ana, newton, p1, m45, b1 };
}
