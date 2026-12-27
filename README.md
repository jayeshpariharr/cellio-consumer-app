# Cellio Consumer Mobile App (`cellio-consumer-app`)

Native cross-platform Android & iOS consumer application built with **React Native + Expo + TypeScript** (not a WebView wrapper).

## Native Screens Included
1. **Home Discovery** — Search, locality selector, categories & budget chips.
2. **B2C Nearby Phones** — Live `/api/v1/b2c/listings` with redacted public pricing & one-tap idempotent reservation.
3. **RePick Video & Inspection View** — Previously owned phones with separated cosmetic/battery/bill details.
4. **Sell & Upgrade (C2B)** — Submit sell request, compare blind shop bids & accept winning offer.
5. **Repair Discovery** — Raise masked IVR repair request (`RPR-XXXX`).
6. **My Reservations & Saved** — Track status & cancel anytime.
7. **Account & Language** — EN / हिं / ગુ switcher & secure token logout (`expo-secure-store`).

## Run (Requires Internet + Expo Go / Simulator)
```bash
npm install
npx expo start
```

> **Honest Status:** Initialized & architected against `cellio-backend` `/api/v1` contracts. Native Metro/iOS/Android build is **unverified offline** because npm registry & device simulators are unavailable inside this sandbox.
