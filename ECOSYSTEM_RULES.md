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

## 6. Хранение настроек, логов и кэша (кроссплатформенно)
- **Запрещено** писать настройки, логи, кэши, БД и временные файлы рядом с бинарником/exe (папка установки `apps/<id>/<version>/` пересоздаётся при обновлении и откате).
- **Запрещено** хранить настройки в `%TEMP%` / `/tmp` (ОС чистит их).
- Используй стандартные каталоги ОС (в Java — `System.getProperty("os.name")` + `XDG_*` / `LOCALAPPDATA`, в Rust — `dirs`, в .NET — `Environment.SpecialFolder`):

| Тип данных | Windows | Linux (XDG) | macOS |
|---|---|---|---|
| **Настройки / конфиги** | `%LOCALAPPDATA%\Artel\<App>\` *(или `%APPDATA%\Artel\<App>\` только для мелких < 1 МБ доменных настроек)* | `${XDG_CONFIG_HOME:-~/.config}/artel/<id>/` | `~/Library/Application Support/Artel/<App>/` |
| **Данные / БД (SQLite)** | `%LOCALAPPDATA%\Artel\<App>\data\` | `${XDG_DATA_HOME:-~/.local/share}/artel/<id>/` | `~/Library/Application Support/Artel/<App>/data/` |
| **Логи** (с ротацией) | `%LOCALAPPDATA%\Artel\<App>\logs\` | `${XDG_STATE_HOME:-~/.local/state}/artel/<id>/logs/` | `~/Library/Logs/Artel/<App>/` |
| **Кэш** | `%LOCALAPPDATA%\Artel\<App>\cache\` | `${XDG_CACHE_HOME:-~/.cache}/artel/<id>/` | `~/Library/Caches/Artel/<App>/` |

- **Запрещено** хранить пароли, токены и секреты открытым текстом в JSON/конфиг-файлах. Использовать системное хранилище секретов:
  - **Windows:** Credential Manager или DPAPI (`CryptProtectData`).
  - **macOS:** Keychain.
  - **Linux:** Secret Service (GNOME Keyring / KWallet).
- Временная поддержка старых версий (пока приложение ещё пишет рядом с exe): перечислить файлы в `preserve_files` в `registry.json` / `artel-manifest.json` — лаунчер скопирует их при обновлении.

## 7. Как подключить в новом проекте
1. Добавь короткий `AGENTS.md` / `CLAUDE.md` со ссылкой на этот файл.
2. Подключи проверку в CI:
   ```yaml
   uses: artel-oss/.github/.github/workflows/validate-release.yml@v1
   ```
3. Добавь проект в `artel-oss/.github/registry/apps.json`.
