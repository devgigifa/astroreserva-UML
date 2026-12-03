# 1. Static page with ES modules

Status: accepted

## Context
The project must be easy to open, read and run for study, with theory, diagrams and code together.

## Decision
Use plain HTML, CSS and JavaScript ES modules. No build step, no dependencies. The code shown on the page is loaded from the same module files that run.

## Consequences
- Anyone can run it with any static server or GitHub Pages.
- The page cannot be opened directly from the disk, because browsers block module loading from `file://`.
