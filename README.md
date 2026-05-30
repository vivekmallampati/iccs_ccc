# Charles Curtis Center Website

Mobile-first website and admin dashboard for the **Charles Curtis Center for World Ancient Traditions and Cultural Heritage** — affiliated with [ICCS Global](https://www.iccsglobal.org/) and ICCS USA (501(c)(3)).

## Features

- **Public site:** Home, About, Internships (with PDF application), Native American Stories, Research Articles, Events (registration), Membership, Donate (via ICCS Global), Contact, footer newsletter
- **Admin (`/admin`):** Role-based dashboard (Editor / Super Admin), CRUD for articles, stories, events, user management, CSV exports for all submissions

## Tech Stack

- Next.js 15 (App Router) + TypeScript + Tailwind CSS
- PostgreSQL (Neon recommended) + Prisma
- Auth.js (credentials) for admin
- Vercel Blob for resume uploads (local `public/uploads` fallback in dev)

## Prerequisites

- Node.js 20+
- PostgreSQL database ([Neon](https://neon.tech) free tier works well)

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Environment variables**

   Copy `.env.example` to `.env` and fill in:

   ```bash
   cp .env.example .env
   ```

   | Variable | Description |
   |----------|-------------|
   | `DATABASE_URL` | PostgreSQL connection string |
   | `AUTH_SECRET` | Random string (`openssl rand -base64 32`) |
   | `AUTH_URL` | `http://localhost:3000` (or production URL) |
   | `SUPER_ADMIN_EMAIL` | Initial admin email for seed |
   | `SUPER_ADMIN_PASSWORD` | Initial admin password for seed |
   | `BLOB_READ_WRITE_TOKEN` | Optional; Vercel Blob for resume PDFs |

3. **Database**

   ```bash
   npx prisma migrate deploy
   npm run db:seed
   ```

4. **Run locally**

   ```bash
   npm run dev
   ```

   - Site: http://localhost:3000  
   - Admin: http://localhost:3000/admin/login  

## Deploy to Vercel

1. Push this repo to GitHub and import in [Vercel](https://vercel.com).
2. Add the same environment variables in Project Settings.
3. Add [Vercel Postgres](https://vercel.com/storage/postgres) or Neon `DATABASE_URL`.
4. Enable [Vercel Blob](https://vercel.com/storage/blob) and set `BLOB_READ_WRITE_TOKEN`.
5. Deploy — `vercel.json` runs migrations on build.

After first deploy, run seed once (locally against production DB or via Vercel CLI):

```bash
npm run db:seed
```

## Admin Guide

| Role | Access |
|------|--------|
| **Editor** | Content CRUD, view/export submissions |
| **Super Admin** | Above + users + site settings |

**Export CSV:** Use the Export button on Internships, Registrations, Members, Newsletter, and Contact pages.

**Add content:** Articles and Events support HTML bodies. Stories use JSON for `sections` and `externalLinks` (see seeded examples in admin).

## Project Structure

```
app/              # Routes (public + admin)
components/       # UI, layout, forms, admin
features/         # Queries, server actions, export helpers
lib/              # db, auth, validators, upload
prisma/           # schema, migrations, seed
content/seed/     # Initial JSON content
```

## Default Admin (after seed)

- Email: value of `SUPER_ADMIN_EMAIL` (default `admin@charlescurtiscenter.org`)
- Password: value of `SUPER_ADMIN_PASSWORD` (default `ChangeMe123!`)

**Change the password immediately after first login** by creating a new super admin and removing the default, or updating via Super Admin → Users.

## License

Private — Charles Curtis Center / ICCS USA.
