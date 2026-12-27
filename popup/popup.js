const toggleEl = document.getElementById("ext-enabled-toggle");

async function initPopup() {
  if (!toggleEl) return;
  try {
    const data = await chrome.storage.local.get({ enabled: true });
    toggleEl.checked = data.enabled !== false;

    toggleEl.addEventListener("change", async () => {
      try {
        await chrome.storage.local.set({ enabled: toggleEl.checked });
      } catch {
        // Ignore storage write error
      }
    });
  } catch {
    // Ignore storage read error
  }
}

void initPopup();
