# Pocket Rocket Reader

[Open the read-only app](https://tristanmarkmulles-creator.github.io/pocket-rocket-editor/). This independent, noncommercial adaptation uses [Moonlighter’s Pocket Rocket](https://github.com/Zoltrak-web/pocket-rocket) content and icons. Content licensed under CC BY-NC-SA 4.0. See LICENSE. Clinical information is unverified. Check it independently before use.

Install from Safari with Share → Add to Home Screen or use Install app in Chrome. Open online and wait for Ready offline. External websites need internet. Reopen online to load published updates. If an update arrives while using the app, select New edition to reload when convenient.

Earlier local drafts remain separate from published content. Download previous local drafts from the original browser profile before clearing its storage.

## Publishing

Only GitHub users with repository write permissions can publish to main. Review and replace the root content.json with the complete set of revised topics. Commit only the JSON file. Never include patient information. The reader loads this file on startup and keeps a local copy for offline use. An empty changes object restores the original topics. Previous commits can be restored via GitHub.

For app shell changes increment the cache version in sw.js and offState in index.html. Close all app windows and reopen to activate a waiting update.
