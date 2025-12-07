# Bridgr — Professional Edition (Generated)

This repo contains a complete prototype (frontend + backend) scaffold for the "Bridgr" app requested.

## What is included
- **backend/**: Node.js + Express server with endpoints:
  - `GET /market/pools`
  - `POST /tx/pay`
  - `GET /user/:id`
  - `POST /reset`
- **Expo frontend** (SDK 54) skeleton under root:
  - `App.js`, `src/` with components, screens, navigation, theme.
- Styling follows the "Cyber-Finance" palette you specified.
- Basic FraudEngine + PoolManager simulation.

## How to run locally (recommended)
1. Start backend:
   - `cd backend`
   - `npm install`
   - `node server.js` (or `npm start`)
   The server will bind to `0.0.0.0:4000`.

2. Start frontend:
   - From repo root:
     - `npm install` (ensure you have Expo CLI installed globally for convenience)
     - `npx expo start`
   - Open in Expo Go or emulator.

3. API connection:
   - By default frontend uses `http://localhost:4000`. If your backend runs on another host/IP, set `global.API_URL` before running or modify `app.json -> expo.extra.API_URL`.

## Notes / Limitations
- This is a fully working scaffold but **not** a production-ready bank-grade system.
- For full production refinements you will want persistent DB, secure auth, testing, CI, and more.
- Camera scanning view is simulated; to enable real camera scanning, install and configure `expo-camera` and request permissions.
- The UI uses simple components to reflect the visual language you requested. Further polish (Lottie animations, advanced reanimated transitions, charts, gradients) can be added quickly on top of this foundation.

## Files
See `/src` and `/backend` for structure.

Enjoy — you can unzip and import into a GitHub repo directly.
