# Release gates

1. Check source, native control behavior, reduced motion and isolated gallery routes.
2. Run `npm test`, `npm run test:browser` and `npm pack --dry-run`.
3. Set GitHub Pages source to GitHub Actions; confirm the verification and deploy jobs succeed on the release SHA.
4. Create an immutable version tag on the verified commit. Build a package archive and checksum, publish to GitHub Releases, and download to verify.
5. Open public Pages and the isolated controls. Public npm registry publication is separate.
