# Chat Memory Transfer

Sometimes I use Temporary Chat for quick questions or experiments. The problem is that temporary chats don't persist and can't be referenced in future conversations. Occasionally, a discussion turns out to be much more interesting or useful than expected, and I want to keep building on it. This extension transfers a temporary ChatGPT conversation into a persistent chat, allowing ChatGPT to retain and use that context in future conversations.

## Features

- Detects ChatGPT messages
- Copies the conversation into a clean continuation prompt
- Opens a new ChatGPT chat
- Automatically pastes the context
- Optionally presses send automatically
- Local-only: no server, no tracking, no data collection

## Test

1. Go to `chrome://extensions`
2. Enable Developer Mode
3. Click `Load unpacked`
4. Select this folder
5. Open a  temporary ChatGPT conversation
6. Click the extension
7. Click `Transfer this chat`

## Notes

If ChatGPT changes its interface, the fallback is `Copy context only`, then paste manually.
