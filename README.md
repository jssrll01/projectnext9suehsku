# Project Next

A directory of web essential services for developers: hosting, databases, auth, storage, payments, CDN, email, monitoring, frameworks, UI, AI and tooling. Server-rack themed, mobile first, installable and offline capable.

## Features

- Instant search across name, slug, category and URL, "/" shortcut, recent searches, suggestions
- Category chips (multi-select), tag and status filters, five sort modes, grid and list views
- Alphabet index scrubber, category quick-jump, pinned categories, random service picker
- Saved services with collections, undo after destructive actions
- Stacks: reorder with drag handle or keyboard, notes, launch date, JSON import and export, Markdown export, print view
- Compare up to 3 services side by side
- Per-service notes, custom tags, status (to-try, using, avoid) shown as LEDs, broken-link flags
- Command palette (Ctrl+K), onboarding, changelog, about page with stats
- Backup, restore and reset of all local data
- Installable PWA with update prompt and offline fallback
- Settings: theme, accent, density, corner style, font size, defaults, motion, haptics, toast position, LEDs, vents, mono labels, URL and category visibility

## Scripts

- npm run dev
- npm run build
- npm run preview

## Structure

- src/pages, src/components, src/hooks, src/store, src/lib, src/styles, src/data/next.json
- public: icons, manifest assets, _headers, _redirects

## Customization

All design tokens (spacing, radius, shadow, colors) are CSS variables in src/styles/tokens.css. Settings write data attributes on the root element that switch token sets.

## Protection disclaimer

src/lib/lockdown.js disables the context menu, text selection, drag, zoom gestures and common devtools shortcuts. This deters casual use but cannot truly prevent inspection.

## Deployment (Cloudflare Pages)

Build command: npm run build. Output directory: dist. Set NODE_VERSION=20. Production branch: main.
