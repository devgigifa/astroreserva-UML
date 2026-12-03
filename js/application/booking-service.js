import { Booking } from "../domain/booking.js";
import { BookingStatus } from "../domain/enums.js";
import { BusinessRuleError } from "../domain/errors.js";
import { formatDateTime } from "../domain/format.js";

// Application service (GRASP: Creator, Low Coupling).
// It depends only on contracts, injected through the constructor (DIP).
// Every message it sends is recorded in `trace`, so a sequence diagram
// can be drawn from what actually ran.
export class BookingService {
  constructor(repository, weather, catalog, notifiers, strategy) {
    Object.assign(this, { repository, weather, catalog, notifiers, strategy });
    this.trace = [];
  }

  #log(from, to, text, kind = "call") {
    this.trace.push([from, to, text, kind]);
  }

  #fragmentStart(kind, condition) {
    this.trace.push(["", "", `${kind} [${condition}]`, "frag_start"]);
  }

  #fragmentEnd() {
    this.trace.push(["", "", "", "frag_end"]);
  }

  book(requester, telescope, period, target, type) {
    const s = "BookingService";
    let booking;
    try {
      booking = new Booking(requester, telescope, period, target, type); // RD05
    } catch (e) {
      if (e instanceof BusinessRuleError) return { confirmed: false, reason: e.message, suggestions: [], weatherAlert: "" };
      throw e;
    }

    // alt: telescope free or not (RD01 and RD02)
    this.#log(s, "Telescope", "isAvailable(period)");
    const active = this.repository.findByTelescope(telescope).filter((b) => b.status !== BookingStatus.CANCELLED);
    const free = telescope.isAvailable(period, active);
    this.#log("Telescope", s, free ? "available" : "unavailable", "return");
    if (!free) {
      this.#fragmentStart("alt", "telescope unavailable");
      const strategy = this.strategy.constructor.name;
      this.#log(s, strategy, "suggest(telescope, period)");
      const suggestions = this.strategy.suggest(telescope, period, active);
      this.#log(strategy, s, "suggestions", "return");
      this.#fragmentEnd();
      return { confirmed: false, reason: "Telescope unavailable in the period.", suggestions, weatherAlert: "" };
    }

    // RD03: object visible in the period
    const catalog = this.catalog.constructor.name;
    this.#log(s, catalog, "checkVisibility(object, period)");
    const visible = this.catalog.checkVisibility(target, period);
    this.#log(catalog, s, visible ? "visible" : "not visible", "return");
    if (!visible) {
      return { confirmed: false, reason: `${target.name} will not be visible in the period (RD03).`, suggestions: [], weatherAlert: "" };
    }

    // weather (opt: alert only when the forecast is bad)
    const weather = this.weather.constructor.name;
    this.#log(s, weather, "getForecast(period)");
    const forecast = this.weather.getForecast(period);
    this.#log(weather, s, "forecast", "return");
    if (forecast.unfavorable) {
      this.#fragmentStart("opt", "unfavorable forecast");
      this.#log(s, "BookingController", "weatherAlert(forecast)", "return");
      this.#fragmentEnd();
    }

    booking.confirm();
    this.#log(s, "BookingRepository", "save(booking)");
    this.repository.save(booking);

    // loop: one asynchronous send per channel
    this.#fragmentStart("loop", "for each channel");
    for (const notifier of this.notifiers) {
      this.#log(s, notifier.constructor.name, "send(notification)", "async");
      notifier.send(`Booking confirmed: ${telescope.model}, ${formatDateTime(period.start)}`);
    }
    this.#fragmentEnd();

    return { confirmed: true, booking, reason: "", suggestions: [], weatherAlert: forecast.unfavorable ? forecast.description : "" };
  }
}
