# M. Fayyadh Abdurrahman: portfolio

Next.js (App Router), TypeScript and Tailwind CSS. English is served at `/`, Indonesian at `/id`.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the build
npm run typecheck
```

## Add photographs

Drop files into `public/images/<folder>/`, then rebuild. No code change is needed. Until a file
exists, the site shows a typographic panel in its place.

| Folder | File name | Where it appears | Suggested shape |
|---|---|---|---|
| `profile` | `portrait-cutout.png` | Hero, in front of the name (preferred) | transparent background, upright, head and shoulders |
| `profile` | `portrait.jpg` | Hero, behind the name, if there is no cut-out | upright, space above the head |
| `profile` | `about.jpg` | About collage | upright |
| `profile` | `menu.jpg` | Fullscreen menu picture wall | upright |
| `profile` | `footer.jpg` | Footer (falls back to `portrait.jpg`) | upright |
| any experience folder | `cover.jpg` | Experience preview, card and detail; project covers | landscape |
| any experience folder | any other name | Detail view (up to six), case study documentation | any |
| `oma` | `cover.jpg` | OMA project block | square or landscape |
| `bahtera-inauguration`, `unilever`, `magnum`, `euforia` | any names | Production reel with lightbox | landscape |
| `partners` | slug of the name, e.g. `nord-security.svg` | Partner line-up | logo that reads on dark slate |

Experience folders: `pharmasis`, `compsphere`, `compconnect`, `pufa-compsci`, `pufa-aism`, `setsail`, `mr-ms-president`,
`bahtera-inauguration`, `euforia`, `unilever`, `magnum`.

`jpg`, `png`, `webp`, `avif` and `svg` all work. Only add logos you are allowed to display.

## Motion

Scroll effects use GSAP and ScrollTrigger and live in `components/Motion.tsx`, driven by `data-`
attributes. Visitors who ask their system for reduced motion get a still page.

## Contact details

Edit `lib/site.ts`. An empty value hides that link. Setting `email` shows the copy-email button.

## Edit the text

All copy is in `lib/content/en.ts` and `lib/content/id.ts`. A case study section with an empty
`body` is not rendered; add paragraphs when you have the facts.

## Deploy to Vercel

1. Push this folder to a GitHub repository (`.gitignore` already excludes `node_modules` and builds).
2. In Vercel choose **Add New → Project**, import the repository and keep the Next.js defaults.
3. Set the environment variable `NEXT_PUBLIC_SITE_URL` to the final address, for example
   `https://yourdomain.com`. It drives canonical links, the sitemap and social previews.
4. Redeploy after setting it.

### Custom domain

In the Vercel project open **Settings → Domains**, add the domain, and create the DNS records
Vercel shows at your registrar (usually an `A` record for the root and a `CNAME` for `www`).
HTTPS is issued automatically once the records resolve. Then update `NEXT_PUBLIC_SITE_URL`.
