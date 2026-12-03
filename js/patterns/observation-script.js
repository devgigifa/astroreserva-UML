import { log } from "../config.js";

// Template Method pattern: the order of the steps is fixed, two steps vary.
export class ObservationScript {
  run(booking, now, skyConditions) {
    this.start(booking, now);
    this.prepareInstrument(booking);
    this.recordData(booking);
    this.finish(booking, skyConditions);
  }

  start(booking, now) {
    booking.observation.start(now, booking.period);
    log(`  1. Telescope ${booking.telescope.model} locked; observation in progress`);
  }

  prepareInstrument() {
    throw new Error("abstract method");
  }

  recordData() {
    throw new Error("abstract method");
  }

  finish(booking, skyConditions) {
    booking.observation.finish(skyConditions);
    log(`  4. Observation completed. Sky conditions: ${skyConditions}`);
  }
}

export class VisualObservation extends ObservationScript {
  prepareInstrument() {
    log("  2. Choosing the eyepiece and adjusting the focus");
  }

  recordData(booking) {
    log(`  3. Taking notes about ${booking.target.name}`);
  }
}

export class Astrophotography extends ObservationScript {
  prepareInstrument() {
    log("  2. Mounting the camera and setting the exposure time");
  }

  recordData(booking) {
    log(`  3. Saving the images of ${booking.target.name}`);
  }
}
