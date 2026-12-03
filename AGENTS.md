# Manager Fotbal

Manager Fotbal is a Romanian offline-first football management PWA. Use the current `main` as the base and reuse `codex/test-environment` for one focused PR per issue. Record the base commit, tests actually run and any outstanding acceptance checks.

- Keep permanent asset paths and existing entry aliases. When changing a release ID, update both active HTML pages, their asset URLs, the manifest icon URLs and the changelog. Regenerate the service worker inventory with `npm run pwa:generate`.
- Preserve `index1.0.html`, save keys, IDs, player progress, legacy careers and Google OAuth, Drive and analytics configuration. Use synthetic data for tests. Keep local saving independent of cloud services and preserve divergent cloud copies.
- Keep sporting mechanics and playable associations free. PRO covers customization. Keep the Romanian UI and offline play. Document sources and licences for real locality names and identify provisional entries.
- Document each patch in [CHANGELOG.md](CHANGELOG.md) with its player-facing changes, tests and remaining limits. Record the date, build, commit and deployment link after production verification.
- Run the checks in [docs/development.md](docs/development.md). Report exact scope, seed, results and limits. Browser automation and simulated storage do not verify real Google Drive or PWA installation on a phone.
- The owner approves merges, deployment, tags and repository settings. Keep CI checks independent of GitHub Pages deployment.
