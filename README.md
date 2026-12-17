# DACA Labs

Official bilingual DACA Labs website, built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

## Run locally

Use Node.js 22 LTS and npm.

```sh
npm ci
npm run dev
```

## Production build

```sh
npm run build
```

The build output is `dist/`. For Vercel, select the Vite preset, build command `npm run build`, and output directory `dist`.

## Project structure

- `src/`: website components, bilingual content, styling, interactive service orbit, service carousel, and WhatsApp inquiry generation.
- `public/assets/`: logo, founder photo, credential image, favicon, and Open Graph image.
- `public/robots.txt` and `public/sitemap.xml`: search-engine files.
- `qa/viewports.html`: local responsive-layout inspection helper.
- `.openai/hosting.json`: existing ChatGPT Sites hosting configuration.

Consultation inquiries continue through WhatsApp. No database or email backend is configured.

This export preserves the existing website design and latest horizontal service carousel.
