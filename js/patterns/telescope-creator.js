import { log } from "../config.js";
import { Telescope, Reflector, Refractor } from "../domain/telescope.js";

// Factory Method pattern.
export class TelescopeCreator {
  register(data) {
    const telescope = this.createTelescope(data); // the factory method
    log(`  Registered: ${telescope.constructor.name} - ${telescope.model}`);
    return telescope;
  }

  createTelescope() {
    throw new Error("abstract method");
  }
}

export class ReflectorCreator extends TelescopeCreator {
  createTelescope(data) {
    return new Reflector(data.model, data.apertureMm);
  }
}

export class RefractorCreator extends TelescopeCreator {
  createTelescope(data) {
    return new Refractor(data.model, data.apertureMm);
  }
}

// OCP / NFR05: a new type is a new subclass. Nothing existing is changed.
export class Catadioptric extends Telescope {
  calculateMaxMagnification() {
    return this.apertureMm * 2.0; // illustrative
  }
}

export class CatadioptricCreator extends TelescopeCreator {
  createTelescope(data) {
    return new Catadioptric(data.model, data.apertureMm);
  }
}
