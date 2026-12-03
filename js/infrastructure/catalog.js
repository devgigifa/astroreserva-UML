import { log } from "../config.js";

// Contract: checkVisibility(object, period) -> boolean

export class SimpleCatalog {
  checkVisibility() {
    return true;
  }
}

// Simulates the external astronomical catalog.
class CatalogClient {
  static KNOWN = ["Plêiades (M45)", "Saturno", "Nebulosa de Órion (M42)"];

  find(name) {
    log(`    (querying the external catalog for '${name}')`);
    return CatalogClient.KNOWN.includes(name) ? { name } : null;
  }
}

// Simplified, illustrative rule: visible only at night (19:00 to 05:00).
class VisibilityCalculator {
  static isNight(moment) {
    return moment.getHours() >= 19 || moment.getHours() < 5;
  }

  isVisible(period) {
    return VisibilityCalculator.isNight(period.start) && VisibilityCalculator.isNight(period.end);
  }
}

class CatalogCache {
  #data = new Map();

  get(key) {
    return this.#data.get(key) ?? null;
  }

  put(key, value) {
    this.#data.set(key, value);
  }
}

// Facade pattern: one simple operation hides three subsystems.
export class CatalogFacade {
  #client = new CatalogClient();
  #calculator = new VisibilityCalculator();
  #cache = new CatalogCache();

  checkVisibility(object, period) {
    let data = this.#cache.get(object.name);
    if (data === null) {
      data = this.#client.find(object.name);
      if (data !== null) this.#cache.put(object.name, data);
    }
    if (data === null) return false;
    return this.#calculator.isVisible(period);
  }
}
