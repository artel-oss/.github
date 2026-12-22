# Security Policy

## Reporting a Vulnerability
Please **do not** open a public issue for security vulnerabilities.

Use GitHub's **Private vulnerability reporting** ("Security" tab -> "Report a vulnerability") on the affected repository under [artel-oss](https://github.com/artel-oss).

Include:
- Affected repository and version/tag.
- Steps to reproduce or proof of concept.
- Potential impact.

## Release Integrity
- **Artel Launcher** self-updates are signed with Ed25519 via `tauri-plugin-updater`.
- Application artifacts installed from offline mirrors are verified against SHA-256 digests in `registry.json`.
- Never commit private signing keys, tokens, or database credentials (`pgvc-environments.json`).
