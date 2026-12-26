# OGs In-House — Healthcare Digital Systems

Unified single-domain proposal hub, live tier demos, and Google AI Pro Credit-to-Revenue operating system for Amravati clinics, pathology labs, and hospitals.

## What’s Inside
- **`portal/`** — **Deploy this folder** for your single live domain (`index.html` + `assets/` with doctor portraits and hospital hero photo). Includes 4 distinct interactive demos (`#demo-addon`, `#demo-clinic`, `#demo-lab`, `#demo-hospital`), English/Marathi/Hindi live switching, Patient Cost Estimator, and live `?clinic=Name&area=Area` URL personalization.
- **`index.html`** — Google AI Pro (Jio Bundle) Credit-to-Revenue Control Center.
- **`PLAYBOOK.md`** — General credit-pool monetization playbook.
- **`amravati-outreach-kit.md`** — Amravati campaign scripts, pricing & Deep Research prompts.
- **`EXECUTION_PLAN.md`** — 30-day execution roadmap summary.
- **`clinic-demo/` & `client-plans/`** — Standalone reference templates.

## Auto-Deploy Setup (Cloudflare Pages / Netlify / GitHub Pages)
Push to `main` to automatically update the live portal everywhere.

- **Cloudflare Pages:** Connect this GitHub repo → Build output directory: `portal` (leave build command blank).
- **GitHub Pages:** Settings → Pages → Source: GitHub Actions (workflow included at `.github/workflows/deploy-pages.yml`).
