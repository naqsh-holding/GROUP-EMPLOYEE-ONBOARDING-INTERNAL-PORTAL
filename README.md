# Group Employee Onboarding & Internal Knowledge Portal

Production-oriented employee onboarding and internal knowledge platform for a group of companies. This is not a generic HRMS.

## Current status

**Phase 1 — Foundation** is in place:

- Next.js App Router application
- TypeScript, Tailwind CSS, and shadcn/ui
- English / Arabic routing with RTL
- Linear-inspired design system
- Supabase client architecture
- Visual prototypes for login, onboarding, employee portal, and admin

Later phases will add the database, real authentication, CMS, Excel import, and policy acknowledgements.

## Requirements

- Node.js 20.9 or later
- npm

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The app redirects to `/en/login`.

### Prototype credentials

Phase 1 uses sample data only:

- Employee ID: `EMP-10482`
- Password: `Welcome123`

These credentials are for the visual prototype. They are not a production authentication system.

## Environment variables

Copy `.env.example` to `.env.local`.

| Variable | Required for Phase 1 | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | No | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | No | Browser-safe publishable key |
| `SUPABASE_SERVICE_ROLE_KEY` | No | Server-only admin key. Never expose to the browser. |
| `NEXT_PUBLIC_APP_URL` | No | Application URL for later activation emails |

Phase 2 cannot proceed until a Supabase project is created and these values are provided.

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run typecheck
```

## Project structure

```text
messages/                 English and Arabic UI copy
docs/                     Architecture and design notes
src/app/[locale]/         Localised routes
src/components/           Design system and feature UI
src/i18n/                 next-intl routing and navigation
src/lib/supabase/         Browser, server, and admin clients
src/lib/prototype/        Phase 1 sample session and data
src/proxy.ts              Locale routing and prototype guards
```

## Language

- Default language: English
- Arabic uses RTL layout
- The language switcher persists the locale cookie
- Changing language does not reset onboarding progress

## Security notes

- Do not commit `.env.local`
- Do not put the service role key in client code
- Phase 1 prototype cookies must be replaced before any real employee data is stored
- Saudi PDPL requirements will be considered when employee records and acknowledgements are implemented

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Design system](docs/DESIGN.md)
