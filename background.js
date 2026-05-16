chrome.tabs.onCreated.addListener(async (tab) => {
  try {
    const win = await chrome.windows.get(tab.windowId, { populate: true });
    if (win.tabs.length <= 1) return;
    await chrome.windows.create({ tabId: tab.id, focused: true });
  } catch (e) {
    console.warn("Splay:", e);
  }
});
