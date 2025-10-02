# AI User-Agent Switcher (Chrome MV3)

Simulate AI crawler User-Agents (GPTBot, PerplexityBot, CCBot, ClaudeBot…) and test server responses.

## Features
- Popup UI to pick an AI User-Agent (GPTBot, PerplexityBot, CCBot, ClaudeBot, Cohere-AIbot, YouBot) or browser UA.
- Toggle simulation on/off, settings persisted with `chrome.storage.sync`.
- Modifies the **HTTP request header** `User-Agent` only (no content scripts).
- Manifest V3 using `webRequest` + `webRequestBlocking`.

## Install (Load Unpacked)
1) Go to `chrome://extensions/` and enable **Developer mode**.
2) Click **Load unpacked** and select the `extension/` folder.

## Verify
1) Open DevTools → **Network** and reload a page.
2) Inspect any request → **Headers** → **Request Headers** → User-Agent should match your selected AI UA.
3) Note: `navigator.userAgent` (in JS) remains the real browser UA—this is by design.

## Permissions
- `webRequest`, `webRequestBlocking`: modify outgoing request headers.
- `storage`: persist the chosen UA and the enabled flag.
- `host_permissions`: `<all_urls>` (you can scope to domains in `manifest.json`).

## Privacy
- No data collection, no analytics, no remote code.
- The extension stores only: `{ enabled: boolean, uaString: string }` via `chrome.storage.sync`.

## Scope to Domains (optional)
- Edit `manifest.json` → replace `<all_urls>` in `host_permissions` with specific domains.
- Update `service_worker.js` listener filter to the same domains.

## Support
Open an issue with target URL (if public), chosen UA, and a screenshot of the Network request headers.

## License
MIT
