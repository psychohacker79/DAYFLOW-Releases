# Security Policy & Release Authenticity

## Release Authenticity Model (Planned / Pre-Provisioning)

Official DAYFLOW releases use cryptographic verification before clients accept update metadata or installer binaries:

- **Signature Algorithm:** Ed25519 (`algorithm: "ed25519"`, `canonicalization: "raw-manifest-bytes"`).
- **Exact-Byte Verification:** Detached `.sig` envelopes verify the exact unmodified UTF-8 bytes (`manifestSha256`, `manifestBytes`, 64-byte base64 `value`) of the manifest before JSON parsing or re-serialization.
- **Fail-Closed Trust Boundary:** Production DAYFLOW clients resolve signing keys exclusively from an embedded SPKI public-key registry (`status: "active"` / `"revoked"`). Unknown, malformed, or revoked keys are rejected automatically.
- **No Private Keys in Repositories:** Signing private keys are generated and stored offline outside any repository, CI log, or artifact.

> **Provisioning Status:** Production Ed25519 signing public key fingerprints are **not yet provisioned** because no public release has been published yet. Official key IDs and SPKI public-key fingerprints will be documented in this file once the initial production signing keypair is provisioned.

## Binary Integrity Verification

Once official Windows installers are published under GitHub Releases, verify the downloaded installer `.exe` SHA-256 hash matches both:
1. The accompanying `.sha256` checksum asset, and
2. The `platforms.windows.sha256` field in the verified signed manifest.

## Reporting Security Issues

No public release or dedicated security contact endpoint is active yet. Once DAYFLOW publishes its initial public release, a dedicated vulnerability reporting contact/advisory channel will be documented here.