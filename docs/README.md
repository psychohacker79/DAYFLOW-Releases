# DAYFLOW Static Release Hosting (`docs/`)

This directory is the GitHub Pages static HTTPS publishing root for `DAYFLOW-Releases`.

## Endpoint Status

| Endpoint | Status | Intended Purpose |
|---|---|---|
| `index.html` | **Active** | Official DAYFLOW Website & Download Center (`https://psychohacker79.github.io/DAYFLOW-Releases/`) |
| `web/` | **Active (Primary Product)** | Universal responsive Web / PWA static bundle (`https://psychohacker79.github.io/DAYFLOW-Releases/web/`) |
| `latest-manifest.json` | **Deferred / Frozen** | Signed UTF-8 JSON release manifest (`raw-manifest-bytes`) — Windows desktop updater work suspended |
| `latest-manifest.json.sig` | **Deferred / Frozen** | Detached Ed25519 `.sig` JSON envelope — Windows signing deferred |
| `versions/<version>/manifest.json` | **Deferred / Frozen** | Archived immutable release manifest snapshot |
| `versions/<version>/manifest.json.sig` | **Deferred / Frozen** | Archived detached `.sig` envelope |

Universal Web & PWA is DAYFLOW 2.0's primary active platform. Windows Electron is frozen / retained legacy; zero signed production manifests, detached signatures, or published Windows installer binaries exist in this repository.
