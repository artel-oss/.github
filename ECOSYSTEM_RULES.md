# Artel OSS Ecosystem Rules (v1)

Обязательный контракт для всех репозиториев `artel-oss` (и для работающих в них ИИ-агентов).

## 1. Именование
- Отображаемое имя продукта (`name`, UI, README, Releases): префикс **`Artel `** (`Artel Launcher`, `Artel VodianoyBase`, `Artel TsarevnaCache`, `Artel PoludnitsaMA`, `Artel Gorynych`).
- `id` в `registry.json`: `kebab-case` (`vodianoy-base`, `tsarevna-cache`, `poludnitsa-ma`).
- Теги релизов: строгий SemVer `vX.Y.Z` (опционально prerelease `vX.Y.Z-alpha.1`). Теги вида `5` или `release-1` **запрещены**.

## 2. Артефакты релиза
- Имена файлов: `<id>-<version>-<os>-<arch>.<zip|tar.gz>` (либо `<id>-<version>.jar` для универсального JVM).
- Обязательные companion-файлы:
  - `*.sha256` на каждый архив (или `SHA256SUMS`).
  - `artel-manifest.json` (шаблон: `artel-oss/artel-launcher/templates/artel-manifest.example.json`).
- Для Java desktop-приложений: предпочтителен self-contained `jlink`/`jpackage` bundle на каждую ОС.

## 3. Описание релиза (Release Notes)
- Каждый тег/релиз должен иметь осмысленное описание изменений (`generateReleaseNotes: true` или текст из `CHANGELOG.md`). Пустые релизы запрещены.

## 4. Лицензия и атрибуция
- Единая лицензия: **Apache License 2.0** (`LICENSE`).
- Обязательный `NOTICE` со строкой `Copyright 2026 Artel OSS (https://github.com/artel-oss)`.

## 5. GitFlow
- Рабочие ветки отводятся от `develop`: `feature/*`, `fix/*`, `docs/*`, `refactor/*`, `test/*`, `chore/*`.
- Слияние в `develop` — только через `merge --no-ff` (или PR) **после проверки и одобрения**.
- Релизы идут через `release/vX.Y.Z` → `merge --no-ff` в `main` (+ тег) и обратно в `develop`.
- Формат коммита: `тип(область): Описание` (до 72 символов).

## 6. Как подключить в новом проекте
1. Добавь короткий `AGENTS.md` / `CLAUDE.md` со ссылкой на этот файл.
2. Подключи проверку в CI:
   ```yaml
   uses: artel-oss/.github/.github/workflows/validate-release.yml@main
   ```
3. Добавь проект в `artel-oss/.github/registry/apps.json`.
