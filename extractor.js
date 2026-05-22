(() => {
  function cleanText(text) {
    return String(text || "")
      .replace(/\u00a0/g, " ")
      .replace(/[ \t]+\n/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  function isChatGPTPage() {
    return location.hostname.includes("chatgpt.com") || location.hostname.includes("chat.openai.com");
  }

  function collectMessages() {
    const selectors = [
      "[data-message-author-role]",
      "[data-testid^='conversation-turn-'] [data-message-author-role]"
    ];

    let nodes = [];
    for (const selector of selectors) {
      nodes = Array.from(document.querySelectorAll(selector));
      if (nodes.length) break;
    }

    const messages = [];
    const seen = new Set();

    for (const node of nodes) {
      const role = node.getAttribute("data-message-author-role") || "unknown";
      let content = cleanText(node.innerText || node.textContent);

      if (!content) continue;

      const key = role + "::" + content.slice(0, 500);
      if (seen.has(key)) continue;
      seen.add(key);

      messages.push({ role, content });
    }

    return messages;
  }

  const messages = collectMessages();

  return {
    ok: isChatGPTPage(),
    url: location.href,
    title: cleanText(document.title || "ChatGPT conversation"),
    messageCount: messages.length,
    messages
  };
})();
