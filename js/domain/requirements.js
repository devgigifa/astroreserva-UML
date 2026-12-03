// FR = functional requirement (RF), RD = domain/business rule.
export const REQUIREMENTS = {
  RF01: "Register, edit and deactivate users and telescopes",
  RF02: "Search telescopes by type, aperture and availability",
  RF03: "Book a telescope for a period and a celestial object",
  RF04: "Check availability before confirming the booking",
  RF05: "Get the weather forecast and warn about bad weather",
  RF06: "Cancel or reschedule a booking before it starts",
  RF07: "Record the observation (start, end, conditions, notes)",
  RF08: "Record and finish telescope maintenance",
  RF09: "Schedule a public observation session",
  RF10: "Notify users about confirmation, cancellation and weather",
  RF11: "Query a catalog of celestial objects",
  RF12: "Issue an observation report",
  RD01: "A telescope cannot have bookings with overlapping times",
  RD02: "A telescope under maintenance cannot be booked",
  RD03: "An object can only be observed if it is visible in the period",
  RD04: "Bookings can only be cancelled until the period starts",
  RD05: "Visitors can only book public sessions",
};

// id: [name, actor, requirements it realizes]
export const USE_CASES = {
  UC01: ["Authenticate", "User", []],
  UC02: ["Search telescope", "Researcher", ["RF02"]],
  UC03: ["Book telescope (general case)", "Researcher/Visitor", ["RF03"]],
  UC04: ["Book for research", "Researcher", ["RF03", "RD03"]],
  UC05: ["Schedule public session", "Visitor", ["RF09", "RD05"]],
  UC06: ["Check availability", "(included)", ["RF04", "RD01", "RD02"]],
  UC07: ["Warn about bad weather", "Weather Service", ["RF05"]],
  UC08: ["Cancel or reschedule booking", "Researcher", ["RF06", "RD04"]],
  UC09: ["Record observation", "Researcher", ["RF07"]],
  UC10: ["Record maintenance", "Technician", ["RF08"]],
  UC11: ["Manage records", "Administrator", ["RF01"]],
  UC12: ["Issue report", "Researcher/Administrator", ["RF12"]],
  UC13: ["Query catalog", "Astronomical Catalog", ["RF11"]],
  UC14: ["Notify user", "(included)", ["RF10"]],
};
