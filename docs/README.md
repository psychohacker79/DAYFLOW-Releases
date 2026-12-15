# DAYFLOW Static Release Hosting (`docs/`)

This directory is the GitHub Pages static HTTPS publishing root for `DAYFLOW-Releases`.

## Planned Endpoints (**NOT YET PROVISIONED**)

Once official key provisioning and release publication take place, static HTTPS endpoints under this host will provide:

| Endpoint (Planned) | Status | Intended Purpose |
|---|---|---|
| `latest-manifest.json` | **Not yet provisioned** | Signed UTF-8 JSON release manifest (`raw-manifest-bytes`) |
| `latest-manifest.json.sig` | **Not yet provisioned** | Detached Ed25519 `.sig` JSON envelope |
| `versions/<version>/manifest.json` | **Not yet provisioned** | Archived immutable release manifest snapshot |
| `versions/<version>/manifest.json.sig` | **Not yet provisioned** | Archived detached `.sig` envelope |
| `web/` | **Not yet provisioned** | Universal responsive Web / PWA static bundle |

No production manifests, signatures, or installer binaries exist in this repository yet.