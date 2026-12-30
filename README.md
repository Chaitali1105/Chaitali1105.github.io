# Chaitali Mhetras — Developer Portfolio

A responsive Next.js App Router and TypeScript portfolio, with static export, custom CSS and Tailwind, Framer Motion, Lucide icons, a simulated command terminal, command palette, and separate case studies.

## Local development

```bash
npm ci
npm run dev
npm run lint
npm run typecheck
npm run build
```

The production build outputs static pages in `out/`. Edit `data/portfolio.ts` to change profile details, project information, credentials and links. No personal phone number or collaborator names are included. Project art is a conceptual architecture illustration rather than a product screenshot. Add real images in `public/` and update relevant components when available.

## Vercel

Create a Git repository and push the project (excluding .openai hosting metadata if desired). Import it in Vercel, choose the Next.js preset, use the standard build command, and enter your final site URL as `NEXT_PUBLIC_SITE_URL`. Set `NEXT_PUBLIC_VERCEL_METRICS=true` only on Vercel if using Vercel Analytics and Speed Insights. The site is static-export compatible and contains no secret keys.

The contact form opens a prefilled email draft rather than silently claiming delivery. For direct sending, implement a secure server-side email integration and remove static export. GitHub statistics are fetched from its public API with fallback to the profile link. External project and resume links may depend on the availability and permissions of their respective services.

## Content notes

Education and internship dates, CGPA, and application numbers use the supplied current resume. Patent applications are not described as granted. Manas Mitra is labeled in development. No group member names or fabricated stats, project screenshots, credential links or other assets are included.

## GitHub Pages hosting

The production website is hosted at https://chaitali1105.github.io/. GitHub Pages publishes the `docs/` folder from the `main` branch. The source is in the repository root.

After updating content, run:

```bash
npm ci
npm run lint
npm run typecheck
npm run build
rm -rf docs
cp -r out docs
touch docs/.nojekyll
git add .
git commit -m "Update portfolio"
git push
```

The `.nojekyll` file preserves Next.js assets in the `_next` folder.
