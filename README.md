# AstroReserva

A UML case study for an astronomical observatory's telescope booking system. It is a static web page that combines theory, UML diagrams and runnable code, with no build step and no dependencies.

![Descrição da imagem](docs/image.png)


> The page text and the diagrams are in Portuguese (study material). The source code, comments and documentation of the code are in English. See [docs/glossary.md](docs/glossary.md) for the mapping between model names and code names.

## The system

- **Researchers** book a telescope for a time slot to observe a celestial object.
- **Visitors** join public observation sessions.
- **Technicians** record maintenance; **administrators** manage records.
- External systems: a **weather service** and an **astronomical catalog**.

## Running it

The code uses ES modules, so the page must be served over HTTP (opening `index.html` directly from the disk will not load the modules).

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Or enable **GitHub Pages** (Settings > Pages > deploy from branch `main`, folder `/root`).

## Project structure

```
index.html              page content (theory and diagrams, in Portuguese)
css/styles.css          styles and light/dark theme tokens
js/
  main.js               page bootstrap
  config.js             shared runtime settings
  domain/               entities, value objects, enums and business rules
  application/          BookingService, BookingController, strategies
  infrastructure/       repository, weather, catalog and notifier implementations
  patterns/             Factory Method and Template Method examples
  demos/                one runnable demo per section of the page
  ui/                   rendering: code blocks, sequence diagram, lab, test matrix
tests/                  one test per requirement (executable traceability)
docs/                   glossary, traceability matrix, decisions, UML diagrams (SVG)
```

Layers follow the package diagram: `ui` and `demos` depend on `application`, which depends on `domain`; `infrastructure` implements the contracts the domain and application expect.

## Requirements and rules

`RF` = functional requirement, `RD` = business (domain) rule. The full list is in [docs/requirements.md](docs/requirements.md) and the mapping to use cases, classes, diagrams and tests is in [docs/traceability.md](docs/traceability.md).

## Tests

Tests live in `tests/booking.tests.js` and run in the browser: the "Validação e rastreabilidade" section of the page shows the executable traceability matrix. Tick **Quebrar RD04** to see a single requirement fail.

Requirements without tests yet: RF01, RF02, RF04, RF07, RF08, RF09, RF11, RF12.

## Notes

- Magnification factors and the visibility rule (night between 19:00 and 05:00) are illustrative, not real astronomical rules.
- The UML model does not depend on the language and maps directly to Python, Java or PHP.

## License

MIT, see [LICENSE](LICENSE).
