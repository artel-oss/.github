<div align="center">
  <h1><b>Artel OSS</b></h1>
  <p><b>Open-source developer &amp; database tools. Local-first, Apache-2.0, zero subscriptions.</b></p>
  <p>
    <a href="https://github.com/artel-oss/artel-launcher/releases/latest"><img src="https://img.shields.io/github/v/release/artel-oss/artel-launcher?style=flat-square&label=launcher" alt="Artel Launcher Release" /></a>
    <a href="https://github.com/artel-oss/.github/blob/main/ECOSYSTEM_RULES.md"><img src="https://img.shields.io/badge/license-Apache_2.0-blue?style=flat-square" alt="Apache 2.0" /></a>
    <a href="https://github.com/artel-oss/.github/blob/main/CONTRIBUTING.md"><img src="https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square" alt="PRs Welcome" /></a>
    <img src="https://img.shields.io/badge/telemetry-none-2a9d8f?style=flat-square" alt="No Telemetry" />
  </p>
</div>

---

## Quick Start

1. Download **[Artel Launcher](https://github.com/artel-oss/artel-launcher/releases/latest)** (`Windows x64`, `Linux x64`).
2. Install, update, roll back, start, and stop Artel tools from one window.
3. **Corporate / air-gapped networks:** run **Settings → Sources → Export mirror** on an online machine, move the folder inside your perimeter, and point clients at your internal HTTP server or local/SMB share.

> **Platform status:** `Windows` & `Linux` builds are published on every release (`macOS` CI runner is currently optional/best-effort). Windows installers are not EV/OV code-signed yet, so SmartScreen may show an unknown publisher prompt. Launcher self-updates are verified with **Ed25519** signatures.

---

## Ecosystem

| Tool | Stack | Purpose | Status & Links |
| :--- | :--- | :--- | :--- |
| **Artel Launcher** | `Rust` / `Tauri v2` | Unified launcher, offline mirror & signed auto-updater | ![Release](https://img.shields.io/github/v/release/artel-oss/artel-launcher?style=flat-square&label=) · [Repo](https://github.com/artel-oss/artel-launcher) · [Releases](https://github.com/artel-oss/artel-launcher/releases/latest) |
| **Artel VodianoyBase** | `Java 17` / `Spring` / `UI` | Git-like version control for PostgreSQL schemas (`_pgvc`, graph, diffs, offline bundles) | `jpackage` bundles · [Repo](https://github.com/artel-oss/VodianoyBase) · [Releases](https://github.com/artel-oss/VodianoyBase/releases/latest) |
| **Artel TsarevnaCache** | `Java` | Hazelcast cluster & memory inspector | legacy `.zip` / `.jar` *(jpackage planned)* · [Repo](https://github.com/artel-oss/TsarevnaCache) · [Releases](https://github.com/artel-oss/TsarevnaCache/releases/latest) |
| **Artel PoludnitsaMA** | `Java` | JVM memory & leak inspector | legacy `.zip` / `.jar` *(jpackage planned)* · [Repo](https://github.com/artel-oss/PoludnitsaMA) · [Releases](https://github.com/artel-oss/PoludnitsaMA/releases/latest) |
| **Artel Gorynych** | `Rust` / `Tauri v2` | Git client with commit graph | transfer pending (`qmarow/git-gorynych`) |

---

## Principles

1. **No Paywalled Buttons** — free and open source (`Apache-2.0`).
2. **Local-First & Offline-Ready** — no forced cloud accounts, no telemetry, static `registry.json` feed (no GitHub API rate limits).
3. **Right Tool for the Job** — native Rust/Tauri where startup speed and footprint matter; Java where the JVM ecosystem wins.
4. **Strict Ecosystem Contract** — all repositories follow [ECOSYSTEM_RULES.md](https://github.com/artel-oss/.github/blob/main/ECOSYSTEM_RULES.md) and validate release tags via `validate-release.yml@v1`.

---

## Contributing & Security

- **Contributing:** read [CONTRIBUTING.md](https://github.com/artel-oss/.github/blob/main/CONTRIBUTING.md) and [ECOSYSTEM_RULES.md](https://github.com/artel-oss/.github/blob/main/ECOSYSTEM_RULES.md).
- **Security:** report vulnerabilities privately per [SECURITY.md](https://github.com/artel-oss/.github/blob/main/SECURITY.md).

<details>
<summary><b>🇷🇺 Коротко на русском</b></summary>

**Artel OSS** — бесплатные open-source инструменты для разработки и работы с БД (`Apache-2.0`, без подписок, телеметрии и обязательного облака).

- Ставьте и обновляйте всё через **[Artel Launcher](https://github.com/artel-oss/artel-launcher/releases/latest)** (`Windows x64`, `Linux x64`).
- Для закрытых корп-сетей поддерживается экспорт офлайн-зеркала (`registry.json` + архивы + SHA-256 + `launcher/latest.json`) и работа через внутренний HTTP или локальную/SMB-папку.
- Единые правила для всех репозиториев и ИИ-агентов: [ECOSYSTEM_RULES.md](https://github.com/artel-oss/.github/blob/main/ECOSYSTEM_RULES.md).

</details>
