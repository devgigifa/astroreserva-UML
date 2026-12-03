import { BusinessRuleError } from "./errors.js";
import { TelescopeStatus } from "./enums.js";

export class Telescope {
  #status = TelescopeStatus.AVAILABLE; // encapsulated: private field

  constructor(model, apertureMm) {
    if (new.target === Telescope) throw new TypeError("Telescope is abstract.");
    this.model = model;
    this.apertureMm = apertureMm;
  }

  get status() {
    return this.#status;
  }

  isAvailable(period = null, bookings = []) {
    if (this.#status !== TelescopeStatus.AVAILABLE) return false; // RD02
    if (period === null) return true;
    return !bookings.some((b) => period.overlaps(b.period)); // RD01
  }

  startMaintenance() {
    if (this.#status === TelescopeStatus.INACTIVE) {
      throw new BusinessRuleError("An inactive telescope cannot enter maintenance.");
    }
    this.#status = TelescopeStatus.UNDER_MAINTENANCE;
  }

  finishMaintenance() {
    if (this.#status !== TelescopeStatus.UNDER_MAINTENANCE) {
      throw new BusinessRuleError("The telescope is not under maintenance.");
    }
    this.#status = TelescopeStatus.AVAILABLE;
  }

  calculateMaxMagnification() {
    throw new Error("abstract method");
  }
}

export class Reflector extends Telescope {
  constructor(model, apertureMm, mirrorType = "parabolic") {
    super(model, apertureMm);
    this.mirrorType = mirrorType;
  }

  calculateMaxMagnification() {
    return this.apertureMm * 2.0; // illustrative factor, not a real rule
  }
}

export class Refractor extends Telescope {
  constructor(model, apertureMm, lensType = "achromatic") {
    super(model, apertureMm);
    this.lensType = lensType;
  }

  calculateMaxMagnification() {
    return this.apertureMm * 2.4; // illustrative factor, not a real rule
  }
}
