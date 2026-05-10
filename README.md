# EcoWeb Agency Website

Premium Next.js agency website for `ecowebagency.com`, built for Vercel.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build

```bash
npm run build
```

## Deploy To Vercel

1. Push this project to GitHub.
2. Import the repository in Vercel.
3. Use the default Next.js settings.
4. Deploy.
5. In Vercel, add the domain `ecowebagency.com`.
6. Update DNS records as Vercel instructs.

## Notes

- Pages include unique metadata, Open Graph data, schema markup, sitemap and robots configuration.
- Images are loaded from non-Unsplash royalty-free Pexels CDN URLs through `next/image`.
- Contact form currently opens a prefilled email to `info@ecowebagency.com`. Connect a CRM or Vercel Function later for stored leads.
