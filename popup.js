// popup.js

const uaList = [
  { name: "GPTBot (OpenAI)", ua: "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GPTBot/1.0; +https://openai.com/gptbot)" },
  { name: "PerplexityBot", ua: "PerplexityBot/1.0 (+https://www.perplexity.ai/bot)" },
  { name: "CCBot (Common Crawl)", ua: "CCBot/2.0 (+https://commoncrawl.org/ccbot.html)" },
  { name: "ClaudeBot (Anthropic)", ua: "ClaudeBot/1.0 (+https://www.anthropic.com/claudebot)" },
  { name: "Cohere-AIbot", ua: "Mozilla/5.0 (compatible; Cohere-AIbot/1.0; +https://cohere.com/bot)" },
  { name: "YouBot (You.com)", ua: "YouBot/1.0 (+https://you.com/bot)" },
  { name: "Googlebot (test)", ua: "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)" },
  { name: "Chrome (desktop)", ua: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36" },
  { name: "Firefox (desktop)", ua: "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:116.0) Gecko/20100101 Firefox/116.0" }
];

const uaSelect = document.getElementById("uaSelect");
const enabledCheckbox = document.getElementById("enabled");
const saveBtn = document.getElementById("saveBtn");
const statusBtn = document.getElementById("statusBtn");
const statusEl = document.getElementById("status");

function populateList() {
  uaList.forEach(item => {
    const opt = document.createElement("option");
    opt.value = item.ua;
    opt.textContent = item.name;
    uaSelect.appendChild(opt);
  });
}

function showStatus(text) {
  statusEl.textContent = text;
  setTimeout(() => { statusEl.textContent = ""; }, 4000);
}

populateList();

// Load saved settings
chrome.storage.sync.get({ enabled: false, uaString: "" }, (cfg) => {
  enabledCheckbox.checked = cfg.enabled;
  if (cfg.uaString) {
    const found = Array.from(uaSelect.options).find(o => o.value === cfg.uaString);
    if (found) uaSelect.value = cfg.uaString;
    else {
      const opt = document.createElement("option");
      opt.value = cfg.uaString;
      opt.textContent = "Custom UA (saved)";
      uaSelect.appendChild(opt);
      uaSelect.value = cfg.uaString;
    }
  }
});

saveBtn.addEventListener("click", () => {
  const ua = uaSelect.value;
  const enabled = enabledCheckbox.checked;
  chrome.storage.sync.set({ uaString: ua, enabled }, () => {
    showStatus("Saved. The header will apply to new requests.");
  });
});

statusBtn.addEventListener("click", () => {
  chrome.storage.sync.get({ enabled: false, uaString: "" }, (cfg) => {
    showStatus(`Enabled: ${cfg.enabled ? "Yes" : "No"} — UA: ${cfg.uaString || "(none)"}`);
  });
});
