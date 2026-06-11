# Peptide Directory

A full-scale landing page, blog, and marketplace for diabetic patients, weight loss clients, and health practitioners to buy, sell, and refer medical supplies, medications, peptides, and clinic services.

## Features (Phase 1 MVP)

- **Landing Page**: Value propositions, features, CTA
- **Blog**: Content marketing with dynamically generated post pages
- **Directory**: Browse clinics, referral partners, and suppliers
- **User Accounts**: Registration, login, dashboard
- **Listings Marketplace**: Post items for sale (diabetes strips, medications, peptides), wanted ads, or referrals
- **Contact Form**: Netlify Forms integration for inquiries
- **Sitemap**: Auto-generated for SEO

## Coming Next (Phase 2-5)

- **Payments**: Stripe integration for transactions
- **File Uploads**: Images and documents (S3/Netlify Blobs)
- **KYC Verification**: Seller verification and age checks
- **Admin Dashboard**: Content moderation and user management
- **Search**: Full-text search with filtering
- **Referral System**: Affiliate tracking and payouts
- **Compliance**: Legal workflows for regulated products

See [IMPLEMENTATION.md](IMPLEMENTATION.md) for the full development roadmap.

## Quick Start

### Local Development

Install dependencies:

```bash
npm install
```

Set up environment:

```bash
cp .env.example .env.local
# Edit .env.local and add your database connection string
```

Start dev server:

```bash
npm run dev
```

Open http://localhost:3000

### Build for Production

```bash
npm run build
```

## Deployment to Netlify

1. Push repo to GitHub
2. Create a new site in Netlify and connect to this repo
3. Netlify auto-detects `netlify.toml` and deploys
4. Set environment variables in Netlify Site Settings:
   - `DATABASE_URL` (production Postgres)
   - `STRIPE_SECRET_KEY`, `STRIPE_PUBLIC_KEY`, `STRIPE_WEBHOOK_SECRET`
   - `JWT_SECRET` (random long string)
   - Additional keys in `.env.example`

## Project Structure

- `src/pages` — landing page, blog, directory, listings, auth
- `src/components` — shared UI components (Layout, Hero, Cards, etc.)
- `src/content/blog` — markdown blog posts
- `src/data` — JSON data sources (directory listings)
- `netlify/functions` — serverless endpoints (auth, listings, payments, etc.)
- `db/schema.sql` — PostgreSQL database schema
- `public/` — static assets and sitemap
- `scripts/` — build and automation scripts

## Key Configuration Files

- `package.json` — dependencies and build scripts
- `astro.config.mjs` — Astro configuration
- `netlify.toml` — Netlify build and function settings
- `tsconfig.json` — TypeScript configuration
- `.env.example` — required environment variables template

## Documentation

- [IMPLEMENTATION.md](IMPLEMENTATION.md) — Full development roadmap, architecture, and deployment guide
- [DB Schema](db/schema.sql) — Database tables and relationships

## Important Notes

⚠️ **Legal Compliance**: This marketplace handles medications and regulated products. Consult legal counsel before launching. See [IMPLEMENTATION.md](IMPLEMENTATION.md#compliance--legal) for compliance checklist.

⚠️ **Secrets**: Never commit `.env.local` or `.env`. Use Netlify environment variables for production.

## Support

For questions, check [IMPLEMENTATION.md](IMPLEMENTATION.md) — setup, architecture, troubleshooting.

