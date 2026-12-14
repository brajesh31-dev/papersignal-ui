# PaperSignal UI

![Original sectional illustration of the PaperSignal press](assets/workshop.svg)

**An interface you can almost touch.** Six original, dependency-free Web Components by [Brajesh Kumar](https://github.com/brajesh31-dev). Ink stamps, punched progress, perforated notices and printed receipts make feedback expressive without making navigation wait.

[Live gallery](https://brajesh31-dev.github.io/papersignal-ui/) · [Docs](docs/README.md) · [Releases](https://github.com/brajesh31-dev/papersignal-ui/releases) · [MIT License](LICENSE)

| Element | Try it |
|---|---|
| `paper-pressure-stamp` and `paper-stamp` | [Pressure Stamp and Stamp Toast](https://brajesh31-dev.github.io/papersignal-ui/?component=stamp#stamp) |
| `paper-fold` | [Paper Fold](https://brajesh31-dev.github.io/papersignal-ui/?component=fold#fold) |
| `paper-punch` | [Punch Progress](https://brajesh31-dev.github.io/papersignal-ui/?component=punch#punch) |
| `paper-tear` | [Tear-Off Notice](https://brajesh31-dev.github.io/papersignal-ui/?component=tear#tear) |
| `paper-flip` | [Flip Status](https://brajesh31-dev.github.io/papersignal-ui/?component=flip#flip) |
| `paper-receipt` | [Receipt Panel](https://brajesh31-dev.github.io/papersignal-ui/?component=receipt#receipt) |

## Use it

Place the release archive’s `src/` folder beside your page and serve it over HTTP:

```html
<link rel="stylesheet" href="./src/components.css">
<script type="module" src="./src/index.js"></script>
<paper-stamp action="Save draft" message="Saved"></paper-stamp>
```

The built-in button demonstrates a successful save; it does not persist data. For a real project, call `stamp(message)` after persistence succeeds. CSS uses `--ps-ink` for ink and scoped elements for component layout. See the [API](docs/README.md), [accessibility guide](docs/ACCESSIBILITY.md), and [release checklist](docs/RELEASE.md).

## Develop

```sh
npm test
npm run test:browser
python3 -m http.server 8080
npm pack --dry-run
```

Browser verification requires Chromium (`CHROME` may override its path). No build or runtime package installation is needed. This package stays private for npm publication purposes; use source and verified release downloads.

© 2026 Brajesh Kumar. MIT covers the original source, documentation, and bundled artwork. System fonts are not redistributed.
