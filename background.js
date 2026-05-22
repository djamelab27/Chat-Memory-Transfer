chrome.runtime.onInstalled.addListener(() => {
  console.log("Chat Memory Transfer installed");
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message?.type !== "CMT_OPEN_NEW_CHAT") return;

  chrome.tabs.create({ url: "https://chatgpt.com/?cmt_transfer=1" }, (tab) => {
    sendResponse({ ok: true, tabId: tab?.id });
  });

  return true;
});
