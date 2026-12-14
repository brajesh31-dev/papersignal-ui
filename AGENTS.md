# PaperSignal UI contributor map

Top-level component folders contain the public entry, demo, stylesheet, README, and package definition. Author shared code in `shared/`; do not add a canonical root `src/`. `papersignal-ui.js` is the aggregate legacy API; one component entry must not register neighboring tags.

Preserve native inputs, reduced-motion behavior, existing package names, and previous tags. Commit and review one file at a time. Before advancing a version, run source tests, real-browser checks, standalone package offline installs, and component registry validation. Keep original-art credits and the MIT license. Do not report GitHub Packages as npmjs.com.
