# DAYFLOW Official Releases

**Public distribution repository for DAYFLOW 2.0** — a local-first, offline-capable personal productivity workspace.

> **Official Platform Status:**
> - **Primary Platform:** **Universal Web & PWA (`0.1.0`)** — **Live now** at https://psychohacker79.github.io/DAYFLOW-Releases/web/
> - **Windows Desktop (Electron):** **Frozen / Retained Legacy Platform.** No new Windows installer or production updater release is currently planned, and Windows signing provisioning is deferred.

---

## Purpose of This Repository

This repository hosts the official **DAYFLOW 2.0 Website**, the live **Universal Web & PWA** release (`docs/web/`), and public documentation. Application source code is maintained privately in a separate repository.

## Active & Frozen Distribution Channels

1. **Universal Web & PWA (Primary Product — Available Now)**
   - Live at: https://psychohacker79.github.io/DAYFLOW-Releases/web/
   - Works across Windows browsers (Chrome, Edge, Firefox), iPad/iPhone Safari/PWA, Android Chrome/PWA, and other modern desktop browsers with offline Service Worker support after the first online load.
   - Uses on-device browser **IndexedDB** (`dayflow_local_db`), which is device- and browser-specific.
2. **Windows Desktop (`DAYFLOW Setup <version>.exe` — Frozen / Retained Legacy)**
   - Windows Electron development, M5 production signing-key provisioning, and public desktop updater releases are currently **deferred**.
   - **Zero public Windows installers have been released here.** Existing Windows desktop users may continue using their existing local installation and SQLite database (`%LOCALAPPDATA%\DAYFLOW\data\dayflow.db`) unchanged.
   - Browser IndexedDB and Windows SQLite are separate local storage systems and **do not synchronize automatically**; transfer records manually via version-1 `.json` Backup & Restore in Settings.

## Release Authenticity Architecture (Retained Reference)

Should official signed Windows releases ever be resumed later, DAYFLOW's verification pipeline uses:

1. **Ed25519 Manifest Authenticity:** Signed offline release manifests (`raw-manifest-bytes`) paired with detached `.sig` envelopes (`schemaVersion: 1`).
2. **SHA-256 Binary Verification:** Installer digest and byte-size checks before execution.

See [`SECURITY.md`](./SECURITY.md) for authenticity policy details and [`docs/README.md`](./docs/README.md) for static hosting endpoint status.
