# Faiza Islam – Portfolio (Next.js 15, Tailwind 4, Framer Motion)

## Run
```
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL
npm run dev                  # http://localhost:3000
npm run build
```
## Edit content (all in `src/data/`)
- `personal.ts`: contact details, `photo` (put image in `public/images/profile/`), `cvUrl` (put PDF in `public/files/`; buttons hide while empty)
- `social-links.ts`: add/remove URLs (empty URL = hidden)
- `projects.ts`: add projects, images in `public/images/projects/`
- `translations.ts`: English/Bangla text, services, skills, FAQ
## Contact form
No email service is needed. The form checks the fields, then opens the visitor's email app (or WhatsApp) with the message prefilled, addressed to the email/number in `src/data/personal.ts`.

## Deploy
1. `git init && git add . && git commit -m "init"`, create a GitHub repo, `git push`.
2. vercel.com → Add New Project → import the repo.
3. Add `NEXT_PUBLIC_SITE_URL` under Environment Variables → Deploy.
4. Custom domain: Project → Settings → Domains → add domain, set the DNS records Vercel shows, then update `NEXT_PUBLIC_SITE_URL` and redeploy.
