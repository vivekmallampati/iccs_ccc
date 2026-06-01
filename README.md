# Global RISE Center Website

Mobile-first website and admin dashboard for the **Global Research Institute for Indigenous Stewardship and Empowerment (Global RISE Center)** — affiliated with [ICCS Global](https://www.iccsglobal.org/) and ICCS USA (501(c)(3)).

## Features

- **Public site:** Home, About, Research Framework, Internships (with PDF application), Indigenous Stories, Research Articles, Events (registration), Membership, Donate (via ICCS Global), Contact, footer newsletter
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

Private — Global RISE Center / ICCS USA.
