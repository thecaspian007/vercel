# Deployment & Maintenance Guide

This guide covers local development, GitHub setup, production deployment, custom domain configuration, resume updates, and ongoing maintenance for your Next.js portfolio.

---

## Hosting Comparison: Vercel vs. GitHub Pages vs. Cloudflare Pages

| Platform | Next.js App Router Support | Setup Effort | Pros | Limitations / Trade-offs |
| --- | --- | --- | --- | --- |
| **Vercel (Recommended)** | Native, zero-config | Lowest | Built by the Next.js team; automatic preview deployments per PR/branch; seamless handling of App Router, `sitemap.ts`, `robots.ts`, and `next/font`; instant rollbacks. | Hobby tier is for personal/non-commercial use; usage limits apply and pricing terms can change over time. |
| **Cloudflare Pages** | Supported via adapter (`@opennextjs/cloudflare` or static export) | Medium | Generous bandwidth limits on free tier, global edge CDN, integrates cleanly if your domain DNS is already on Cloudflare. | Requires configuring an adapter or static export; some newer Next.js features lag behind native Vercel support. |
| **GitHub Pages** | Static export only (`output: "export"`) | Medium–High | Free hosting directly from your GitHub repo for static HTML/CSS/JS bundles. | Requires adding `output: "export"` in `next.config.ts` and a GitHub Actions workflow; no Node server runtime; dynamic server features are unavailable. |

**Recommendation:** **Vercel** is the most appropriate choice for this Next.js App Router codebase because it requires zero build adapters, supports `sitemap.ts`, `robots.ts`, `next/font/google`, and automatic GitHub preview/production deployments out of the box.

---

## A. Local Development

### Prerequisites
- **Node.js:** `v20.x` LTS or newer (verified with Node `v20.20.2` and npm `10.8.2`).
- **Git:** Installed and configured locally.

### Commands

```bash
# 1. Navigate to the portfolio repository
cd "/Users/sumeet/Desktop/Code Repos/portfolio"

# 2. Install dependencies
npm install

# 3. Copy environment template and configure your canonical URL
cp .env.example .env.local
# Edit .env.local if needed: NEXT_PUBLIC_SITE_URL=http://localhost:3000

# 4. Run the development server
npm run dev
```

Visit `http://localhost:3000`.

### Running Quality Checks & Testing Production Locally

```bash
# TypeScript type checking
npm run typecheck

# ESLint checks
npm run lint

# Create production build
npm run build

# Serve the production build locally
npm run start
```

Open `http://localhost:3000` and verify navigation, theme toggle (light/dark + refresh persistence), `/work` category filters, `/work/[slug]` diagrams, `/writing/[slug]`, `/resume`, and `/contact`.

---

## B. GitHub Repository Setup

Your local workspace already has `origin` configured to `https://github.com/thecaspian007/portfolio.git` on branch `main`. If you are setting up from scratch or verifying your remote:

```bash
# 1. Ensure Git is initialized and default branch is main
git init
git branch -M main

# 2. Verify .gitignore is present (excludes node_modules, .next, .env*.local)
cat .gitignore

# 3. Stage all project files
git add .

# 4. Inspect what will be committed (confirm no secrets or .env files are staged)
git status

# 5. Create your initial commit
git commit -m "feat: build senior software engineer portfolio"

# 6. If remote 'origin' is not yet set, add your GitHub repository URL:
# git remote add origin https://github.com/thecaspian007/portfolio.git

# 7. Verify remote and push to main
git remote -v
git push -u origin main
```

---

## C. Vercel Deployment (Step-by-Step)

