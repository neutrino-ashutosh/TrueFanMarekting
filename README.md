# truefan-site

Landing page for **truefan.info**: celebrity video ads for SMBs. Built with Next.js (App Router), TypeScript and Zod. Leads are saved to Supabase and can optionally be emailed to you.

## Run it locally

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

## Where things live

| To change | Edit |
| --- | --- |
| Any text, link, video, FAQ, phone, email | `src/content/site.ts` |
| Colours and spacing | `src/app/globals.css` (variables at the top) |
| The enquiry form | `src/components/LeadForm.tsx` |
| What gets validated and stored | `src/lib/lead-schema.ts`, `src/app/api/lead/route.ts` |
| Page order | `src/app/page.tsx` |

The two looping strips (celebrity faces, brand logos) are set in `marquees` in `site.ts`. For speed and reliability, download the images into `public/images/` and point `src` to `/images/<file>.webp`. Loop speed and height are props in `src/components/Showcase.tsx`.

To make a video vertical, add `ratio: "9 / 16"` to it in `site.ts`.

## Set up Supabase (leads)

1. Create a project at supabase.com.
2. SQL Editor, paste `supabase/schema.sql`, run it.
3. Project Settings > API: copy the **Project URL** and the **service_role** key into `.env.local`.
   The service_role key is a secret. It is read only on the server and must never go in code or in a `NEXT_PUBLIC_` variable.

## Optional: email alerts

Create a Resend account, then set `RESEND_API_KEY`. To send from your own address, verify the domain in Resend and set `LEAD_FROM_EMAIL`.

## Put it on GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<you>/truefa-site.git
git push -u origin main
```

## Deploy on Vercel

1. vercel.com > Add New > Project > import the GitHub repo. Framework is detected as Next.js.
2. Add the environment variables from `.env.example` (same names) before the first deploy.
3. Deploy. Every push to `main` redeploys automatically.
4. Settings > Domains: add `truefan.info` and `www.truefan.info`, then add the DNS records Vercel shows at your domain registrar.

Videos come from Gumlet. Ask the Gumlet account owner to allow `truefan.info`, `www.truefan.info` and your `*.vercel.app` preview address in the domain restrictions.
