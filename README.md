# Moderna Themis Juris Web Application

The multi-page website of Moderna Themis Juris OPC, a full-service law firm. The UI uses glassmorphism, responsive layout patterns, and SEO best practices to keep the experience crisp on every device.

## Tech Stack

- React 19 with Vite for lightning-fast development and builds
- React Router for routing, React Icons for expressive UI elements
- Custom glassmorphic UI system written in vanilla CSS

## Getting Started

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173/` by default. Edit components under `src/` and Vite will hot reload changes instantly.

## Production Build

```bash
npm run build
```

This outputs a fully optimized bundle in `/dist`, ready to deploy on any static host.

## Hosting

Routes are resolved in the browser, so the host must serve `index.html` for every path. On S3 + CloudFront, add custom error responses for **403** and **404** (Error pages tab): response page path `/index.html`, HTTP response code `200`, error caching minimum TTL `0`. After each upload, invalidate `/*`.

## Structure

- `src/content/` – page copy, routes and navigation links
- `src/pages/` – one component per page
- `src/components/` – shared layout and UI

## Contact

For project or legal inquiries, reach out to the team at **info@modernathemisjurisopc.com**.
