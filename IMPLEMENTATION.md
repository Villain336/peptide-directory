# Peptide Directory - Full-Scale Implementation Guide

## Overview

This document outlines the multi-phase build of a full-scale marketplace and content funnel for diabetes care, weight loss, peptides, and clinic referrals.

**Current Phase:** 1 (Auth & Listings MVP)  
**Target:** Full marketplace with payments, admin, referrals, compliance

---

## Phase 1: Auth & Listings Foundation (COMPLETED)

### Completed Components

#### Backend Scaffolding
- **Database Schema** (`db/schema.sql`): 7 migrations including users, listings, transactions, referrals, directory, moderation, contacts
- **Netlify Functions**: Serverless endpoints for auth and listings
  - `netlify/functions/util/db.js`: PostgreSQL connection pool
  - `netlify/functions/util/auth.js`: JWT, password hashing, token verification
  - `netlify/functions/util/validators.js`: Input sanitization and validation
  - `netlify/functions/auth/register.js`: User registration endpoint
  - `netlify/functions/auth/login.js`: User login endpoint
  - `netlify/functions/listings/list.js`: Browse listings with filtering
  - `netlify/functions/listings/create.js`: Create new listing (requires auth)
  - `netlify/functions/listings/get.js`: Retrieve single listing
  - `netlify/functions/listings/update.js`: Edit listing (owner only)
  - `netlify/functions/listings/delete.js`: Delete listing (owner only)

#### Frontend Pages
- `src/pages/register.astro`: User registration form
- `src/pages/login.astro`: User login form
- `src/pages/account.astro`: User dashboard with quick actions
- `src/pages/listings.astro`: Browse and filter all listings
- `src/pages/listings/create.astro`: Form to post a new listing
- `src/pages/listings/[id].astro`: View single listing details

#### Configuration
- `.env.example`: Template for environment variables (DATABASE_URL, STRIPE_*, JWT_SECRET, etc.)
- `.env.local`: Local development environment (do NOT commit)
- `package.json`: Added dependencies (pg, jsonwebtoken, bcryptjs, stripe, dotenv)
- Updated Layout navigation to show login/account links

---

## Phase 2: Payments & Transactions (NEXT)

### What's Needed
1. **Stripe Integration**
   - `netlify/functions/payment/create-intent.js`: Create payment intent for checkout
   - `netlify/functions/payment/webhook.js`: Handle Stripe webhooks (payment completed, refunds)
   - `src/pages/checkout.astro`: Checkout page with Stripe Elements

2. **Transaction Recording**
   - Link completed payments to transactions table in DB
   - Store Stripe payment intent ID for tracking

3. **UI Components**
   - Stripe payment form component
   - Order confirmation page

### Compliance Notes
- Verify Stripe's policy on medication/pharmaceutical sales
- Implement terms of service requiring legal disclaimers
- Log all transactions for recordkeeping

---

## Phase 3: File Uploads & KYC (FOLLOWING)

### What's Needed
1. **File Upload Handling**
   - Integration with AWS S3 or Netlify Blobs for image/document storage
   - Upload endpoints: `netlify/functions/upload/image.js`, `netlify/functions/upload/document.js`
   - Client-side upload UI in listing creation and user profile

2. **KYC Verification**
   - Document upload for sellers (ID, proof of licensure if applicable)
   - Age verification form (checkbox confirmation + document)
   - Geo-blocking: restrict certain products/users by country

3. **Moderation Workflow**
   - Admin dashboard at `src/pages/admin/` to review uploads and approve sellers
   - Moderation endpoints: `netlify/functions/admin/approve-seller.js`, etc.

---

## Phase 4: Search, Referrals & Analytics (LATER)

### What's Needed
1. **Full-Text Search**
   - Integrate Meilisearch or Algolia
   - Index listings and blog posts
   - Search UI with filters and sorting

2. **Referral System**
   - Generate unique referral codes per user
   - Track referred users and commissions
   - Payout calculation and reporting
   - Referral endpoints: `netlify/functions/referral/claim.js`, `netlify/functions/referral/dashboard.js`

3. **Analytics**
   - Track page views, conversions, affiliate activity
   - Basic dashboard for sellers and admins

---

## Phase 5: Compliance & Scaling (FINAL)

### What's Needed
1. **Legal Compliance**
   - Terms of Service + Privacy Policy (CONSULT LEGAL COUNSEL)
   - Prohibited items list
   - Prescription verification workflow for regulated products
   - GDPR/CCPA consent management

2. **Admin Tools**
   - User ban/suspension
   - Listing approval queue
   - Dispute resolution UI
   - Revenue reporting

3. **Performance & Security**
   - Rate limiting on API endpoints
   - DDoS protection (Cloudflare)
   - Database backups and disaster recovery
   - Security audit and penetration testing

4. **Email & Notifications**
   - SendGrid integration for transactional emails
   - Order confirmations, password resets, referral payouts
   - Notification preferences in user settings

---

## Setup & Local Development

### Prerequisites
- Node.js 18+ and npm
- PostgreSQL database (local or managed service like PlanetScale, Neon)
- Stripe account (test keys for development)
- Netlify account (for deployment)

### Installation

1. **Clone and install dependencies**
   ```bash
   git clone https://github.com/Villain336/peptide-directory.git
   cd peptide-directory
   npm install
   ```

2. **Set up database**
   ```bash
   # For local PostgreSQL:
   psql -U postgres -d postgres -c "CREATE DATABASE peptide_db_dev;"
   
   # Load schema (run migrations in order):
   psql -U postgres -d peptide_db_dev -f db/schema.sql
   ```

