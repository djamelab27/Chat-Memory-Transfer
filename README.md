# Chat Memory Transfer

A Chrome extension that transfers a ChatGPT conversation into a new persistent chat.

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
5. Open a ChatGPT conversation
6. Click the extension
7. Click `Transfer this chat`

## Notes

If ChatGPT changes its interface, the fallback is `Copy context only`, then paste manually.
