# OGs In-House — Deployment Guide

The public portal, plan demonstrations and API are designed to deploy as one Cloudflare Pages project. The API requires a D1 database binding and a private admin token.

## 1. Cloudflare Pages project

Connect the GitHub repository `veddakhode/ogs-in-house` to Cloudflare Pages.

Use these build settings:

| Setting | Value |
|---|---|
| Root directory | `portal` |
| Production branch | `main` |
| Build command | `exit 0` |
| Build output directory | `.` |

The project is plain HTML/CSS/JavaScript and has no frontend build step. Cloudflare Pages uses the `portal/functions/` directory for API routes. Its Git integration creates preview deployments for non-production branches and pull requests.

## 2. Create D1 and bind it

Create a D1 database named `ogs-in-house-db`. You can create it in the Cloudflare dashboard or using Wrangler:

```bash
npx wrangler login
npx wrangler d1 create ogs-in-house-db
```

Copy the resulting database UUID into `portal/wrangler.toml`, replacing:

```toml
database_id = "REPLACE_WITH_CLOUDFLARE_D1_DATABASE_ID"
```

Keep the binding name exactly `DB`. If you configure the binding in the Cloudflare dashboard instead, go to Workers & Pages → your Pages project → Settings → Bindings → Add → D1 database binding, set Variable name to `DB`, select the database, and redeploy. The checked-in Wrangler config still needs a real database UUID. `preview_database_id = "DB"` is present for local Pages D1 development; local data is stored separately by Wrangler and is not the production database.

Apply the schema from the `portal/` directory:

```bash
cd portal
npx wrangler d1 migrations apply ogs-in-house-db --remote
```

For Preview deployments, use a separate D1 database and a separate binding/secret configuration. Do not point untrusted preview code at production enquiry data.

## 3. Set the admin secret

Create a long random token, for example:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
```

In Cloudflare Pages → Settings → Variables and Secrets, add `ADMIN_API_TOKEN` as a secret for the Production environment. Configure a different token for Preview. Never put the token in HTML, JavaScript, `.dev.vars.example`, Git history or a public issue.

## 4. Deploy and verify

After the D1 binding and secret are configured, deploy the project. Test:

- `/api/health` — should return `ok: true` and `database: "connected"`.
- `/admin/` — should show the token login screen.
- `POST /api/public/inquiries` — the public form should save a business enquiry after consent.
- `/api/admin/clients` without a bearer token — should return HTTP 401.
- Create a test facility in Admin, then open `/?client=your-client-slug#plans`. The proposal landing page should load first; each plan preview link retains the client slug.
- Check all four demo routes: `/demos/addon/`, `/demos/clinic/`, `/demos/lab/`, `/demos/hospital/`.
- Test desktop, mobile, keyboard navigation, reduced-motion mode, and the browser console.

## 5. Studio workflow

1. Sign in at `/admin/` with the Cloudflare secret.
2. Create a facility record with a unique URL slug and the correct facility type and plan tier.
3. Add approved profile information, service entries and professional profiles. Service and doctor fields can be plain strings or language maps such as `{"en":"Consultation","mr":"सल्लामसलत","hi":"परामर्श"}`.
4. Use the generated preview link and send it to the client. It opens the main proposal page first.
5. Review incoming enquiries in Admin. Delete an enquiry if it should no longer be retained; archive a client profile to disable its public personalized preview.

## 6. Existing GitHub Pages site

The existing `deploy-pages.yml` workflow continues to publish `portal/` to GitHub Pages as a static site. GitHub Pages does not execute Cloudflare Pages Functions and cannot provide the D1-backed enquiry or admin APIs. Use the Cloudflare Pages URL (or a custom domain connected to that Pages project) for the backend-enabled website.

## 7. Production content and legal review

All people, facilities, service names, rates, photos and timings in generic demonstrations are illustrative. Replace them with information supplied and approved by the real healthcare provider before publishing a client website. Do not imply that sample information is an actual facility's tariff or credentials.

The site is a web design and publishing service; it does not certify legal or regulatory compliance. A facility must verify requirements applicable to its registration and location with its own qualified adviser and approve the final tariff and public content.

The business enquiry workflow stores business contact details only. The admin console can permanently delete an enquiry. Do not submit patient names, reports, diagnoses, prescriptions or other health information. Review the privacy notice and configure your final retention and deletion process before production launch. Update `portal/sitemap.xml`, the Open Graph image URL and canonical metadata to the final Pages hostname/custom domain before indexing production.
