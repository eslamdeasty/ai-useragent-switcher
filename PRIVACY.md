# Privacy Policy — AI User-Agent Switcher

We do not collect, transmit, sell, or share any personal data.

**Data handled by the extension**
- Stores two settings using `chrome.storage.sync`: `enabled` (boolean) and `uaString` (string).
- Modifies the outgoing HTTP `User-Agent` request header to simulate AI crawlers.

**No personal/sensitive data**
- Does not access page content, cookies, credentials, browsing history, or personal information.
- No analytics, no tracking, no remote servers.

**Permissions justification**
- `webRequest` & `webRequestBlocking` — needed to intercept and modify the `User-Agent` request header.
- `storage` — needed to persist your settings (enabled state and selected UA).
- `host_permissions` — used to allow testing on sites of your choice (can be scoped to specific domains in source).

**Contact / Support**
- Open an issue in this repository.
