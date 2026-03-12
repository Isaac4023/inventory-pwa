# Inventory Registration System (PWA)

## Project Overview
This is a functional Progressive Web App (PWA) developed for an **Inventory Registration System**. The application is designed to work **100% offline**, allowing users to register products and quantities which are then persisted locally.

## Technical Features
- **App Shell Strategy**: Uses a Service Worker to pre-cache essential static assets (HTML, CSS, JS) for instant loading.
- **Persistence**: Implements **IndexedDB** for local data storage, ensuring data survives page refreshes and offline sessions.
- **Offline First**: Utilizes a "Cache First" strategy to prioritize speed and availability without an internet connection.
- **PWA Compliant**: Includes a `manifest.json` for installation on mobile and desktop devices.

## Requirements Met
- [x] Service Worker registration and lifecycle logging.
- [x] Static asset pre-caching (App Shell).
- [x] IndexedDB database named `InventarioDB` with `productos` store.
- [x] Data validation and real-time listing from the local database.
- [x] Verified Offline functionality via DevTools.

## Installation & Testing
1. Clone the repository.
2. Open `index.html` using a local server (like Live Server in VS Code).
3. Open Developer Tools (F12) -> Application tab to verify Service Worker and IndexedDB status.
4. Toggle "Offline" mode in the Network tab to test local persistence.

---
**Developed by:** Manuel Isaac Delgado López
**Academic Institution:** UTR 
**Field:** Software Engineering