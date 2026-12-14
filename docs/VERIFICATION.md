# Verification

- `npm test` covers value boundaries, registry contracts, state and motion settle math, declared top-level demos, and the presence of the distribution files.
- `npm run test:browser` uses Chromium for native activation, cancellation, reduced motion, gallery/isolated routes and one-tag registration.
- `npm run pack:components` builds seven scoped tarballs, installs them independently offline, resolves the stylesheet and checks that no unrelated element registers.
- The Pages workflow writes the exact source SHA. The distribution workflows verify tagged packages and real downloads; publication does not follow from a successful local build.
