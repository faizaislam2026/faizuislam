# Faiza Islam – Portfolio (Next.js 15, Tailwind 4, Framer Motion, Resend)

## Run
```
npm install
cp .env.example .env.local   # add RESEND_API_KEY
npm run dev                  # http://localhost:3000
npm run build
```
## Edit content (all in `src/data/`)
- `personal.ts`: contact details, `photo` (put image in `public/images/profile/`), `cvUrl` (put PDF in `public/files/`; buttons hide while empty)
- `social-links.ts`: add/remove URLs (empty URL = hidden)
- `projects.ts`: add projects, images in `public/images/projects/`
- `translations.ts`: English/Bangla text, services, skills, FAQ
## Email
Create a free key at resend.com → API Keys → set `RESEND_API_KEY` (never `NEXT_PUBLIC_`). The default sender `onboarding@resend.dev` only delivers to your own Resend account email; verify a domain at Resend to use another sender.
## Deploy
1. `git init && git add . && git commit -m "init"`, create a GitHub repo, `git push`.
2. vercel.com → Add New Project → import the repo.
3. Add `RESEND_API_KEY`, `CONTACT_EMAIL`, `NEXT_PUBLIC_SITE_URL` under Environment Variables → Deploy.
4. Custom domain: Project → Settings → Domains → add domain, set the DNS records Vercel shows, then update `NEXT_PUBLIC_SITE_URL` and redeploy.
