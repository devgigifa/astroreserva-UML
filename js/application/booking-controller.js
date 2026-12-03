import { BookingType } from "../domain/enums.js";

// GRASP Controller: receives the request from the interface and delegates to the service.
export class BookingController {
  constructor(service) {
    this.service = service;
  }

  requestBooking(requester, telescope, period, target, type = BookingType.RESEARCH) {
    const actor = requester.profile();
    const t = this.service.trace;
    t.push([actor, "BookingController", "requestBooking(...)", "call"]);
    t.push(["BookingController", "BookingService", "book(...)", "call"]);
    const result = this.service.book(requester, telescope, period, target, type);
    t.push(["BookingService", "BookingController", "result", "return"]);
    t.push(["BookingController", actor, "show response", "return"]);
    return result;
  }
}
