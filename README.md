# Camper Power Control

Official static website, privacy policy and support for Camper Power Control by Oleksandr Brezytskyi.

## Pages

- Home: https://bizonnn.github.io/camper-power-control/
- Privacy: https://bizonnn.github.io/camper-power-control/privacy.html
- Support: https://bizonnn.github.io/camper-power-control/support.html

## Hosting

GitHub Pages → Deploy from a branch → `main` → `/ (root)`. Keep HTTPS enforced. `.nojekyll` serves the static files directly. No build step, paid service, external library, analytics, trackers or cookies are needed.

## Update

Edit `index.html`, `privacy.html`, `support.html` and `style.css` directly. `theme.js` provides a page-only theme switch; the system appearance is used by default. `assets/app-icon.png` is the existing app icon, copied unchanged from the iOS project. No interface screenshots are simulated.

Preview locally with `python3 -m http.server 8080 --bind 127.0.0.1`, then open http://127.0.0.1:8080/. Check all three pages, local links, small-screen layouts and both themes before committing to `main`.

## Release accuracy

Content was checked against the pre-release iOS source for `com.camperpower.control`, version 0.9.2 (12), on 7 December 2026. It supports BLE, eight channels and controller-supplied channel names. Wi-Fi is not implemented. The planned App Store version is 1.0; do not describe it as released until publication is verified.

Keep the App Store status as “Coming soon” until the app is publicly available. Only then add its verified App Store link and an appropriate download badge. Recheck app permissions, dependencies, storage, networking and this policy whenever the code changes. The current app UI uses Russian labels; the English support page includes the actual labels.

Public support and privacy contact: victron.expert@gmail.com (confirmed by the developer). Keep this address consistent on the Support and Privacy pages.

This repository is for the public website only. Never add iOS source, ESP32 firmware, PCB files, certificates, credentials, tokens or private keys.
