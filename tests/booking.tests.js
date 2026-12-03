import {
  config, Booking, BookingService, InMemoryBookingRepository, FakeWeather, CatalogFacade, EmailNotifier,
  NextFreeSlot, Reflector, Researcher, Visitor, CelestialObject, ObjectType, BookingType, ObservationStatus,
  Period, BusinessRuleError, addHours,
} from "../js/index.js";

class AssertionError extends Error {}
const assert = (condition, message = "assertion failed") => {
  if (!condition) throw new AssertionError(message);
};

function newService(weather = new FakeWeather()) {
  return new BookingService(new InMemoryBookingRepository(), weather, new CatalogFacade(),
    [new EmailNotifier(false)], new NextFreeSlot());
}

function scenario() {
  return {
    s: newService(),
    t: new Reflector("T1", 150),
    a: new Researcher("A", "a@x"),
    b: new Researcher("B", "b@x"),
    target: new CelestialObject("Saturno", ObjectType.PLANET),
  };
}

const night = () => new Period(new Date(2026, 10, 20, 21, 0), new Date(2026, 10, 20, 23, 0));

// One test per requirement. The keys are the requirement ids of the traceability matrix.
export const TESTS = {
  RF03() { // a booking is confirmed and creates its observation
    const { s, t, a, target } = scenario();
    const r = s.book(a, t, night(), target, BookingType.RESEARCH);
    assert(r.confirmed);
    assert(r.booking.observation.status === ObservationStatus.SCHEDULED);
  },
  RF05() { // a weather alert does not block the booking
    const { t, a, target } = scenario();
    const r = newService(new FakeWeather(true)).book(a, t, night(), target, BookingType.RESEARCH);
    assert(r.confirmed && r.weatherAlert);
  },
  RF06() { // cancelling frees the slot
    const { s, t, a, b, target } = scenario();
    const r = s.book(a, t, night(), target, BookingType.RESEARCH);
    r.booking.cancel(new Date(2026, 10, 10, 9, 0));
    assert(s.book(b, t, night(), target, BookingType.RESEARCH).confirmed);
  },
  RF10() { // notifies through each channel
    const { s, t, a, target } = scenario();
    s.book(a, t, night(), target, BookingType.RESEARCH);
    assert(s.notifiers[0].sent.length === 1);
  },
  RD01() { // no overlapping bookings
    const { s, t, a, b, target } = scenario();
    const n = night();
    assert(s.book(a, t, n, target, BookingType.RESEARCH).confirmed);
    assert(!s.book(b, t, n, target, BookingType.RESEARCH).confirmed);
    const neighbor = new Period(n.end, addHours(n.end, 2)); // touches, does not overlap
    assert(s.book(b, t, neighbor, target, BookingType.RESEARCH).confirmed);
  },
  RD02() { // maintenance blocks the booking
    const { s, t, a, target } = scenario();
    t.startMaintenance();
    assert(!s.book(a, t, night(), target, BookingType.RESEARCH).confirmed);
  },
  RD03() { // the object must be visible
    const { s, t, a, target } = scenario();
    const day = new Period(new Date(2026, 10, 20, 12, 0), new Date(2026, 10, 20, 14, 0));
    const r = s.book(a, t, day, target, BookingType.RESEARCH);
    assert(!r.confirmed && r.reason.includes("RD03"));
  },
  RD04() { // cancel only before the start
    const { s, t, a, target } = scenario();
    const r = s.book(a, t, night(), target, BookingType.RESEARCH).booking;
    try {
      r.cancel(new Date(2026, 10, 20, 21, 30));
    } catch (e) {
      if (e instanceof BusinessRuleError) return;
      throw e;
    }
    throw new AssertionError("cancelling after the start should be blocked");
  },
  RD05() { // visitors only book public sessions
    const { s, t, target } = scenario();
    const v = new Visitor("V", "v@x");
    assert(!s.book(v, t, night(), target, BookingType.RESEARCH).confirmed);
    assert(s.book(v, t, night(), target, BookingType.PUBLIC_SESSION).confirmed);
  },
};

export function runTests() {
  const results = [];
  for (const [req, test] of Object.entries(TESTS)) {
    try {
      test();
      results.push({ req, ok: true });
    } catch (e) {
      results.push({ req, ok: false, error: e.message });
    }
  }
  return results;
}

export { config };
