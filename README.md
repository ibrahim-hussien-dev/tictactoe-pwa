# Tic Tac Toe PWA

A classic two-player Tic Tac Toe game built as a **Progressive Web App** using only HTML, CSS, and vanilla JavaScript — no frameworks, no backend.

---

## Features

- Play Tic Tac Toe (local two-player)
- Offline support — works without internet
- Installable PWA — add to home screen
- Leaderboard that tracks X wins, O wins, and draws
- Custom offline page when network is unavailable
- Custom 404 page for wrong URLs
- Dynamic caching — new requests are saved to cache automatically

---

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Page structure |
| CSS3 | Styling and layout |
| JavaScript (vanilla) | Game logic, routing |
| Service Worker API | Offline support & caching |
| Cache API | Storing files for offline use |
| Web App Manifest | PWA metadata & install config |
| localStorage | Saving leaderboard scores |

---

## PWA Features

### 1. Web App Manifest (`manifest.json`)
Describes the app to the browser: name, icons, theme color, start URL, and display mode (`standalone`). This is what makes the app installable and gives it its icon when added to the home screen.

### 2. Service Worker (`sw.js`)
A background script that intercepts network requests. It has three lifecycle events:
- **install** — Pre-caches all app shell files (HTML, CSS, JS, icons)
- **activate** — Cleans up old caches from previous versions
- **fetch** — Intercepts every network request and decides whether to serve from cache or network

### 3. Offline Support
If the network request fails (user is offline or server unreachable), the service worker returns `offline.html` instead of showing a browser error.

### 4. Install Prompt (Add to Home Screen)
The browser fires a `beforeinstallprompt` event when the app qualifies for installation. We capture it with JavaScript and show a custom "Install App" button. Clicking the button triggers the native install dialog.

### 5. Dynamic Caching (`cache.put()`)
When a request succeeds and is not already in the cache, the service worker stores the response using `cache.put()`. This means newly visited pages are saved for future offline use.

---

## How To Run

1. **Open with Live Server**
   - Open the project folder in VS Code
   - Right-click `index.html` → "Open with Live Server"
   - Or use any local HTTP server (PWAs require HTTP, not `file://`)

2. **Test Install Prompt**
   - Open in Chrome or Edge
   - After a moment, the "📲 Install App" button should appear
   - Click it to install the app on your device or desktop

3. **Test Offline Mode**
   - Open DevTools → Application → Service Workers → tick "Offline"
   - Refresh the page — the offline page should appear for uncached URLs
   - Cached pages (home, game, leaderboard) still load normally

4. **Test Mobile Support**
   - Open on a mobile browser or use DevTools device emulation
   - The layout is mobile-first and responsive

---

## Folder Structure

```
tictactoe-pwa/
│
├── index.html          ← Home / Start page
├── game.html           ← Game board page
├── leaderboard.html    ← Score leaderboard page
├── offline.html        ← Shown when user is offline
├── 404.html            ← Shown for wrong/missing URLs
├── manifest.json       ← PWA manifest (name, icons, colors)
├── sw.js               ← Service Worker (caching + offline)
│
├── css/
│   ├── style.css       ← Shared styles (buttons, cards, layout)
│   ├── game.css        ← Board and cell styles
│   └── leaderboard.css ← Score row styles
│
├── js/
│   ├── app.js          ← Registers the service worker
│   ├── install.js      ← Handles the install prompt button
│   ├── game.js         ← Game logic (turns, winner, localStorage)
│   └── leaderboard.js  ← Reads and displays scores
│
└── icons/
    ├── icon-192.png    ← App icon (192×192)
    └── icon-512.png    ← App icon (512×512)
```

---

## Screenshots

> _Add screenshots here after running the project._

| Home Page | Game Page | Leaderboard | Offline Page |
|---|---|---|---|
| _(screenshot)_ | _(screenshot)_ | _(screenshot)_ | _(screenshot)_ |

---

## Notes

- Scores persist in `localStorage` under the key `tttScores`
- The leaderboard "Reset Scores" button clears all stored data
- The service worker uses a **cache-first** strategy for known files and **dynamic caching** for new requests
