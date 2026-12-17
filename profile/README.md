<div align="center">
  <!-- Замени ссылку ниже на прямую ссылку на загруженный логотип или положи logo.png рядом в репу .github -->
  <img src="https://github.com/artel-oss/.github/raw/main/profile/logo.png" alt="Artel OSS Banner" width="380" />

  # ⚒️ ARTEL OSS
  ### **Enterprise-Grade Tools. Stripped of Enterprise Greed.**
  
  [![Built with Rust](https://img.shields.io/badge/Built_with-Rust-dca282?style=for-the-badge&logo=rust&logoColor=white)](https://www.rust-lang.org/)
  [![License](https://img.shields.io/badge/License-100%25_Open_Source-e63946?style=for-the-badge)](#)
  [![Paywalls](https://img.shields.io/badge/Subscriptions-Zero-ffb703?style=for-the-badge)](#)
  [![Telemetry](https://img.shields.io/badge/Telemetry-None-2a9d8f?style=for-the-badge)](#)
</div>

---

## 📜 The Artel Manifesto

Historically, an **Artel (Артель)** was a free guild of independent craftsmen working as equals — without feudal lords, corporate middlemen, or tribute.

Modern software engineering has been hijacked by rent-seekers. Essential developer tools — Git clients, database managers, schema migration runners, and design canvases — are locked behind bloated Electron wrappers, forced cloud logins, artificial feature gates, and **$20–$100/month per-seat subscriptions**. 

**We reject the SaaS tax on foundational tools.**

### Our Principles:
1. **🔓 No Paywalled Buttons:** Every feature that proprietary vendors lock behind "Pro", "Teams", or "Enterprise" tiers exists in Artel tools out of the box. Free forever.
2. **🦀 Forged in Rust:** We don't ship 4GB RAM webviews. Our cores are built on native Rust, GPU-accelerated rendering, and zero-cost abstractions.
3. **🏠 Local-First & Sovereign:** Your code, your database credentials, and your design files belong on your machine and in your Git repositories — never held hostage in someone else's cloud.
4. **🐉 Folklore Under the Hood:** While our interfaces are strictly engineered for modern workflows, our internal Rust engines draw their names and spirit from Slavic mythology.

<details>
<summary><b>🇷🇺 Читать Манифест на русском языке (Нажми, чтобы развернуть)</b></summary>
<br>

Исторически **Артель** — это свободное братство мастеров, которые куют дело сообща, без барина, корпоративного оброка и навязанных подписок.

Современная индустрия инструментов разработки больна жадностью. Базовые утилиты, без которых не обходится ни один рабочий день — Git-клиенты, менеджеры БД, системы миграций и графические редакторы — обвешаны пейволами, принудительными облачными аккаунтами, телеметрией и ежемесячной данью за каждую кнопку с пометкой «Enterprise».

**Мы сбиваем эти замки.**

### Принципы Артели:
1. **🔓 Никаких платных тарифов:** Всё, что корпорации прячут за подписками *Pro / Enterprise*, в инструментах Artel открыто по умолчанию и навсегда.
2. **🦀 Выковано на Rust:** Никаких тормозящих оболочек, поедающих гигабайты оперативки. Только нативная скорость, железобетонная типизация и рендеринг на GPU.
3. **🏠 Суверенность и Local-First:** Ваши базы, ключи, схемы и макеты хранятся у вас локально и в вашем Git, а не в чужом облаке.
4. **🐉 Русский дух под капотом:** Снаружи — строгий мировой инженерный стандарт. Внутри — ядра и движки, носящие имена существ из русского фольклора.

</details>

---

## 🛠️ The Artel Arsenal (Ecosystem)

Every tool in the Artel suite is designed to work standalone or interlock seamlessly with the rest of the stack:

| Project | Replaces (Proprietary) | Internal Engine & Mascot | Core Capabilities | Status |
| :--- | :--- | :--- | :--- | :---: |
| **[ArtelGit](#)** | `GitKraken Pro` / `Tower` | 🐉 **`gorynych-core`**<br>*(Змей Горыныч)* | Multi-headed commit graph visualizer, interactive rebase, worktrees & built-in 3-way merge. | 🚧 *In Forge* |
| **[ArtelDB](#)** | `DBeaver Enterprise` / `DataGrip` | 👑 **`koshchey-core`**<br>*(Кощей)* | High-speed SQL/NoSQL client, ER-diagrams, deep data vault inspection & visual query builder. | 🚧 *In Forge* |
| **[ArtelVodianoyBase](#)** | `Liquibase Pro` / `Redgate` | 🏠 **`vodianoy-core`**<br>*(Водяной)* | Guardian of DB structure: visual schema diff, drift detection, instant rollbacks & changeset gen. | 🚧 *In Forge* |
| **[ArtelCanvas](#)** | `Figma` *(Dev Mode & Editor)* | 🔥 **`zhar-render`**<br>*(Жар-птица)* | GPU-powered (`wgpu`/`taffy`) vector & UI design tool. Local-first files stored directly in Git. | 📋 *Planned* |
| **[ArtelDiff](#)** | `Beyond Compare` / `Kaleidoscope` | 🌲 **`leshy-core`**<br>*(Леший)* | Blazing-fast folder, binary, archive, and structured table comparison & merging. | 📋 *Planned* |
| **[ArtelStream](#)** | `Conduktor` / `Offset Explorer` | 🌊 **`vodyanoy-core`**<br>*(Водяной)* | Native desktop GUI for deep message streams: Apache Kafka, RabbitMQ, NATS & Protobuf decoding. | 📋 *Planned* |

---

## 🔗 Ecosystem Synergy

Why build an entire suite instead of isolated tools? Because proprietary tools don't talk to each other without expensive integrations:

* **ArtelDB ↔ ArtelSchema:** Edit a table visually in **ArtelDB**, and **`domovoy-core`** generates a verified migration changeset in one click.
* **ArtelSchema ↔ ArtelGit:** Schema diffs and migrations automatically bind to your active branch in **ArtelGit** (`gorynych-core`).
* **ArtelCanvas ↔ ArtelGit:** UI mockups are stored as clean, diffable local files (`loro` CRDT) — version your designs right next to your code without paying per-seat "Dev Mode" fees.

---

## 🤝 Join the Guild (Contributing)

Artel is built by engineers, for engineers, supercharged by AI-assisted workflows and strict Rust architecture. 
* Star our repositories to help developers find free alternatives.
* Open an Issue to suggest the next overpriced proprietary tool we should forge next.

<div align="center">
  <sub><b>Forged with 🦀 Rust & Folklore by Artel OSS. Zero subscriptions. Forever.</b></sub>
</div>