3. **Configure environment**
   ```bash
   # Copy template
   cp .env.example .env.local
   
   # Edit .env.local and fill in:
   # - DATABASE_URL (pointing to your DB)
   # - Stripe keys (test mode for dev)
   # - JWT_SECRET (any string for dev)
   # - SendGrid key (optional for dev)
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```
   Open http://localhost:3000

### Testing Auth & Listings
- Register at http://localhost:3000/register
- Log in at http://localhost:3000/login
- Create a listing at http://localhost:3000/listings/create
- Browse listings at http://localhost:3000/listings

---

## Deployment to Netlify

### Prerequisites
- Push repo to GitHub
- Netlify account connected to your GitHub

### Steps
1. **Create Netlify site**
   - New site → Connect to Git → Select repo
   - Build settings auto-detected from `netlify.toml`

2. **Set environment variables in Netlify**
   - Site settings → Environment → Add variables:
     - `DATABASE_URL` (production Postgres connection string)
     - `STRIPE_SECRET_KEY`, `STRIPE_PUBLIC_KEY`, `STRIPE_WEBHOOK_SECRET`
     - `JWT_SECRET` (long random string, keep secret)
     - `SENDGRID_API_KEY`
     - `SITE_URL` (your production domain, for sitemap generation)

3. **Deploy**
   ```bash
   git push origin main
   ```
   Netlify automatically builds and deploys from main branch.

4. **Configure Stripe webhooks**
   - In Netlify, get the deploy URL (e.g., `https://your-site.netlify.app`)
   - In Stripe dashboard, add webhook endpoint: `https://your-site.netlify.app/.netlify/functions/payment/webhook`
   - Add events: `payment_intent.succeeded`, `payment_intent.payment_failed`

---

## Architecture Overview

```
peptide-directory/
├── src/
│   ├── pages/
│   │   ├── index.astro              (landing)
│   │   ├── blog.astro & blog/*.md   (content)
│   │   ├── directory.astro          (clinic referrals)
│   │   ├── contact.astro            (contact form)
│   │   ├── register.astro           (sign up)
│   │   ├── login.astro              (log in)
│   │   ├── account.astro            (dashboard)
│   │   ├── listings.astro           (browse)
│   │   └── listings/*               (create, view, edit)
│   ├── components/
│   │   ├── Layout.astro             (shared template)
│   │   ├── Hero.astro               (landing hero)
│   │   ├── BlogCard.astro
│   │   ├── DirectoryCard.astro
│   │   └── FeatureCard.astro
│   └── content/
│       └── blog/                    (markdown posts)
├── netlify/functions/
│   ├── util/
│   │   ├── db.js                    (DB pool)
│   │   ├── auth.js                  (JWT, crypto)
│   │   └── validators.js
│   ├── auth/
│   │   ├── register.js
│   │   └── login.js
│   ├── listings/
│   │   ├── list.js
│   │   ├── create.js
│   │   ├── get.js
│   │   ├── update.js
│   │   └── delete.js
│   ├── payment/                     (Phase 2)
│   │   ├── create-intent.js
│   │   └── webhook.js
│   └── admin/                       (Phase 3+)
│       └── ...
├── db/
│   └── schema.sql                   (PostgreSQL migrations)
├── public/
│   ├── global.css
│   └── sitemap.xml
├── docs/
│   └── IMPLEMENTATION.md            (this file)
├── .env.example                     (template)
├── .env.local                       (local only, NOT committed)
├── astro.config.mjs
├── netlify.toml
├── tsconfig.json
└── package.json
```

---

## Important Notes

### Compliance & Legal
- **CONSULT LEGAL COUNSEL** before launching marketplace for medications/peptides
- Implement strict seller verification, age checks, prescription verification workflows
- Maintain transaction logs for regulatory compliance
- Implement clear terms of service and prohibited items policy

### Security
- Never commit `.env.local` or `.env` files
- Use environment variables for all secrets
- Implement rate limiting and CSRF protection on all API endpoints
- Verify JWT tokens on protected endpoints
- Hash and salt all passwords (bcryptjs handles this)

### Database
- Set up automated backups for production database
- Use connection pooling (already configured in `db.js`)
- Test migrations on staging before applying to production

### Payments
- Use Stripe's test mode and keys during development
- Always use `verify` on Stripe webhooks using the webhook secret
- Store minimal PII; never store full credit card numbers
- Implement idempotency keys for payment intents to prevent double-charges

---

## Next Steps

1. **Immediate**
   - [ ] Set up PostgreSQL database (local or managed)
   - [ ] Add Stripe test keys to `.env.local`
   - [ ] Test registration and listing creation locally
   - [ ] Deploy to Netlify

2. **Short term (Phase 2)**
   - [ ] Implement Stripe payment checkout
   - [ ] Add webhook handling for payment confirmations
   - [ ] Build transaction recording

3. **Medium term (Phase 3)**
   - [ ] Integrate file upload (AWS S3 or Netlify Blobs)
   - [ ] Add KYC and seller verification
   - [ ] Build admin dashboard for moderation

4. **Long term (Phase 4-5)**
   - [ ] Add search and referral system
   - [ ] Implement compliance workflows
   - [ ] Scale infrastructure and add monitoring

---

## Questions or Issues?

- Check `.env.example` for all available configuration
- Review database schema in `db/schema.sql`
- Test endpoints locally before deploying
- Use Netlify logs (`netlify logs --functions`) to debug serverless issues

---

**Status:** Phase 1 complete. Ready for Phase 2 (Payments).
