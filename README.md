# PaperSignal UI

![Original sectional illustration of the PaperSignal press](assets/workshop.svg)

[![Live demo](https://img.shields.io/badge/Live-demo-166c72)](https://brajesh31-dev.github.io/papersignal-ui/) [![GitHub release v1.3.1](https://img.shields.io/badge/Release-v1.3.1-356449)](https://github.com/brajesh31-dev/papersignal-ui/releases/tag/v1.3.1) [![MIT license](https://img.shields.io/badge/License-MIT-614b75)](LICENSE) [![GitHub Actions](https://img.shields.io/badge/GitHub-Actions-444b55)](https://github.com/brajesh31-dev/papersignal-ui/actions)

**An interface you can almost touch.** Seven original, dependency-free Web Components by [Brajesh Kumar](https://github.com/brajesh31-dev). Ink stamps, punched progress, perforated notices and printed receipts make feedback expressive without making navigation wait.

[Live gallery](https://brajesh31-dev.github.io/papersignal-ui/) · [Docs](docs/README.md) · [Releases](https://github.com/brajesh31-dev/papersignal-ui/releases) · [MIT License](LICENSE) · [LLM index](llms.txt) · [Distribution](docs/DISTRIBUTION.md) · [Verification](docs/VERIFICATION.md)

## 🧭 Contents

- [Try the press deck](#try-the-press-deck)
- [Standalone component packages](#standalone-component-packages)
- [Use it](#use-it)
- [Build a progress readout](#build-a-progress-readout)
- [Develop and verify](#develop-and-verify)
- [Project handbook](#project-handbook)

## Try the press deck

The gallery layers paper, ink, and brass effects over ordinary browser controls. The artwork illustrates a decision; it does not make the decision. Prefer the single-component demo when evaluating how a control integrates with your own CSS or JavaScript.

| Element | Try it |
|---|---|
| `paper-pressure-stamp` | [Pressure Stamp](https://brajesh31-dev.github.io/papersignal-ui/pressure-stamp/) |
| `paper-stamp` | [Stamp Toast](https://brajesh31-dev.github.io/papersignal-ui/stamp-toast/) |
| `paper-fold` | [Paper Fold](https://brajesh31-dev.github.io/papersignal-ui/?component=fold#fold) |
| `paper-punch` | [Punch Progress](https://brajesh31-dev.github.io/papersignal-ui/?component=punch#punch) |
| `paper-tear` | [Tear-Off Notice](https://brajesh31-dev.github.io/papersignal-ui/?component=tear#tear) |
| `paper-flip` | [Flip Status](https://brajesh31-dev.github.io/papersignal-ui/?component=flip#flip) |
| `paper-receipt` | [Receipt Panel](https://brajesh31-dev.github.io/papersignal-ui/?component=receipt#receipt) |

## Standalone component packages

Configure `@brajesh31-dev` to use the authenticated GitHub npm registry. This command installs the Pressure Stamp package only:

```sh
npm install @brajesh31-dev/papersignal-ui-pressure-stamp@1.0.0 --registry=https://npm.pkg.github.com
```

| Folder | Separate scoped npm package |
| --- | --- |
| [Stamp Toast](stamp-toast/) | `@brajesh31-dev/papersignal-ui-stamp-toast` |
| [Pressure Stamp](pressure-stamp/) | `@brajesh31-dev/papersignal-ui-pressure-stamp` |
| [Paper Fold](paper-fold/) | `@brajesh31-dev/papersignal-ui-paper-fold` |
| [Punch Progress](punch-progress/) | `@brajesh31-dev/papersignal-ui-punch-progress` |
| [Tear-Off Notice](tear-off-notice/) | `@brajesh31-dev/papersignal-ui-tear-off-notice` |
| [Flip Status](flip-status/) | `@brajesh31-dev/papersignal-ui-flip-status` |
| [Receipt Panel](receipt-panel/) | `@brajesh31-dev/papersignal-ui-receipt-panel` |

Each package ships an isolated module and stylesheet. The umbrella package remains compatible for consumers that want the collection. GitHub Packages is not public npmjs.com.

## Use it

Serve the verified browser archive over HTTP. Each top-level component directory includes its own demo, install command, and entry.

```html
<link rel="stylesheet" href="./shared/components.css">
<script type="module" src="./papersignal-ui.js"></script>
<paper-stamp action="Save draft" message="Saved"></paper-stamp>
```

The built-in button demonstrates a successful save; it does not persist data. For a real project, call `stamp(message)` after persistence succeeds. CSS uses `--ps-ink` for ink and scoped elements for component layout. See the [API](docs/README.md), [accessibility guide](docs/ACCESSIBILITY.md), and [release checklist](docs/RELEASE.md).

## Build a progress readout

Use Punch Progress to record an operator's selection from zero to five, such as the number of proof sheets reviewed. The holes are decorative; the native range has a label and preserves browser keyboard behavior. This example shows the same numeric value alongside the instrument without requiring canvas.

```html
<link rel="stylesheet" href="./shared/components.css">
<script type="module" src="./punch-progress/index.js"></script>

<paper-punch label="Proof sheets reviewed" value="2"></paper-punch>
<p id="proof-reading">2 of 5 proof sheets reviewed.</p>

<script type="module">
  const punch = document.querySelector("paper-punch");
  const reading = document.querySelector("#proof-reading");
  punch.addEventListener("paper:punch", ({ detail }) => {
    reading.textContent = `${detail.value} of 5 proof sheets reviewed.`;
  });
</script>
```

Tab to the named slider, then press End and Home. The readout should change to five and zero even with reduced motion. The event reports a local selection, not a durable record: save the chosen value through your own application if it matters after reload. The [component API](docs/README.md) documents how to update the range programmatically without duplicating notifications.

## Develop and verify

```sh
npm test
npm run test:browser
python3 -m http.server 8080 --bind 127.0.0.1
npm pack --dry-run
```

Browser verification requires Chromium (`CHROME` may override its path). No build or runtime package installation is needed. This package stays private for npm publication purposes; use source and verified release downloads.

## Project handbook

| Task | Guide |
| --- | --- |
| Install one control or the whole workbench | [Distribution and package channels](docs/DISTRIBUTION.md) |
| Inspect elements, events, and optional press scenes | [Integration and component API](docs/README.md) |
| Trace input, material rendering, and published paths | [Architecture](docs/ARCHITECTURE.md) |
| Test keyboard, touch, and reduced motion | [Accessibility](docs/ACCESSIBILITY.md) |
| Change a component and test the result | [Contributing](CONTRIBUTING.md) · [Verification](docs/VERIFICATION.md) |
| Report issues or review a release | [Support](SUPPORT.md) · [Security](SECURITY.md) · [Release gates](docs/RELEASE.md) |
| Check rights and attribution | [MIT License](LICENSE) · [Notices](NOTICE.md) |

© 2026 Brajesh Kumar. MIT covers the original source, documentation, and bundled artwork. System fonts are not redistributed.
