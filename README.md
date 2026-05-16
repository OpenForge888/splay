# Splay

Open every new tab as its own window.

A tiny Chromium extension (Brave / Chrome / Edge / Vivaldi) for people who
prefer window-tiling over tab-juggling. No options, no UI — install it and
every new tab gets popped out into its own window.

## Behavior

- New tab via `Cmd+T` / `Ctrl+T` / `+` button / middle-click on link → opens
  in a new window instead of a new tab.
- `Cmd+N` / `Ctrl+N` (new window) → unaffected; window keeps its single tab.
- Tabs you drag back into a window stay there. Splay only acts on creation.

## Install (unpacked, Brave / Chrome)

1. `brave://extensions` (or `chrome://extensions`)
2. Enable **Developer mode** (top-right).
3. Click **Load unpacked**.
4. Select this directory.

That's it. No options page, no toolbar button. To disable, toggle it off on
the extensions page.

## Why

Window-managers (Rectangle, Magnet, yabai, FancyZones) only see windows, not
tabs. If you live in a tiling setup, every tab inside a single Brave window
is invisible to your tiler. Splay flips the default so every browsing
context is a first-class window the tiler can move.

## Manifest V3

Service worker (`background.js`) listens for `tabs.onCreated` and moves
the new tab into a fresh window via `windows.create({ tabId })`. The only
permission requested is `tabs`.

## License

MIT — part of [OpenForge](https://openforge.live).
