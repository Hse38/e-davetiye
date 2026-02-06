# eDavetiye — Digital E-Invitation Platform

Product-level MVP for premium digital invitations. Users choose a category, pick a template, customize in the editor, and publish under a custom URL. Built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **Home**: Category selection (Düğün, Nişan, Nikah, Özel Davet)
- **Category → Templates**: One curated template per category; Preview & Customize
- **Invitation Editor**: Live mobile preview + panels (Basic Info, Visual Style, Media, Location, RSVP). Save draft or Publish with custom slug
- **Auth**: Email/password login & register; Google login (mock)
- **Dashboard**: List invitations (Draft / Published). Edit, View, Unpublish
- **Public page**: `/{custom-slug}` — hero, story, event details, map, countdown, RSVP, footer
- **Slug rules**: User chooses slug; unique, lowercase, 3–30 chars, letters numbers and hyphen only

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- No external UI libraries

## Getting Started

```bash
npm install
npm run dev
```

- **Home**: http://localhost:3000
- **Giriş**: http://localhost:3000/giris
- **Kayıt**: http://localhost:3000/kayit
- **Panel**: http://localhost:3000/panel (after login)
- **Demo davetiye**: http://localhost:3000/demo

## Project Structure

```
app/
  page.tsx                 # Home (category selection)
  [slug]/page.tsx          # Public invitation (e.g. /demo, /elif-can-2025)
  kategori/[categorySlug]/ # Template list per category
  editor/page.tsx          # Invitation editor (template or edit by id)
  giris/page.tsx           # Login
  kayit/page.tsx           # Register
  panel/page.tsx           # User dashboard
  api/
    invitations/           # GET list, POST create/update
    invitations/[id]/      # GET one, PATCH (e.g. unpublish)
    rsvp/                  # POST RSVP
components/
  invitation/               # Hero, Story, EventDetails, Map, Countdown, RSVP, Footer, InvitationView
  editor/                  # EditorLayout, panels (BasicInfo, VisualStyle, Media, Location, RSVP, Publish)
lib/
  types.ts                 # User, Category, Template, Invitation, InvitationContent
  store.ts                 # In-memory store (users, invitations, RSVPs)
  constants.ts             # RESERVED_SLUGS, slug validation
  mock-data.ts             # Categories, templates, default content
  auth-context.tsx         # AuthProvider, useAuth
  motion.ts                # Framer Motion variants
```

## Deploy (Vercel)

```bash
npm run build
```

Connect the repo to Vercel and deploy. For production, replace the in-memory store with a database (e.g. Vercel KV, Supabase) and add real auth (e.g. NextAuth, Clerk).
