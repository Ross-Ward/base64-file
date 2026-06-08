<p align="center"><img src="logo.svg" width="96" height="96" alt="Base64 File Encoder logo"></p>

<h1 align="center">Base64 File Encoder</h1>

<p align="center">Encode any file to Base64 (and back) including data URIs.</p>

<p align="center">
  <img alt="License" src="https://img.shields.io/badge/license-MIT-blue">
  <img alt="Dependencies" src="https://img.shields.io/badge/dependencies-0-brightgreen">
  <img alt="runs" src="https://img.shields.io/badge/runs-100%25%20client--side-success">
</p>

---

Runs entirely in your browser — your files never leave your device. No accounts, no tracking, $0 to use.

## Features
- Encode any file to Base64 (and back) including data URIs.
- Hand-written in plain JavaScript — **no frameworks, no libraries, no build step**.
- 100% in-browser & private — nothing is uploaded.
- Available as a web app and a native desktop build.

## Run it
**Web** — just open `index.html` in a browser. No build step, no server, no install.

**Desktop** — a [Tauri](https://tauri.app) shell is included in `src-tauri/`; build a native app with `cargo tauri build` (needs Rust + the Tauri CLI).

## How it works
**Approach:** Client-side, $0.

**Built with:** Pure JS + FileReader.

## License
MIT © Ross Ward.

---
<sub>Part of <b>Foundry Tools</b> — 100 fast, private, dependency-free web utilities. Category: File & Archive Tools.</sub>
