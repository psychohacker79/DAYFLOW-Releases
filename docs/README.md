# DAYFLOW Static Release Hosting (`docs/`)

This directory is the GitHub Pages static HTTPS publishing root for `DAYFLOW-Releases`.

## Endpoint Status

| Endpoint | Status | Intended Purpose |
|---|---|---|
| `index.html` | **Active** | Official DAYFLOW Website & Download Center (`https://psychohacker79.github.io/DAYFLOW-Releases/`) |
| `web/` | **Active** | Universal responsive Web / PWA static bundle (`https://psychohacker79.github.io/DAYFLOW-Releases/web/`) |
| `latest-manifest.json` | **Not yet provisioned** | Signed UTF-8 JSON release manifest (`raw-manifest-bytes`) |
| `latest-manifest.json.sig` | **Not yet provisioned** | Detached Ed25519 `.sig` JSON envelope |
| `versions/<version>/manifest.json` | **Not yet provisioned** | Archived immutable release manifest snapshot |
| `versions/<version>/manifest.json.sig` | **Not yet provisioned** | Archived detached `.sig` envelope |

No signed production manifests, detached signatures, or published Windows installer binaries exist in this repository yet.
