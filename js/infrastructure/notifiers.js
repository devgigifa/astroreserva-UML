import { log } from "../config.js";

// Contract: send(message)
class BaseNotifier {
  constructor(verbose = true) {
    this.sent = [];
    this.verbose = verbose;
  }

  send(message) {
    this.sent.push(message);
    if (this.verbose) log(`    [${this.channel}] ${message}`);
  }
}

export class EmailNotifier extends BaseNotifier {
  get channel() {
    return "email";
  }
}

export class PushNotifier extends BaseNotifier {
  get channel() {
    return "push";
  }
}
