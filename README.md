# Disassemble Lab

**Show it a laptop, phone, headphones or earphones — it disassembles it in front of you and tells you what every part does.**

An interactive 3D teardown bench by [Shaurya Srivastava](https://github.com/ershaurya0227). Pick a device, scrub Assembled → Exploded, tap any part to learn what it does, its spec, the tool needed, difficulty, and exactly how it comes out.

![Disassemble Lab — exploded laptop with labelled layers, inspector panel and removal-order list](docs/screenshot-description.svg)

## Features

- **Find your device · 2000 → today** — type any mobile, laptop, headphone or earphone name (Nokia 3310 → Galaxy S25 Ultra, ThinkPad T20 → MacBook Air M4, HD 650 → WH-1000XM6, EarPods → AirPods 4). 106+ landmark models with real specs; any other name is matched by brand, type and era and opened with that generation's components, clearly labelled as an era match.
- **6 bench devices, 70 parts** — laptop, smartphone, ANC headphones, camera drone, mirrorless camera, smartwatch, plus a full earbuds teardown.
- Exploded 3D with numbered labels and leader lines, sequential explode in removal order, ISO / FRONT / TOP / SIDE camera presets, X-RAY view, guided teardown tour, mark-removed checklist with progress, isolate a part, search parts.
- "Show yours" photo identification for laptops/phones (on-device) with shell colour matching.
- Copy/download the full parts list (BOM), save a PNG snapshot, keyboard shortcuts (1–6 switch device, X x-ray, Enter mark removed).
- Era-correct details: a 3310 gets a keypad, removable battery and no camera; gaming laptops get a GPU; wired headphones get a cable instead of a battery.

## Run on the web

```bash
npm run serve   # http://localhost:8080
```

Or just open `www/index.html` in a browser. It is also an installable PWA (manifest + service worker).

## Android

This repo contains a complete Android project (`android/`) — a lightweight offline-first WebView shell (Java, minSdk 24, targetSdk 34) bundling the full bench in `android/app/src/main/assets/public/`, plus Capacitor config for the standard Capacitor workflow.

Build the APK with Android Studio (Open → `android/` → Build APK), or from the command line with the Android SDK installed:

```bash
cd android
./gradlew assembleDebug   # app/build/outputs/apk/debug/app-debug.apk
```

Capacitor alternative:

```bash
npm install
npx cap sync android
npx cap open android
```

## Tests

```bash
npm test
```

Checks the bench features, device catalog (iPhone / Galaxy / MacBook / Nokia 3310 / AirPods / headphones), PWA wiring, Android manifest/launcher, project files and inline-JS syntax.

## Tech

Three.js/WebGL, vanilla JavaScript, Capacitor, Android WebView, PWA. No backend, no tracking; photo identification runs on-device.

## Author

Shaurya Srivastava — B.Tech CSE, University of Lucknow. Also: Paper Knife (client-side PDF toolkit), LU PlaceMate, AgentDesk, Lucknow 3D Explorer.
