# 2. Dependency injection and contracts

Status: accepted

## Context
`BookingService` needs a repository, weather, catalog, notifiers and a suggestion strategy. Hard-wiring them would couple the service to concrete classes.

## Decision
The service receives all collaborators through its constructor and only relies on small contracts (for example `getForecast(period)`). Implementations live in `js/infrastructure/` and `js/application/strategies.js`.

## Consequences
- Dependency Inversion (SOLID D) and Open/Closed (SOLID O): new weather providers, catalogs or strategies need no change in the service.
- Services are easy to test with fakes (`FakeWeather`, `SimpleCatalog`).
- JavaScript has no interfaces, so contracts are documented in comments.
