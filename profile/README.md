<div align="center">
  # ⚒️ ARTEL OSS
  ### **Enterprise-Grade Tools. Zero Subscriptions.**

  [![License](https://img.shields.io/badge/License-Apache_2.0-e63946?style=for-the-badge)](https://github.com/artel-oss/.github/blob/main/ECOSYSTEM_RULES.md)
  [![Paywalls](https://img.shields.io/badge/Subscriptions-Zero-ffb703?style=for-the-badge)](#)
  [![Telemetry](https://img.shields.io/badge/Telemetry-None-2a9d8f?style=for-the-badge)](#)
</div>

---

## 📦 Install Everything in One Place

Download **[Artel Launcher](https://github.com/artel-oss/artel-launcher/releases/latest)** — one desktop app to install, update, roll back, start, and stop all Artel tools.

- Works **online** via a single static `registry.json` feed (no GitHub API rate limits).
- Works **offline / behind corporate proxies**: export a self-contained mirror folder (with SHA-256 digests and signed launcher updates) and point **Settings → Sources** at your internal HTTP server or local/SMB share.
- Launcher self-updates are verified with **Ed25519** signatures via `tauri-plugin-updater`.

---

## 🛠️ Artel Arsenal

| Project | Stack | Purpose | Links |
| :--- | :--- | :--- | :--- |
| **Artel Launcher** | `Rust` / `Tauri v2` | Unified launcher, offline mirror & signed auto-updater | [Repo](https://github.com/artel-oss/artel-launcher) · [Releases](https://github.com/artel-oss/artel-launcher/releases/latest) |
| **Artel VodianoyBase** | `Java 17` / `Spring` / `UI` | Git-like version control for PostgreSQL schemas (`_pgvc`, graph, diffs, offline bundles) | [Repo](https://github.com/artel-oss/VodianoyBase) · [Releases](https://github.com/artel-oss/VodianoyBase/releases/latest) |
| **Artel TsarevnaCache** | `Java` | Hazelcast cluster & memory inspector | [Repo](https://github.com/artel-oss/TsarevnaCache) · [Releases](https://github.com/artel-oss/TsarevnaCache/releases/latest) |
| **Artel PoludnitsaMA** | `Java` | JVM memory & leak inspector | [Repo](https://github.com/artel-oss/PoludnitsaMA) · [Releases](https://github.com/artel-oss/PoludnitsaMA/releases/latest) |
| **Artel Gorynych** | `Rust` / `Tauri` | Git client with commit graph *(migration planned)* | *Planned* |

---

## 📜 Principles

1. **No Paywalled Buttons** — free and open source (`Apache-2.0`).
2. **Local-First & Offline-Ready** — no forced cloud accounts, no telemetry, corporate mirror support.
3. **Right Tool for the Job** — native Rust/Tauri where footprint and startup speed matter, self-contained JVM bundles where the Java ecosystem wins.
4. **Strict Ecosystem Contract** — all repos follow [ECOSYSTEM_RULES.md](https://github.com/artel-oss/.github/blob/main/ECOSYSTEM_RULES.md) and validate releases via `validate-release.yml@v1`.

<details>
<summary><b>🇷🇺 Коротко на русском</b></summary>

**Artel OSS** — набор бесплатных open-source инструментов для разработки и работы с БД (`Apache-2.0`, без подписок, телеметрии и обязательного облака).

- Скачивайте и обновляйте все инструменты через **[Artel Launcher](https://github.com/artel-oss/artel-launcher/releases/latest)**.
- Поддерживаются закрытые корп-сети: экспорт офлайн-зеркала (`registry.json` + архивы + SHA-256 + `launcher/latest.json`) и работа через внутренний HTTP или локальную/SMB-папку.
- Единые правила для всех репозиториев и ИИ-агентов: [ECOSYSTEM_RULES.md](https://github.com/artel-oss/.github/blob/main/ECOSYSTEM_RULES.md).

</details>
