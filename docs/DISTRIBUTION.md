# Installation and distribution

| Channel | Purpose | Verification |
| --- | --- | --- |
| GitHub Pages | Gallery and seven isolated routes | Same Main commit marker and isolated browser checks |
| GitHub Releases | Versioned umbrella/source downloads | Tag and SHA-256 download checks |
| GitHub Packages | Umbrella plus independent scoped component packages | Actual scoped install and integrity, not public npmjs.com |
| Component file registry | Source-copy alternative, no npm package claim | Validate referenced paths and their contents |
| Public npm | Separate publishing account/namespace | Only claim after public registry and installation work |

To install a named component from GitHub Packages, configure the scope in your local npm client and use an authorized credential through its supported mechanism. Do not put a token into the repository.

```ini
@brajesh31-dev:registry=https://npm.pkg.github.com
```

```sh
npm install @brajesh31-dev/papersignal-ui-pressure-stamp@1.0.0
```

The corresponding package contains one component, the necessary helpers, its stylesheet, documentation, and the MIT notice. A root umbrella import is a separate choice. For file-copy consumers, start with the route's source or the hosted registry if the Pages build advertises it. Browser-static compatibility paths under `/src/` are generated in deployment; they are not a repository authoring directory.
