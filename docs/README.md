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
<script type="module" src="./src/pressure-stamp.js"></script>
<paper-pressure-stamp></paper-pressure-stamp>
```

This optional element follows a captured pointer; downward travel and release speed change impression strength, and sideways travel changes the angle. An upward pull cancels. Enter and Space trigger a standard impression. Reduce motion preserves the result without the spring and particles. The component emits `paper:pressure-stamp` with numeric `power` (0.24–1) and `angle` (radians). It does not perform or represent a real persistence operation.
