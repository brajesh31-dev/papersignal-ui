# PaperSignal architecture

PaperSignal is a collection of independent browser controls, not a rendering engine that owns an application's state. Start with the [integration API](README.md) if you need event names or a component's initial attributes.

## From an input to a paper effect

```mermaid
flowchart TD
    A["Native button, range, or disclosure"] --> B["Component updates its local state"]
    B --> C["Expose the state to the host and dispatch the event"]
    B --> D["Synchronize optional scene"]
    E["Gesture preview"] --> F{"Release commits?"}
    F -->|Yes| B
    F -->|No| G["Return to the previously committed visual"]
    D --> H["Render until rest or snap for reduced motion"]
```

The button, range, or disclosure implements the decision the user is making. Text, selection, expanded state, and custom events operate even if no additional material scene is mounted. The visual layer can show pressure or travel during a gesture before the component commits, but an early release is not a new state. For example, a perforated notice can bend during a partial pull and return intact on release. Do not tell a host application the notice was removed until the component reports that result.

Punch Progress handles the value as an integer from 0 to 5. Each update controls both the visible punched extent and the instrument's public value. A host can listen for `paper:punch` or call `setValue`; it should not count holes in a canvas or infer selection from CSS. The [README example](../README.md#build-a-progress-readout) uses the same event a dashboard would use.

## Rendering and layout

| Source | Owns | Does not own |
| --- | --- | --- |
| Top-level component directory | Element registration, component state, and its direct demo | Another element's registration |
| `shared/base.js` | Common event, bounds, and safe text helpers | A framework lifecycle or external state |
| `shared/components.css` | Shared layout, visible focus, ink and paper styling | Persistence or gesture acceptance |
| `shared/press-scenes.js` and `shared/press-art.js` | Optional scene mounting and procedural workshop artwork | Host data and the public component contract |
| `gallery.js` | Showcase integration and standalone gallery views | A required runtime for independent installs |
| `pressure-stamp/index.js` | Opt-in pressure and angle gesture, canvas print and status | A real confirmation or save operation |

Most additional effects can be left unmounted. Press Deck drawing settles after motion and respects the reduced-motion preference. Pressure Stamp is the exception where the original physical impression depends on canvas; the standalone component reports canvas unavailability rather than pretending to make an impression. Test its keyboard path separately from Press Deck scenes.

## Registration and release boundaries

The root umbrella module registers the original six elements with guards against duplicate definitions. Pressure Stamp is an opt-in seventh element. An umbrella subpath limits what gets registered by that import on a clean page, but still installs the umbrella archive. The independent scoped package installs only its chosen element and common files needed by that bundle.

Direct demos, the root gallery and older URLs can coexist. The Pages workflow copies canonical folders and emits compatibility forwarders under `src/` only in its artifact. Do not add a second source tree to repair a hosted path. Use the deployed `version.json` and the [distribution guide](DISTRIBUTION.md) to distinguish a stale deployment from a module registration bug.
