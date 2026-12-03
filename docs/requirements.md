# Requirements

`RF` = functional requirement, `RD` = business (domain) rule.

| Id | Description |
| --- | --- |
| RF01 | Register, edit and deactivate users and telescopes |
| RF02 | Search telescopes by type, aperture and availability |
| RF03 | Book a telescope for a period and a celestial object |
| RF04 | Check availability before confirming the booking |
| RF05 | Get the weather forecast and warn about bad weather |
| RF06 | Cancel or reschedule a booking before it starts |
| RF07 | Record the observation (start, end, conditions, notes) |
| RF08 | Record and finish telescope maintenance |
| RF09 | Schedule a public observation session |
| RF10 | Notify users about confirmation, cancellation and weather |
| RF11 | Query a catalog of celestial objects |
| RF12 | Issue an observation report |
| RD01 | A telescope cannot have bookings with overlapping times |
| RD02 | A telescope under maintenance cannot be booked |
| RD03 | An object can only be observed if it is visible in the period |
| RD04 | Bookings can only be cancelled until the period starts |
| RD05 | Visitors can only book public sessions |

The same data lives in code at `js/domain/requirements.js`, together with the use cases (UC01 to UC14).
