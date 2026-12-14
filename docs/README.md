# Integration and component API

Serve the module and stylesheet together. The module registers the six native elements automatically in a browser; `register()` is idempotent. Components use light DOM and native button, details, and range semantics. Mount initial content before connection. Dynamic interactions use the methods documented below rather than changing initialization attributes.

| Tag | Initial attributes / content | Public method | Bubbling event detail |
|---|---|---|---|
| paper-stamp | action, message | stamp(message) | paper:stamp {message} |
| paper-fold | label; plain text body | native details.open | paper:fold {open} |
| paper-punch | label, value (0–5) | setValue(value, notify = true) | paper:punch {value} |
| paper-tear | plain text body | built-in toggle button | paper:tear {removed} |
| paper-flip | label | built-in toggle button | paper:flip {ready} |
| paper-receipt | lines separated by a pipe | built-in print/reset button | paper:receipt {count, done} |

```js
document.querySelector('paper-punch').addEventListener('paper:punch', ({detail}) => {
  console.log(detail.value);
});
```

Custom text is assigned through textContent, not interpreted as HTML. No network or storage APIs are used by the components. The isolated routes are gallery views rendered with the same shipped module.

See [Accessibility](ACCESSIBILITY.md) and [Release workflow](RELEASE.md).

## Pressure Stamp

```html
<script type="module" src="./pressure-stamp/index.js"></script>
<paper-pressure-stamp></paper-pressure-stamp>
```

This optional element follows a captured pointer; downward travel and release speed change impression strength, and sideways travel changes the angle. An upward pull cancels. Enter and Space trigger a standard impression. Reduce motion preserves the result without the spring and particles. The component emits `paper:pressure-stamp` with numeric `power` (0.24–1) and `angle` (radians). It does not perform or represent a real persistence operation.

## Press Deck material scenes

The gallery pairs the native controls with original procedural workshop art in `shared/press-scenes.js`. Import and call `mountPressScenes(root)` after the five native components are registered to reuse those optional scenes. Native elements still own all values, status, and events.

- Folding jig: pull the layered stock over a lit metal hinge; a partial release returns without opening. Use the native disclosure for keyboard input.
- Punch press: each native input update changes the actual cutouts and the active brass die.
- Perforation: the coupon pivots and breaks according to travel or flick speed; release early or cancel to restore it.
- Letterpress slug: physical axle rotation preserves the same `paper:flip` pressed state.
- Roller feed: only committed receipt lines extend the stock. The native button still prints or resets.

Rendering sleeps at rest, preserves functional state when offscreen, and snaps under reduced motion. The original CSS-only controls still work without the optional canvas art. No external assets are required.
