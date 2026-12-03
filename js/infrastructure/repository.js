// Contract (duck typing): save(booking), findByTelescope(telescope)
export class InMemoryBookingRepository {
  #bookings = [];

  save(booking) {
    this.#bookings.push(booking);
  }

  findByTelescope(telescope) {
    return this.#bookings.filter((b) => b.telescope === telescope);
  }
}
