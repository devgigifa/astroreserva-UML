import { Period } from "../domain/period.js";
import { addHours } from "../domain/format.js";

// Strategy pattern. Contract: suggest(telescope, period, active, count) -> Period[]

export class NextFreeSlot {
  suggest(telescope, period, active, count = 3) {
    const durationH = (period.end - period.start) / 3600000;
    let start = period.end;
    const suggestions = [];
    for (let i = 0; i < 72; i++) {
      // looks up to 72 hours ahead
      const candidate = new Period(start, addHours(start, durationH));
      if (telescope.isAvailable(candidate, active)) {
        suggestions.push(candidate);
        if (suggestions.length === count) break;
      }
      start = addHours(start, 1);
    }
    return suggestions;
  }
}

// Always suggests the start of the night (21:00) on the following days.
export class BestVisibility {
  suggest(telescope, period, active, count = 3) {
    const durationH = (period.end - period.start) / 3600000;
    const suggestions = [];
    for (let days = 1; days < 15; days++) {
      const start = new Date(period.start.getFullYear(), period.start.getMonth(), period.start.getDate() + days, 21, 0);
      const candidate = new Period(start, addHours(start, durationH));
      if (telescope.isAvailable(candidate, active)) {
        suggestions.push(candidate);
        if (suggestions.length === count) break;
      }
    }
    return suggestions;
  }
}
