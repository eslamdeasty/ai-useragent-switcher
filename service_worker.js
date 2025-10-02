// service_worker.js

const DEFAULT = { enabled: false, uaString: "" };
let onBeforeSendHandler = null;

function getStoredConfig() {
  return new Promise((resolve) => chrome.storage.sync.get(DEFAULT, resolve));
}

function setListener(enabled, uaString) {
  // Remove old listener if present
  if (onBeforeSendHandler) {
    try {
      chrome.webRequest.onBeforeSendHeaders.removeListener(onBeforeSendHandler);
    } catch (e) {/* ignore */}
    onBeforeSendHandler = null;
  }

  // Nothing to do if disabled or UA not set
  if (!enabled || !uaString) return;

  onBeforeSendHandler = function (details) {
    const headers = details.requestHeaders || [];
    let found = false;

    for (const h of headers) {
      if (h.name.toLowerCase() === "user-agent") {
        h.value = uaString;
        found = true;
        break;
      }
    }
    if (!found) headers.push({ name: "User-Agent", value: uaString });

    return { requestHeaders: headers };
  };

  chrome.webRequest.onBeforeSendHeaders.addListener(
    onBeforeSendHandler,
    { urls: ["<all_urls>"] },
    ["blocking", "requestHeaders"]
  );
}

// Apply current config on install/startup
chrome.runtime.onInstalled.addListener(async () => {
  const cfg = await getStoredConfig();
  setListener(cfg.enabled, cfg.uaString);
});

getStoredConfig().then((cfg) => setListener(cfg.enabled, cfg.uaString));

// React to popup changes
chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== "sync") return;
  getStoredConfig().then((cfg) => {
    const enabled = changes.enabled ? changes.enabled.newValue : cfg.enabled;
    const uaString = changes.uaString ? changes.uaString.newValue : cfg.uaString;
    setListener(enabled, uaString);
  });
});
