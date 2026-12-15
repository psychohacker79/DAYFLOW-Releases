# DAYFLOW Official Releases

**Public distribution repository for DAYFLOW** — a local-first, offline-capable personal productivity workspace.

> **Status: No official releases have been published yet.**
> Downloads, installers, and signed update manifests will appear here only after an official release is verified, signed, and published.

---

## Purpose of This Repository

This repository serves strictly as the **public release and distribution endpoint** for DAYFLOW. Application source code is developed and verified privately in a separate repository; only audited release artifacts, checksums, signed manifests, and public documentation are published here.

## Planned Distribution Channels

1. **Windows Desktop (`DAYFLOW Setup <version>.exe`)**
   - Packaged NSIS installer attached to tagged GitHub Releases (`v<version>`).
   - Paired with `.sha256` checksum files and signed manifest metadata for manual and in-app verification.
2. **Universal Web & PWA**
   - Static, offline-capable browser workspace intended to support desktop browsers, iPadOS/iOS Safari, and Android Chrome via static HTTPS hosting.

## How Official Downloads Will Be Verified

Every official DAYFLOW release is designed to support multi-layer verification:

1. **Ed25519 Manifest Authenticity:** Published release manifests are signed offline using a dedicated Ed25519 signing key (`raw-manifest-bytes` mode) producing a detached `.sig` envelope (`schemaVersion: 1`). DAYFLOW desktop and web clients verify signatures strictly against embedded SPKI public keys before trusting any download URL or checksum.
2. **SHA-256 Binary Verification:** Windows installer binaries are verified against the signed manifest's SHA-256 digest and exact byte length before launching an update, and can also be verified manually against the published `.sha256` file.

See [`SECURITY.md`](./SECURITY.md) for authenticity policy details and [`docs/README.md`](./docs/README.md) for static hosting endpoint status.