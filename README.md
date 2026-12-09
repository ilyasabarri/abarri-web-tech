# ABARRI WEB TECH

Corporate and conversion-focused web platform for **ABARRI WEB TECH**, the high-speed web development and lead-automation division of [ABARRI Technology](https://abarri.tech/).

Built with Angular 17 (standalone components, signals, SSR & static prerendering) and self-hosted `Inter` and `Plus Jakarta Sans` variable fonts.

## Features
- **Bilingual EN / FR Toggle:** Switches all copy and pricing (`$1,200` USD ↔ `12 000 MAD`).
- **Interactive Industry Funnel Simulators:** 3-step live booking & instant-quote simulator modals for Dental & Aesthetic Clinics, Roofing & Home Services, and Med-Spa & Wellness.
- **Direct Booking & Project Brief:** Validated quick inquiry form paired with a dark-themed Cal.com / Calendly scheduling widget container.
- **Deployment Ready:** Static prerendered output (`dist/abarri-web-tech/browser`) preconfigured with `vercel.json` and `firebase.json`.

## Local Development

```bash
npm install
npm start
```

Open `http://localhost:4200/` in your browser.

## Production Build & Tests

```bash
npm run build
npm test -- --watch=false --browsers=ChromeHeadless
```

Prerendered static files are generated in `dist/abarri-web-tech/browser` (and SSR server bundles in `dist/abarri-web-tech/server`).

## Deployment
- **Vercel:** Connect this repository in Vercel — `vercel.json` is already configured (`npm run build` → `dist/abarri-web-tech/browser`).
- **Firebase Hosting:** Run `npm run build` followed by `firebase deploy` (`firebase.json` is already configured).
- **GitHub Pages:** Build with `npx ng build --base-href /abarri-web-tech/` and publish `dist/abarri-web-tech/browser`.
