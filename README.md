# Peptide Directory

A static-first landing page, blog, and directory for diabetic patients, weight loss clients, and medical resource referrals.

## Local development

Install dependencies:

```bash
cd /home/thamphill02/peptide-directory
npm install
```

Start development server:

```bash
npm run dev
```

Open http://127.0.0.1:3000 in your browser.

## Build

```bash
npm run build
```

## Project structure

- `src/pages` — landing page, blog, directory, contact
- `src/components` — shared UI components
- `src/content/blog` — markdown posts
- `src/data` — directory listings
- `public/global.css` — site styles

## Deploying to Netlify

1. Push this repository to GitHub (or GitLab/Bitbucket).
2. In Netlify, create a new site and connect your repo.
3. Set the build settings:

```bash
Build command: npm run build
Publish directory: dist
```

4. (Optional) Install Netlify CLI and deploy from your machine:

```bash
npm install -g netlify-cli
npx netlify deploy --prod --dir=dist
```

After deploying, update the sitemap `public/sitemap.xml` hostnames to your production domain.

### Netlify Forms

The contact form is configured to use Netlify Forms. When you deploy to Netlify, submissions will be captured automatically. To test locally with Netlify CLI, run `npx netlify dev` and submit the form.

### Automated sitemap

This project generates `sitemap.xml` automatically after `npm run build` using `scripts/generate-sitemap.js`. To publish a production hostname, set the environment variable `SITE_URL` in Netlify build settings (for example `https://your-domain.com`) so the sitemap entries use your real domain.

### Netlify badge

You can add a deploy-status badge to this README after creating the site in Netlify. Add the following (replace `<badge-id>` with your Netlify badge id):

```
![Netlify Status](https://api.netlify.com/api/v1/badges/<badge-id>/deploy-status)
```

