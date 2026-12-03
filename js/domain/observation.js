import { BusinessRuleError } from "./errors.js";
import { ObservationStatus as S } from "./enums.js";

export class Observation {
  // State machine: from each state, which states can be reached.
  static TRANSITIONS = {
    [S.SCHEDULED]: [S.IN_PROGRESS, S.CANCELLED],
    [S.IN_PROGRESS]: [S.COMPLETED, S.CANCELLED],
    [S.COMPLETED]: [],
    [S.CANCELLED]: [],
  };

  #status = S.SCHEDULED;
  skyConditions = null;

  get status() {
    return this.#status;
  }

  #moveTo(next) {
    if (!Observation.TRANSITIONS[this.#status].includes(next)) {
      throw new BusinessRuleError(`Invalid transition: ${this.#status} -> ${next}`);
    }
    this.#status = next;
  }

  start(now, period) {
    // guard condition: only inside the booked period
    if (!(period.start <= now && now < period.end)) {
      throw new BusinessRuleError("An observation can only start inside the booked period.");
    }
    this.#moveTo(S.IN_PROGRESS);
  }

  finish(skyConditions) {
    this.#moveTo(S.COMPLETED);
    this.skyConditions = skyConditions;
  }

  cancel() {
    this.#moveTo(S.CANCELLED);
  }
}
