# Contributing to Artel OSS

Thank you for helping improve Artel OSS tools.

## Workflow (GitFlow)
1. Branch from `develop`: `feature/*`, `fix/*`, `docs/*`, `refactor/*`, `test/*`, or `chore/*`.
2. Use Conventional Commits (subject <= 72 chars): `type(scope): Description`.
3. Keep changes focused and verify builds/tests locally before opening a Pull Request.
4. Do not push directly to `main` or `develop`.

## Ecosystem Rules
All repositories follow [ECOSYSTEM_RULES.md](ECOSYSTEM_RULES.md):
- Strict SemVer tags (`vX.Y.Z`).
- Release notes on every release.
- Apache-2.0 license (`LICENSE`) and attribution (`NOTICE`).
- SHA-256 checksums for release artifacts (`*.sha256` or `SHA256SUMS`).

## AI Coding Agents
Each repository may include an `AGENTS.md` pointing to `ECOSYSTEM_RULES.md` and listing repository-specific build/test commands.
