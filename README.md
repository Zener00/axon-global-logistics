# Axon Global Logistics — Website & Operations Portal

A Next.js + Supabase starter for Axon Global Logistics. Includes a public company website, freight quotation intake, public shipment lookup, customer portal and staff/admin shipment dashboard.

## Important launch status

This is a deployable starter application, not a live hosted website. It becomes operational after you create your own Supabase project, apply the SQL schema, configure environment variables, create your owner account and deploy it. No domain, hosting account, Supabase credentials, carrier API or email provider has been purchased or connected by this project.

## Features included

- Responsive public website and service pages
- Quote request form saved to Supabase
- Public tracking lookup using an RPC that returns limited shipment fields
- Customer sign-up/sign-in and customer portal
- Admin/staff dashboard with shipment creation and status updates
- Customer shipment assignment by customer email
- PostgreSQL schema with Row Level Security policies
- Private storage bucket prepared for shipment documents
- Sri Lankan contact details and LKR-ready service positioning

## Technology

- Next.js App Router + TypeScript
- Supabase PostgreSQL, Auth, Storage and Row Level Security
- Tailwind CSS v4
- Vercel deployment

## 1. Requirements

Install:
- Node.js 20.9+ (use the current supported LTS release)
- npm
- Git
- A Supabase account
- A Vercel account

## 2. Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

Before using the forms, configure Supabase environment variables in `.env.local`.

## 3. Create Supabase backend

1. Create a new project at https://supabase.com/dashboard.
2. Choose a region close to your expected users and review data residency needs.
3. Open Project Settings → API.
4. Copy the Project URL and anon/publishable key into `.env.local`.
5. Open SQL Editor.
6. Run the full contents of `supabase/schema.sql`.
7. In Authentication settings, configure your site URL and redirect URLs:
   - `http://localhost:3000`
   - Your eventual production URL
8. For production, enable email confirmation and configure an SMTP provider.

Never put a Supabase service-role key in browser code or in a `NEXT_PUBLIC_` variable. This app uses the public anon key and database RLS.

## 4. Create your administrator account

1. Open the local or deployed site and go to `/login`.
2. Create an account using the business owner's email.
3. Verify the email if confirmation is enabled.
4. In Supabase → SQL Editor, run this command with the actual owner email:

```sql
update public.profiles
set role = 'admin'
where email = 'owner@example.com';
```

5. Sign out and sign in again.
6. Open `/admin`.

Only trusted staff should be promoted to `staff` or `admin`. Never allow public sign-up to choose their own role.

## 5. Domain registration: axonglobal.lk

1. Visit https://domains.lk.
2. Search for `axonglobal.lk` and confirm availability. Availability is not guaranteed until the registry approves and registers it.
3. Register using the correct legal business/registrant information.
4. The current registry listing shows the Economy `.lk` top-level-only package at LKR 5,000/year inclusive of VAT, and the Standard full package at LKR 8,000/year inclusive of VAT. Confirm current pricing at checkout.
5. After registration, configure DNS records for your Vercel project.

Domain registration is separate from hosting. Keep domain ownership under the business or its authorised representative.

## 6. Deploy to Vercel

1. Create a GitHub repository and push this project.
2. Sign in at https://vercel.com and import the repository.
3. Add these Environment Variables in Vercel:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SITE_URL` (your final HTTPS domain)
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` (digits only, e.g. 94770881048)
4. Deploy.
5. In Supabase Auth URL Configuration, add your production site URL and callback/redirect URLs.
6. In Vercel → Project → Settings → Domains, add `axonglobal.lk` and follow the DNS records shown by Vercel.
7. Also add `www.axonglobal.lk` if you want the www version. Choose one canonical domain and redirect the other.

See:
- https://vercel.com/docs/frameworks/full-stack/nextjs
- https://supabase.com/docs/guides/auth/quickstarts/nextjs

## 7. Operating the system

### Public quotation form
Customers submit `/quote`. Enquiries are stored in `quote_requests`. Staff/admin can see them at `/admin`.

### Shipment creation
Staff/admin open `/admin`, create a shipment and optionally enter the exact email of an existing customer account to assign it.

Use unique, hard-to-guess tracking references, e.g. `AXG-2027-<random-suffix>`. Avoid sequential, easily guessed references.

### Tracking
Customers enter the tracking reference at `/track`. The database function `public_track_shipment` returns limited shipment fields. Public tracking references should be treated like private access tokens. For higher sensitivity, change the design to require an additional PIN or customer login.

### Customer portal
Customers create accounts at `/login`. Only shipments assigned to their profile appear in `/portal`.

## 8. Before production launch — required improvements

This starter is not a substitute for a security review or operational acceptance test. Before accepting real cargo/customer data:

- Add server-side rate limiting and bot protection to public forms and tracking.
- Add CAPTCHA or equivalent abuse protection to quote submissions.
- Add secure staff invitation/onboarding; do not share administrator passwords.
- Add audit logs for shipment, quotation and role changes.
- Add a proper milestone creation UI (the schema already supports milestones).
- Add signed, time-limited document download links and complete document upload UI.
- Add email notifications using a transactional email provider.
- Add WhatsApp Business Platform integration only after obtaining approved API access.
- Add automated backups and test restoration.
- Add privacy notice, terms of service, cookie policy and retention schedule.
- Have a Sri Lankan accountant/legal adviser review tax, privacy and freight-forwarding compliance.
- Add carrier/forwarder APIs only under valid commercial agreements. Until then, tracking reflects staff-entered confirmed milestones, not GPS/live vessel data.

## 9. Business details to verify

Current prefilled business details:
- Axon Global Logistics
- The Smart Trade Solutions
- infoaxonglobal.lk@gmail.com
- +94 77 088 1048
- No. 436/8, Hamsiya Waththa, Elabadagama, Pannala, Sri Lanka

Verify the legal registered business name, address, phone, email, registration number and permitted service descriptions before publishing.

## 10. Project structure

```text
app/
  page.tsx
  about/page.tsx
  quote/page.tsx
  track/page.tsx
  login/page.tsx
  portal/page.tsx
  admin/page.tsx
  services/[slug]/page.tsx
components/site.tsx
lib/supabase/client.ts
lib/supabase/server.ts
supabase/schema.sql
```

## Limitations

- No live carrier API is connected.
- No automatic emails or WhatsApp messages are sent yet.
- The admin dashboard supports shipment creation and status changes; milestone insertion and document uploads require the next development iteration.
- Public tracking shows the latest data saved in the Axon database; it does not independently verify a carrier's live location.
- The application requires external Supabase/Vercel accounts and credentials to go live.

## Axon brand assets and contact details
- Primary logo: `public/axon-global-logo.png` (full logo and tagline).
- Symbol artwork: `public/axon-global-symbol.png`.
- Business email: `infoaxonglobal.lk@gmail.com`.
- Telephone / WhatsApp: `+94 77 088 1048` (WhatsApp link uses `https://wa.me/94770881048`).
- Current public contact address: No. 436/8, Hamsiya Waththa, Elabadagama, Pannala, Sri Lanka.


## Existing Supabase project note

If you have already run an earlier version of the schema and see an error such as
`policy already exists`, do not repeatedly run `schema.sql`. The project includes
`supabase/schema-rerunnable.sql`, which drops and recreates only the policy names
defined in this project before creating them again. Review it before running.
It does not delete customer rows or shipment records. Do not run either schema
against a production database without a backup and a review of existing custom
policies.
