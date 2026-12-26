# OGs In-House — Healthcare Digital Systems

A healthcare website proposal portal and demo environment for clinics, diagnostic labs, polyclinics and hospitals.

## Current architecture

- `portal/` — the public portal and four separate plan demonstrations.
- `portal/demos/{addon,clinic,lab,hospital}/` — distinct landing pages for each plan.
- `portal/functions/` — Cloudflare Pages Functions API.
- `portal/migrations/` — Cloudflare D1 database schema.
- `portal/admin/` — token-protected studio console for facility records and enquiries.
- `portal/assets/` — shared design system, frontend logic and visual assets.
- Legacy credit-to-revenue tools and outreach playbooks remain in the repository root.

## Backend capabilities

- Public business enquiry endpoint: `POST /api/public/inquiries`.
- Public personalized profile lookup: `GET /api/public/clients/:slug`.
- Protected facility profile list/create/update/archive endpoints.
- Protected enquiry list and delete endpoints.
- Facility profiles include address, OPD/facility hours, Maps and website links, phone, WhatsApp, multilingual service entries and professional profiles.
- D1 persistence, input bounds, basic IP-based enquiry throttling and bearer-token admin authorization.
- No patient record, diagnosis, prescription, report or other health-data workflow is implemented.

## Deploy the backend (Cloudflare Pages + D1)

See the detailed [Cloudflare deployment guide](portal/DEPLOYMENT.md).

GitHub Pages serves static files only; it does not execute the Pages Functions in this project. To use enquiry capture, personalized facility records and the studio admin console, deploy `portal/` as a Cloudflare Pages project.

1. Create a Cloudflare Pages project connected to this GitHub repository. Set **Root directory** to `portal`, **Production branch** to `main`, **Build command** to `exit 0` (or leave it blank), and **Build output directory** to `.`. Cloudflare Pages Git integration uses the selected root directory as the build working directory. <https://developers.cloudflare.com/pages/get-started/git-integration/>
2. Create a D1 database named `ogs-in-house-db` in Cloudflare.
3. Replace the placeholder `database_id` in `portal/wrangler.toml` with the database UUID.
4. From the `portal/` directory, run `npx wrangler d1 migrations apply ogs-in-house-db --remote`.
5. Add a production Pages environment variable named `ADMIN_API_TOKEN`. Use a long, randomly generated secret (at least 32 bytes). Do not put it in source control.
6. Bind the D1 database to the Pages project with binding name `DB`.
7. Deploy the Pages project. Confirm `/api/health` returns `database: connected` before enabling public enquiries. Update `portal/sitemap.xml`, the Open Graph image URL and canonical metadata to the final Cloudflare hostname/custom domain before indexing the production site.
8. Open `/admin/`, sign in with the configured token, and create a facility profile. Share a URL in the form `/?client=your-client-slug#plans`. It opens the proposal landing page first; the tier preview links carry the client slug forward.

The public [privacy notice](portal/privacy/index.html) explains the business enquiry form.

For local development, copy `portal/.dev.vars.example` to `portal/.dev.vars`, set a local admin token, then run `npx wrangler pages dev .` from `portal/` with the D1 binding and migrations. Never commit `.dev.vars`.

## Environment and deployment notes

- `ADMIN_API_TOKEN`: required secret for protected studio endpoints.
- `DB`: required D1 binding. Configure it for both production and preview environments. Use a separate non-production database for preview deployments.
- GitHub Pages is not a backend host. The prior GitHub Pages URL remains a static preview only; its form and admin API will not work until deployment to Cloudflare Pages (or another compatible Functions runtime).
- Cloudflare Pages builds/deploys Functions from the `functions/` directory alongside static assets.
- Add a custom domain to the Cloudflare Pages project after DNS verification.
- Keep `wrangler.toml` database ID in sync with the D1 database created in your account.

## Client setup and safe content

All generic demo information is illustrative. Do not present the sample photos, names, registration numbers, timings, insurance affiliations or prices as real facility details. Use accurate materials supplied by the client and written approval before publishing.

The website itself does not certify compliance with any law or directive. The facility must confirm requirements applicable to its registration and jurisdiction with a qualified adviser. Displaying a web tariff is not a substitute for any separately required physical display or official process.

Do not collect patient health information in the enquiry form or admin console.

## QA checklist before public production

- Create a test D1 database and apply migrations.
- Verify inquiry validation, spam throttling and D1 persistence.
- Verify unauthorized admin requests return 401.
- Create, edit, archive and fetch a test facility profile.
- Test personalized client URLs and all four demo routes on desktop and mobile.
- Verify no placeholder information remains in a client deployment.
- Confirm keyboard focus, reduced-motion preference, responsive layout and browser console.
- Test domain, HTTPS, backup and restore procedure before launch.
