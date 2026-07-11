# Sellus.net

A simple Astro one-page starter site for Sellus.net.

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy idea

This repo is ready for a simple static deployment such as Cloudflare Pages.

Recommended Cloudflare Pages settings:

- Framework preset: Astro
- Build command: `npm run build`
- Build output directory: `dist`
- Production branch: `main`

After deployment, connect the custom domain `sellus.net` in Cloudflare Pages or your hosting provider.
