import {
  log, Period, Researcher, Visitor, Refractor, BookingType, BookingService, BookingController,
  InMemoryBookingRepository, FakeWeather, SimpleCatalog, EmailNotifier, PushNotifier, NextFreeSlot, formatPeriod,
} from "../index.js";
import { baseScenario } from "./fixtures.js";

export function run({ sequence }) {
  const { ana, newton, p1, m45 } = baseScenario();
  const p2 = new Period(new Date(2026, 10, 15, 21, 0), new Date(2026, 10, 15, 23, 0));
  const refractor = new Refractor("Refractor 90mm", 90);
  const service = new BookingService(new InMemoryBookingRepository(), new FakeWeather(), new SimpleCatalog(),
    [new EmailNotifier(), new PushNotifier()], new NextFreeSlot());
  const controller = new BookingController(service);

  log("Scenario 1: successful booking");
  const res1 = controller.requestBooking(ana, newton, p1, m45);
  log(`  confirmed: ${res1.confirmed} | status: ${res1.booking.status}`);
  const successTrace = [...service.trace];
  service.trace.length = 0;

  log("\nScenario 2: another researcher tries the same slot (RD01)");
  const bruno = new Researcher("Bruno Lima", "bruno@exemplo.org");
  const res2 = controller.requestBooking(bruno, newton, p1, m45);
  log(`  confirmed: ${res2.confirmed} | ${res2.reason}`);
  log("  suggested slots: " + res2.suggestions.map(formatPeriod).join(", "));
  const conflictTrace = [...service.trace];
  service.trace.length = 0;
  log("  Sequence diagram of this scenario (note the alt fragment) below.");

  log("\nScenario 3: a visitor tries to book for research (RD05)");
  const carla = new Visitor("Carla Dias", "carla@exemplo.org");
  const res3 = controller.requestBooking(carla, refractor, p2, m45, BookingType.RESEARCH);
  log(`  confirmed: ${res3.confirmed} | ${res3.reason}`);

  log("\nScenario 4: telescope under maintenance (RD02)");
  refractor.startMaintenance();
  const res4 = controller.requestBooking(ana, refractor, p2, m45);
  log(`  confirmed: ${res4.confirmed} | ${res4.reason}`);
  refractor.finishMaintenance();

  sequence(conflictTrace, "Cenário 2: conflito de horário (fragmento alt)");
  sequence(successTrace, "Cenário 1: reserva confirmada (fragmentos opt e loop)");
}
