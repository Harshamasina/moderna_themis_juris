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

This builds the browser bundle, then writes finished HTML for every page into `dist/` (`scripts/prerender.js`), so search engines and link previews get each page's text and metadata without running JavaScript. It also generates `sitemap.xml` and `404.html`.

## Deploying

```bash
npm run build
npm run deploy
```

`scripts/deploy.js` needs the AWS CLI to be signed in. It uploads to the S3 bucket named after the domain and clears the CloudFront cache.

- Pages are stored under their exact address (`founder`, not `founder.html`), and moved pages as S3 redirects. This relies on the bucket's **website endpoint** being the CloudFront origin.
- CloudFront returns `/404.html` with status **404** for both 403 and 404 errors.
- The bucket also holds files used by other sites, so never sync with `--delete`.

A new page needs a route in `src/App.jsx` and an entry in `pages` in `src/entry-server.jsx`.

## Structure

- `src/content/` – page copy, routes and navigation links
- `src/pages/` – one component per page
- `src/components/` – shared layout and UI

## Contact

For project or legal inquiries, reach out to the team at **info@modernathemisjurisopc.com**.
