# Sumeet Singh — Senior Software Engineer Portfolio

Production portfolio website for **Sumeet Singh**, Senior Software Engineer specializing in backend engineering, distributed systems, Java/Spring Boot, cloud-native architecture, real-time communication systems, and applied AI.

## Tech Stack

- **Framework:** Next.js (App Router) + React + TypeScript
- **Styling:** Tailwind CSS v4 + CSS custom properties (intentional Light & Dark themes with zero-flash initialization)
- **Content:** MDX (`next-mdx-remote/rsc` + `gray-matter` + `remark-gfm`) and strongly typed data modules
- **Diagrams:** Custom theme-aware inline SVG architecture diagrams + Mermaid (`mermaid`)
- **Icons:** `lucide-react`

## Routes

- `/` — About & landing page (Hero, Professional Snapshot, BITS Pilani Education, Career Journey, Technical Expertise, Technical Writing)
- `/work` — Project index with category filtering + additional open-source/hackathon projects
- `/work/[slug]` — Detailed engineering case studies with sticky TOC, diagrams, metrics, and trade-offs
- `/writing` — Technical writing index, Medium publications, and planned article outlines
- `/writing/[slug]` — Long-form technical articles with Java/Spring Boot code examples and diagrams
- `/resume` — Resume page with PDF preview/download (`public/resume/Sumeet_Singh_CV.pdf`) + full online summary
- `/contact` — Direct contact channels (email, LinkedIn, GitHub)
- `/sitemap.xml` & `/robots.txt` — Dynamic SEO sitemap and crawler rules

## Local Development

```bash
# Install dependencies (Node.js 20+ recommended)
npm install

# Run local dev server
npm run dev

# Type-check & lint
npm run typecheck
npm run lint

# Build & run production server
npm run build
npm run start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Adding Content

- **Case studies:** Add or edit `.mdx` files in `src/content/projects/`.
- **Technical articles:** Add or edit `.mdx` files in `src/content/writing/`.
- **Resume PDF:** Place your CV at `public/resume/Sumeet_Singh_CV.pdf`.
- **Profile, skills, experience:** Edit `src/content/data/profile.ts`, `skills.ts`, `experience.ts`, `additional-projects.ts`, and `planned-writing.ts`.

See [DEPLOYMENT.md](./DEPLOYMENT.md) for complete GitHub, Vercel, custom domain, and maintenance instructions, and [CONTENT_REVIEW.md](./CONTENT_REVIEW.md) for items flagged for confirmation.

