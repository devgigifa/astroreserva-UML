import { config } from "../config.js";
import { BusinessRuleError } from "./errors.js";
import { BookingStatus, BookingType } from "./enums.js";
import { Observation } from "./observation.js";
import { Visitor } from "./user.js";

// Associative class between User and Telescope.
export class Booking {
  #status = BookingStatus.PENDING;
  observation = null;

  constructor(requester, telescope, period, target, type) {
    if (requester instanceof Visitor && type !== BookingType.PUBLIC_SESSION) {
      throw new BusinessRuleError("Visitors can only book public sessions (RD05).");
    }
    Object.assign(this, { requester, telescope, period, target, type });
  }

  get status() {
    return this.#status;
  }

  confirm() {
    if (this.#status !== BookingStatus.PENDING) {
      throw new BusinessRuleError("Only pending bookings can be confirmed.");
    }
    this.#status = BookingStatus.CONFIRMED;
    this.observation = new Observation(); // composition: the observation is born with the booking
  }

  cancel(now) {
    if (config.rd04Enabled && now >= this.period.start) {
      throw new BusinessRuleError("A booking can only be cancelled before it starts (RD04).");
    }
    if (this.#status === BookingStatus.CANCELLED) {
      throw new BusinessRuleError("The booking is already cancelled.");
    }
    this.#status = BookingStatus.CANCELLED;
    if (this.observation) this.observation.cancel();
  }
}
