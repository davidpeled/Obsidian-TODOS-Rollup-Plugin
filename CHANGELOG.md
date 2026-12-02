# Changelog

All notable changes to this project are documented here. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project follows [Semantic Versioning](https://semver.org/).

## [Unreleased]

- Security: updates `ws` (dev, via `happy-dom`) to fix GHSA-37g9-w4hg-h9qr, a memory exhaustion DoS. Test tooling only; the shipped plugin never included it.
- CI: adds `.github/dependabot.yml` for weekly npm and monthly GitHub Actions updates (#10).

## [1.0.5] - 2026-12-01

- Security: updates the demo's `vite` dev dependency from 8.3.6 to 8.4.0, fixing CVE-2026-140097 (GHSA-p4f5-76q4-ffq7), a remote code execution in the Vite development server (affected 8.3.0 to 8.3.6). The shipped plugin never included Vite; only the local browser demo (`npm start`) used it.
- Version bump to 1.0.5.
- Docs: the changelog now covers every release, with dates and links to the pull requests, including the missing 1.0.3 entry.
- CI: new `npm run check:changelog` step fails when `CHANGELOG.md` has no entry for the version in `manifest.json`, so a version bump can't merge without its notes.

## [1.0.4] - 2026-11-30

- CI: new Security workflow (npm audit, PR dependency review, CodeQL for TypeScript and GitHub Actions), also run weekly ([#6]).
- `versions.json` gains the missing 1.0.3 entry, and the release workflow now fails when the release version is missing from it ([#5]).
- Version bump to 1.0.4 ([#7]).

## [1.0.3] - 2026-11-11

- Fixes the warnings from Obsidian's plugin checks: settings-tab handling moves into the domain (one place parses and sanitizes each editable setting), and styles are tidied ([#3]).
- Version bump in `package.json` ([#4]).

## [1.0.2] - 2026-11-09

- Settings tab no longer reads `Plugin.settings`, which exists only in Obsidian 1.13.0 and newer ([#2]).

## [1.0.1] - 2026-11-09

- Stop using `workspace.revealLeaf`, which needs a newer Obsidian than the declared `minAppVersion` ([#1]).

## [1.0.0] - 2026-11-09

- Initial release: every todo in your vault on one page, grouped by note and ordered by last update, with filtering, search and checking off in place. Works on desktop and mobile.

[Unreleased]: https://github.com/davidpeled/Obsidian-TODOS-Rollup-Plugin/compare/1.0.5...HEAD
[1.0.5]: https://github.com/davidpeled/Obsidian-TODOS-Rollup-Plugin/releases/tag/1.0.5
[1.0.4]: https://github.com/davidpeled/Obsidian-TODOS-Rollup-Plugin/releases/tag/1.0.4
[1.0.3]: https://github.com/davidpeled/Obsidian-TODOS-Rollup-Plugin/releases/tag/1.0.3
[1.0.2]: https://github.com/davidpeled/Obsidian-TODOS-Rollup-Plugin/releases/tag/1.0.2
[1.0.1]: https://github.com/davidpeled/Obsidian-TODOS-Rollup-Plugin/releases/tag/1.0.1
[1.0.0]: https://github.com/davidpeled/Obsidian-TODOS-Rollup-Plugin/releases/tag/1.0.0
[#1]: https://github.com/davidpeled/Obsidian-TODOS-Rollup-Plugin/pull/1
[#2]: https://github.com/davidpeled/Obsidian-TODOS-Rollup-Plugin/pull/2
[#3]: https://github.com/davidpeled/Obsidian-TODOS-Rollup-Plugin/pull/3
[#4]: https://github.com/davidpeled/Obsidian-TODOS-Rollup-Plugin/pull/4
[#5]: https://github.com/davidpeled/Obsidian-TODOS-Rollup-Plugin/pull/5
[#6]: https://github.com/davidpeled/Obsidian-TODOS-Rollup-Plugin/pull/6
[#7]: https://github.com/davidpeled/Obsidian-TODOS-Rollup-Plugin/pull/7
