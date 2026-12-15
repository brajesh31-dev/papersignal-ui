# Contributing to PaperSignal UI

PaperSignal pairs native controls with original workshop imagery. Improvements should remain useful if motion is reduced, if a user chooses the keyboard, or if they embed only one component. Start from the [architecture](docs/ARCHITECTURE.md) and the [component API](docs/README.md) before changing behavior or a published import.

## Reproduce first

Open the direct component folder on the [live gallery](https://brajesh31-dev.github.io/papersignal-ui/) and note the active release or commit, browser, input method and motion preference. Compare that direct route with the full gallery: optional material scenes can affect the showcase without affecting the installed control. If the problem only happens in a consumer, show the smallest HTML page that reproduces it and name your install channel.

## Run the checks locally

Use Node 24 to match the current hosted workflow. No installed browser runtime package is required. From the project root:

```sh
npm test
CHROME=/path/to/chromium npm run test:browser
npm pack --dry-run
npm run pack:components
python3 -m http.server 8080 --bind 127.0.0.1
```

Use the actual location of Chrome or Chromium on your system; omit `CHROME` if the executable is on your path. The browser suite runs the combined fixture in normal and reduced motion and checks isolated registrations. Test a real example at a narrow viewport too. The browser's test result does not certify every screen reader or input device.

## Review behavior before visuals

- **Stamp Toast:** keep state and the `paper:stamp` message aligned. A host must confirm persistence separately; the demo action does not save anything.
- **Punch Progress:** use Home, End and arrows; the value and any companion result must update with or without optional scene art.
- **Tear-Off Notice and Paper Fold:** release a partial gesture. The last committed state should remain. Repeat with a full gesture and the original button or disclosure.
- **Pressure Stamp:** confirm Enter and Space produce an impression; check a cancelled pointer and a reduced-motion impression separately.
- **Receipt Panel and Flip Status:** verify the reset or toggle changes semantic state, not just the decorative paper face.

Keep a fixed geometry or reusable bound in the smallest appropriate source file, and keep event details consistent across the direct and umbrella entry points. When a public contract changes, update the docs, browser regression, and release notes in focused commits. Preserve project notices and do not introduce external artwork without clear permission and attribution.

## Send a focused change

Explain the old behavior, the new behavior, and the exact checks you ran. Attach a screenshot or short clip for visual bugs, but also describe the underlying change in text. Link a compatible demo or install path where possible. Do not commit generated packages, copied artifacts, credentials, or machine-local browser paths. Report vulnerabilities privately through [SECURITY.md](SECURITY.md).

The [release guide](docs/RELEASE.md) is for maintainers. A source change does not imply registry publication and does not modify existing tags.