1. **Create / Sign In to Vercel:** Go to [vercel.com](https://vercel.com) and sign in with your **GitHub** account (`thecaspian007`).
2. **Import Repository:**
   - Click **Add New… → Project**.
   - Grant Vercel access to your `thecaspian007/portfolio` repository (either all repos or selectively just `portfolio`).
   - Click **Import** next to `portfolio`.
3. **Configure Project Settings:**
   - **Framework Preset:** `Next.js` (auto-detected).
   - **Root Directory:** `./` (leave as repository root).
   - **Build Command:** `npm run build` (default).
   - **Output Directory:** `.next` (default).
   - **Install Command:** `npm install` (default).
4. **Configure Environment Variables:**
   - Add `NEXT_PUBLIC_SITE_URL` set to your Vercel URL initially (e.g., `https://your-project.vercel.app`), then update it to your custom domain (e.g., `https://sumeetsingh.dev`) once DNS is live.
5. **Deploy:** Click **Deploy**. Vercel builds the app and provides a live `.vercel.app` URL within ~1–2 minutes.
6. **Preview vs. Production Deployments:**
   - Every push to `main` triggers a **Production Deployment** automatically.
   - Every push to a feature branch or Pull Request creates an isolated **Preview Deployment** URL so you can test changes before merging to `main`.
7. **Updating the Website:**
   ```bash
   git add .
   git commit -m "docs: update case study or article"
   git push origin main
   ```
   Vercel automatically detects the commit on `main`, rebuilds, and promotes the new version with zero downtime.

---

## D. Custom Domain Setup

1. **Choose & Purchase a Domain:** Register a domain (e.g., `sumeetsingh.dev`, `sumeetsingh.in`, or `sumeetsingh.me`) via a registrar such as Cloudflare Registrar, Namecheap, Porkbun, or Google/Squarespace Domains.
2. **Add Domain in Vercel:**
   - Open your project in Vercel → **Settings → Domains**.
   - Enter your apex domain (e.g., `example.dev`) and optionally `www.example.dev`.
3. **Configure DNS Records (Use Vercel's Exact Values):**
   - Do **not** guess or hardcode DNS IPs. Copy the **exact DNS records** displayed in your Vercel **Settings → Domains** panel into your domain registrar's DNS dashboard:
     - **Apex domain (`@`):** Typically an `A` record pointing to the IP address shown by Vercel.
     - **Subdomain (`www`):** Typically a `CNAME` record pointing to the target hostname shown by Vercel.
     - **Alternative:** Point your registrar's **Nameservers** to Vercel if you want Vercel to manage all DNS records directly.
4. **Verify Ownership & HTTPS:**
   - If Vercel prompts for a `TXT` verification record, add it at your registrar.
   - Once DNS resolves, Vercel automatically provisions and renews **Let's Encrypt TLS/HTTPS certificates**.
5. **Primary Domain & Redirects:**
   - In Vercel **Settings → Domains**, choose either the apex domain (`example.dev`) or `www.example.dev` as primary and configure the other to redirect (`307`/`308`) to avoid duplicate SEO URLs.
   - Update `NEXT_PUBLIC_SITE_URL` in Vercel **Settings → Environment Variables** to `https://your-primary-domain` and trigger a redeploy so `sitemap.xml`, `robots.txt`, canonical links, and JSON-LD match your live domain.

---

## E. Resume Management

1. **Placement Path:** Place your CV PDF at:
   `public/resume/Sumeet_Singh_CV.pdf`
2. **How It Works:**
   - `src/lib/resume.ts` checks at build/render time whether `public/resume/Sumeet_Singh_CV.pdf` exists.
   - When present, `/resume` automatically displays the **Download Resume (PDF)** button (`download="Sumeet_Singh_CV.pdf"`) and embeds a live PDF preview (`<iframe>`), and the homepage Hero links directly to download it.
3. **Updating Your Resume:**
   - Overwrite `public/resume/Sumeet_Singh_CV.pdf` with the new PDF (keeping the exact filename).
   - Commit and push to `main`.
4. **Verification After Deployment:**
   - Visit `https://<your-domain>/resume` and click **Download Resume (PDF)**.
   - Visit `https://<your-domain>/resume/Sumeet_Singh_CV.pdf` directly in an incognito browser tab to confirm HTTP 200 and PDF rendering.

---

## F. Updating Projects, Articles, Diagrams & Profile Data

- **Add a new project case study:**
  1. Create `src/content/projects/<slug>.mdx` with YAML frontmatter (`slug`, `title`, `organization`, `role`, `timeline`, `priority`, `featured`, `categories`, `summary`, `problemStatement`, `contribution`, `keyOutcome`, `stack`, `metrics`, `relatedArticles`, `relatedProjects`).
  2. Follow the 14-section case study template used in existing `.mdx` files.
  3. Run `npm run build` to verify static route generation (`/work/<slug>`).
- **Add a new technical article:**
  1. Create `src/content/writing/<slug>.mdx` with frontmatter (`slug`, `title`, `summary`, `publishedAt`, `readingTime`, `tags`, `relatedProjects`, `featured`).
  2. If promoting a topic from `src/content/data/planned-writing.ts`, remove its entry from `plannedArticles`.
- **Add architecture diagrams:**
  - Use `<MermaidDiagram title="..." caption="..." chart={`...`} />` directly inside any `.mdx` file, or add a custom SVG variant in `src/components/diagrams/ArchitectureDiagrams.tsx`.
- **Update skills, experience, achievements, or bio:**
  - Skills: `src/content/data/skills.ts`
  - Experience & Achievements: `src/content/data/experience.ts`
  - Hero, Snapshot Metrics, Education, Philosophy: `src/content/data/profile.ts`
  - Additional open-source/hackathon projects: `src/content/data/additional-projects.ts`

---

## G. Troubleshooting

- **Failed builds (`npm run build`):**
  - Run `npm run typecheck` and `npm run lint` locally to catch TypeScript or ESLint errors before pushing.
  - Check MDX frontmatter YAML syntax (unquoted colons inside titles/summaries often break YAML parsing; wrap strings containing `:` in double quotes).
- **Broken image or asset paths:**
  - All files under `public/` are served from `/` (e.g., `public/resume/Sumeet_Singh_CV.pdf` → `/resume/Sumeet_Singh_CV.pdf`). Never include `/public/` in URLs.
- **Missing routes / 404 on `/work/[slug]` or `/writing/[slug]`:**
  - Verify the `.mdx` filename/frontmatter `slug` matches the URL and rebuild (`generateStaticParams` reads `src/content/` at build time).
- **DNS propagation issues:**
  - DNS `A`/`CNAME` changes can take from a few minutes up to 24–48 hours depending on previous TTLs. Verify propagation with `dig yourdomain.com` or `nslookup yourdomain.com` and ensure no conflicting `AAAA` or old `A` records remain.
- **Resume download issues:**
  - Confirm exact case-sensitive path: `public/resume/Sumeet_Singh_CV.pdf` (Linux/Vercel build servers are case-sensitive even though macOS defaults to case-insensitive).
- **Theme rendering flash or diagram contrast issues:**
  - Check that `ThemeProvider` and the inline initialization script in `src/app/layout.tsx` remain intact and `suppressHydrationWarning` stays on `<html>`.
  - Use CSS variables (`var(--bg-surface)`, `var(--text-primary)`) rather than hardcoded hex colors in new components.

---

## H. Cost and Maintenance

- **Free Tiers (Subject to Provider Changes):**
  - Vercel Hobby, Cloudflare Pages Free, and GitHub Pages currently offer free tiers for personal portfolios, though **pricing, bandwidth quotas, and free-tier terms can change over time**. Review current provider limits periodically.
- **Potential Paid Costs:**
  - **Custom domain registration/renewal:** Typically ~\$10–\$20/year depending on the TLD (`.dev`, `.com`, `.me`, `.in`).
  - **Commercial/Team hosting upgrades:** Required if you later convert the site to a commercial team organization or exceed free-tier bandwidth/build limits.
- **Asset & Ongoing Maintenance:**
  - Keep images and diagrams lightweight (prefer inline SVGs / Mermaid or compressed WebP/AVIF).
  - Run `npm outdated` periodically to apply Next.js, React, and dependency security patches, and verify `npm run build` after updates.

