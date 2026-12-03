# Traceability matrix

| Requirement | Use cases | Classes | Diagrams | Test (`tests/booking.tests.js`) |
| --- | --- | --- | --- | --- |
| RF03 | UC03, UC04 | Booking, BookingService, Telescope | use case, class, sequence | `TESTS.RF03` |
| RF04, RD01, RD02 | UC06 | Telescope, Period | class, sequence (alt) | `TESTS.RD01`, `TESTS.RD02` |
| RD03 | UC04 | CatalogFacade | sequence | `TESTS.RD03` |
| RF05 | UC07 | WeatherAdapter | sequence (opt), Adapter | `TESTS.RF05` |
| RF06, RD04 | UC08 | Booking, Observation | state | `TESTS.RF06`, `TESTS.RD04` |
| RF09, RD05 | UC05 | Booking, Visitor | use case, class | `TESTS.RD05` |
| RF10 | UC14 | EmailNotifier, PushNotifier | sequence (loop) | `TESTS.RF10` |

Requirements RF01, RF02, RF04, RF07, RF08, RF09, RF11 and RF12 have no automated test yet.
