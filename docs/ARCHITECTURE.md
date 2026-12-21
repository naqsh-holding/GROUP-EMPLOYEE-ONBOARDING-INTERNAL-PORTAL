# Architecture

## Purpose

Naqsh Portal is an employee onboarding and internal knowledge platform for a group of companies. It is not an HRMS.

## Current phase

Phase 1 establishes the application foundation, bilingual routing, design system, and visual shells. Authentication, database schema, RLS, and CMS modules are intentionally deferred.

## Stack

- Next.js 16 App Router, TypeScript, Tailwind CSS v4, shadcn/ui
- next-intl for English and Arabic
- Supabase client architecture prepared for Auth, Postgres, and Storage
- React Hook Form, Zod, Tiptap, ExcelJS, Recharts, and Lucide installed for later phases

## Routing

- Every page lives under `src/app/[locale]`
- `localePrefix` is `always`, so URLs are `/en/...` and `/ar/...`
- English is the default locale
- Arabic renders with `dir="rtl"` and IBM Plex Sans Arabic

## Application areas

| Area | Path | Layout |
| --- | --- | --- |
| Login | `/[locale]/login` | Full screen, no sidebar |
| Mandatory onboarding | `/[locale]/onboarding` | Full screen, no dashboard navigation |
| Employee portal | `/[locale]/(portal)/...` | Sidebar shell |
| Admin | `/[locale]/admin/...` | Separate admin sidebar |

## Authentication decision for Phase 1

Cache Components are disabled because portal routes depend on locale, session cookies, and later authenticated employee data. Real Employee ID authentication requires Supabase credentials and the Phase 2 schema. Phase 1 therefore uses an isolated prototype session in `src/lib/prototype`.

- The prototype is clearly labelled in the UI
- It exists only so the login, onboarding, portal, and admin shells can be navigated and tested
- Phase 2 will replace it with Supabase Auth, Employee ID login, activation, and server-side permission checks
- Prototype cookies are not a security boundary

## Supabase clients

- Browser client: `src/lib/supabase/client.ts`
- Server client: `src/lib/supabase/server.ts`
- Service-role client: `src/lib/supabase/admin.ts` (server only)
- Session refresh helper: `src/lib/supabase/proxy.ts`

The service role key must never be imported into Client Components or exposed through `NEXT_PUBLIC_*` variables.

## Permission model

There is one account type: Employee. Administrative capabilities are additive permissions:

- `hr`
- `content`
- `system`

Hiding navigation is not sufficient. Phase 2 will enforce permissions in server actions, route handlers, and Row Level Security.

## Onboarding persistence

Mandatory onboarding progress is stored in an HTTP-only prototype cookie so a refresh or language change does not reset the journey. Completed employees are sent to the portal. Future policy updates must not restart the full onboarding sequence; that rule will be implemented with versioned acknowledgements in later phases.
