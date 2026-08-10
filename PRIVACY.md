# Privacy Policy for Chat Memory Transfer

Last updated: August 10, 2026

Chat Memory Transfer works locally in Chrome. It has no developer-operated server, account system, analytics, advertising, tracking, or data sale.

## Data the extension handles

When the user opens the extension on ChatGPT and requests a transfer, the extension reads the visible roles and text of that conversation. It turns those messages into a continuation prompt. The prompt is either copied to the clipboard or kept temporarily in `chrome.storage.local` while a new ChatGPT tab opens. A pending transfer expires after ten minutes and is deleted after insertion.

The extension also stores the user's transfer choices locally. It does not read a conversation until the user opens the popup and invokes the transfer feature.

## Data sharing

Chat Memory Transfer does not send conversation data to the developer or any third party. If the user chooses to insert or send the generated prompt in ChatGPT, that content is provided to ChatGPT as an explicit part of the user-facing transfer action and is then handled under ChatGPT's own terms and privacy policy.

## Permissions

- `activeTab` and `scripting`: read the currently open ChatGPT conversation after the user clicks the extension.
- `storage`: hold a pending transfer locally for up to ten minutes and remember transfer choices.
- `clipboardWrite`: copy the generated continuation prompt when requested.
- Access to `chatgpt.com` and `chat.openai.com`: insert the pending prompt into the new ChatGPT conversation.

## Retention and control

Pending conversation text is removed after insertion or after it expires. The user can clear extension storage at any time by removing the extension or clearing its site data in Chrome.

## Limited use

The use of information received from Chrome APIs complies with the Chrome Web Store User Data Policy, including the Limited Use requirements. Data is used only to provide the conversation-transfer feature, is not used for advertising or profiling, and is not sold.

## Contact

Questions can be opened as an issue at https://github.com/djamelab27/Chat-Memory-Transfer/issues.
