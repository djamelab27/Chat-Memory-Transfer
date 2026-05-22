(() => {
  if (window.__CMT_AUTO_IMPORT_LOADED__) return;
  window.__CMT_AUTO_IMPORT_LOADED__ = true;

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  function isTransferPage() {
    const url = new URL(location.href);
    return url.searchParams.get("cmt_transfer") === "1";
  }

  function setNativeValue(element, value) {
    const proto = Object.getPrototypeOf(element);
    const descriptor = Object.getOwnPropertyDescriptor(proto, "value");
    if (descriptor?.set) {
      descriptor.set.call(element, value);
    } else {
      element.value = value;
    }
    element.dispatchEvent(new Event("input", { bubbles: true }));
    element.dispatchEvent(new Event("change", { bubbles: true }));
  }

  async function putTextIntoContentEditable(el, text) {
    el.focus();

    try {
      const clipboardData = new DataTransfer();
      clipboardData.setData("text/plain", text);
      const pasteEvent = new ClipboardEvent("paste", {
        bubbles: true,
        cancelable: true,
        clipboardData
      });
      el.dispatchEvent(pasteEvent);
      await sleep(250);

      if ((el.innerText || el.textContent || "").trim().length > 0) return true;
    } catch (e) {}

    try {
      document.execCommand("selectAll", false, null);
      document.execCommand("insertText", false, text);
      await sleep(250);
      if ((el.innerText || el.textContent || "").trim().length > 0) return true;
    } catch (e) {}

    el.textContent = text;
    el.dispatchEvent(new InputEvent("input", {
      bubbles: true,
      cancelable: true,
      inputType: "insertText",
      data: text
    }));
    await sleep(250);
    return true;
  }

  function findComposer() {
    return (
      document.querySelector('[data-testid="prompt-textarea"]') ||
      document.querySelector('textarea[data-id="root"]') ||
      document.querySelector("textarea") ||
      document.querySelector('div[contenteditable="true"][role="textbox"]') ||
      document.querySelector('div[contenteditable="true"]')
    );
  }

  function findSendButton() {
    const candidates = [
      '[data-testid="send-button"]',
      'button[aria-label="Send prompt"]',
      'button[aria-label="Send message"]',
      'button[aria-label*="Send"]',
      'button[type="submit"]'
    ];

    for (const selector of candidates) {
      const btn = document.querySelector(selector);
      if (btn) return btn;
    }

    const buttons = Array.from(document.querySelectorAll("button"));
    return buttons.find((btn) => {
      const label = (btn.getAttribute("aria-label") || btn.textContent || "").toLowerCase();
      return label.includes("send") || label.includes("submit");
    }) || null;
  }

  async function waitForComposer() {
    for (let i = 0; i < 80; i++) {
      const composer = findComposer();
      if (composer) return composer;
      await sleep(250);
    }
    return null;
  }

  async function insertPrompt(prompt) {
    const composer = await waitForComposer();
    if (!composer) return { ok: false, reason: "Composer not found" };

    composer.focus();

    if (composer.tagName === "TEXTAREA" || composer.tagName === "INPUT") {
      setNativeValue(composer, prompt);
    } else {
      await putTextIntoContentEditable(composer, prompt);
    }

    await sleep(600);
    return { ok: true, composer };
  }

  async function pressSend(composer) {
    for (let i = 0; i < 30; i++) {
      const btn = findSendButton();
      if (btn && !btn.disabled && btn.getAttribute("aria-disabled") !== "true") {
        btn.click();
        return true;
      }
      await sleep(250);
    }

    composer.focus();
    composer.dispatchEvent(new KeyboardEvent("keydown", {
      key: "Enter",
      code: "Enter",
      which: 13,
      keyCode: 13,
      bubbles: true,
      cancelable: true
    }));
    composer.dispatchEvent(new KeyboardEvent("keyup", {
      key: "Enter",
      code: "Enter",
      which: 13,
      keyCode: 13,
      bubbles: true,
      cancelable: true
    }));

    return true;
  }

  async function showToast(text) {
    const toast = document.createElement("div");
    toast.textContent = text;
    toast.style.cssText = [
      "position:fixed",
      "right:18px",
      "bottom:18px",
      "z-index:2147483647",
      "background:#0f172a",
      "color:#f8fafc",
      "border:1px solid rgba(148,163,184,.35)",
      "box-shadow:0 18px 45px rgba(0,0,0,.35)",
      "padding:12px 14px",
      "border-radius:14px",
      "font:13px -apple-system,BlinkMacSystemFont,Segoe UI,Arial,sans-serif"
    ].join(";");
    document.documentElement.appendChild(toast);
    setTimeout(() => toast.remove(), 3600);
  }

  async function run() {
    if (!isTransferPage()) return;

    const { cmtPendingTransfer } = await chrome.storage.local.get("cmtPendingTransfer");
    const transfer = cmtPendingTransfer;

    if (!transfer?.prompt) {
      await showToast("Chat Memory Transfer: no pending transfer found.");
      return;
    }

    const age = Date.now() - (transfer.createdAt || 0);
    if (age > 10 * 60 * 1000) {
      await chrome.storage.local.remove("cmtPendingTransfer");
      await showToast("Chat Memory Transfer: transfer expired.");
      return;
    }

    await showToast("Importing previous chat context...");

    const inserted = await insertPrompt(transfer.prompt);
    if (!inserted.ok) {
      await showToast("Could not find the ChatGPT message box. Click Copy context and paste manually.");
      return;
    }

    if (transfer.autoSend) {
      await sleep(700);
      await pressSend(inserted.composer);
    }

    await chrome.storage.local.remove("cmtPendingTransfer");

    try {
      const clean = location.origin + location.pathname;
      history.replaceState({}, "", clean);
    } catch (e) {}
  }

  run();
})();
