import {
  log, Period, BookingService, BookingController, InMemoryBookingRepository, FakeWeather, SimpleCatalog,
  EmailNotifier, NextFreeSlot, BestVisibility, CatalogFacade, CelestialObject, ObjectType, WeatherAdapter,
  ExternalWeatherApi, ReflectorCreator, RefractorCreator, CatadioptricCreator, VisualObservation,
  Astrophotography, formatPeriod,
} from "../index.js";
import { baseScenario } from "./fixtures.js";

export function factory() {
  const creators = { reflector: new ReflectorCreator(), refractor: new RefractorCreator() };
  const requests = [
    { type: "reflector", model: "Dobson 250mm", apertureMm: 250 },
    { type: "refractor", model: "Refractor 70mm", apertureMm: 70 },
  ];
  for (const data of requests) creators[data.type].register(data);

  log("New type, without touching what already existed:");
  creators.catadioptric = new CatadioptricCreator();
  creators.catadioptric.register({ model: "Schmidt-Cassegrain 200mm", apertureMm: 200 });
}

export function adapter() {
  const { p1 } = baseScenario();
  const weatherAdapter = new WeatherAdapter(new ExternalWeatherApi());
  log("Adapted forecast: " + JSON.stringify(weatherAdapter.getForecast(p1)));
  log("The service only sees getForecast(), unaware of the provider's JSON.");
}

export function facade() {
  const { p1, m45 } = baseScenario();
  const catalog = new CatalogFacade();
  const day = new Period(new Date(2026, 10, 14, 12, 0), new Date(2026, 10, 14, 14, 0));
  log("Pleiades at night?  " + catalog.checkVisibility(m45, p1));
  log("Pleiades by day?    " + catalog.checkVisibility(m45, day) + "  (second call uses the cache)");
  log("Unknown object:     " + catalog.checkVisibility(new CelestialObject("Xyz", ObjectType.STAR), p1));
}

export function strategy() {
  const { newton, p1, b1 } = baseScenario();
  for (const s of [new NextFreeSlot(), new BestVisibility()]) {
    const suggestions = s.suggest(newton, p1, [b1]);
    log(`${s.constructor.name.padEnd(20)} ${suggestions.map(formatPeriod).join(", ")}`);
  }
  log("Same request, two strategies: the context does not change.");
}

export function template() {
  const { ana, newton, m45 } = baseScenario();
  const service = new BookingService(new InMemoryBookingRepository(), new FakeWeather(), new SimpleCatalog(),
    [new EmailNotifier(false)], new NextFreeSlot());
  const controller = new BookingController(service);
  const p3 = new Period(new Date(2026, 10, 16, 21, 0), new Date(2026, 10, 16, 23, 0));
  const p4 = new Period(new Date(2026, 10, 17, 21, 0), new Date(2026, 10, 17, 23, 0));
  const a = controller.requestBooking(ana, newton, p3, m45).booking;
  const b = controller.requestBooking(ana, newton, p4, m45).booking;

  log("Visual script:");
  new VisualObservation().run(a, new Date(2026, 10, 16, 21, 30), "clear sky");
  log("Astrophotography script:");
  new Astrophotography().run(b, new Date(2026, 10, 17, 21, 30), "average transparency");
}
