# Content Review & Verification Checklist

This document tracks every placeholder, external limitation, and detail that requires your confirmation before sharing the portfolio widely with recruiters and hiring managers.

---

## 1. Resume PDF Asset (Active)

- **Status:** Active (`public/resume/Sumeet_Singh_CV.pdf` populated from `https://raw.githubusercontent.com/thecaspian007/thecaspian007/main/assets/Sumeet_Singh.pdf`).
- **Behavior:** `/resume` serves the embedded PDF preview (`<iframe>`) and direct Download button, and the Homepage Hero links directly to download `/resume/Sumeet_Singh_CV.pdf`.
- **Note:** Whenever you update `assets/Sumeet_Singh.pdf` in `thecaspian007/thecaspian007`, copy the updated file to `public/resume/Sumeet_Singh_CV.pdf` and push to keep the embedded viewer and direct download in sync.

---

## 2. LinkedIn & External Source Constraints

- **LinkedIn (`https://www.linkedin.com/in/sumeet-singh-724839133/`):** Automated scraping/fetching of LinkedIn is auth-gated and was intentionally not bypassed. Career dates, titles, education, and achievements rely strictly on the verified details you provided plus public GitHub repositories.
- **GitHub Repositories Inspected (`https://github.com/thecaspian007`):**
  - Verified active/non-empty repos linked on the site: `FishyWatch-O-rielly-Katas-24`, `elixir-projects` (`twitty`), `python-projects`, `video-calling-app`, `payment-gateway`, `java-lld-practice`.
  - Empty public repos (`high-level-designs`, `mcp`) were intentionally **not** featured.

---

## 3. Items Requiring Your Confirmation

### A. SiftHub — Enterprise AI SaaS (`/work/enterprise-ai-saas`)
- **TODO / Confirm:** Are there any non-confidential engineering metrics you would like to add (e.g., connector sync frequency, document volume processed, or P95 API latency improvements)?
- **TODO / Confirm:** Which specific sub-modules did you personally lead vs. collaborate on with the team (e.g., licensing/entitlements, RBAC, immutable snapshots, specific connectors, RAG ingestion)?
- **TODO / Confirm:** Should any specific LLM/agentic tooling (`AWS Bedrock`, `LangGraph`, `MCP`, `Langfuse`) be explicitly linked to SiftHub vs. kept in the general Technical Expertise section?

### B. IDfy — Real-Time Video KYC (`/work/real-time-video-kyc`)
- **TODO / Confirm:** Are you comfortable naming Amex, Amazon Pay, HDFC Bank, PhonePe, and Federal Bank publicly on your portfolio, or would you prefer anonymized descriptions (e.g., "Tier-1 Indian banks and fintechs")? (Currently included per your specification.)
- **TODO / Confirm:** Confirm the exact division of responsibilities you personally owned across WebRTC signaling, Janus integration, RabbitMQ workflows, and ClickHouse/Logstash observability.

### C. IDfy — RBI Video KYC Review Workflow (`/work/rbi-review-workflow`)
- **TODO / Confirm:** Confirm the timeline range (`2022 – 2024` is used broadly within your IDfy tenure) and whether you want to specify your exact individual contribution to the 2K → 25K capacity and 2 days → <5 minutes turnaround gains.

### D. IDfy — Custom Domain Infrastructure (`/work/custom-domain-infrastructure`)
- **TODO / Confirm:** Confirm whether TLS automation used Kubernetes `cert-manager` (ACME/Let's Encrypt) or managed cloud certificates, and which cloud ingress controller (e.g., NGINX Ingress, AWS ALB, GKE Ingress) was used—if safe to share.
- **TODO / Confirm:** Are there safe, non-confidential adoption numbers (e.g., number of enterprise custom domains supported) you want included?

### E. Achievements & Hackathons (`/about` and `/work`)
- **IDfy Bigg Hack — PII Data Vault Winner:** Currently described at a high level without inventing implementation details. Add a 2–3 sentence summary of the architecture/tech stack if you want it featured more prominently.
- **AWS Certification Training:** Confirm whether this was training completion or a specific active AWS certification credential (name/year/badge link) so it is phrased accurately.
- **15 GCP Skill Badges:** Add your Google Cloud Skills Boost public profile URL if you would like recruiters to verify the badges directly.

### F. Production Domain & Canonical URL
- Update `NEXT_PUBLIC_SITE_URL` in `.env.local` and Vercel environment variables from the default placeholder `https://sumeetsingh.dev` to your actual custom domain once purchased and connected.

### G. Planned Technical Writing (`/writing`)
- Three complete, deep-dive articles are published (`designing-multi-tenant-saas-architecture`, `message-delivery-retries-and-idempotency`, `scaling-real-time-video-communication-systems`).
- Seven additional topics are listed as structured **Outline / Planned** cards so recruiters see your engineering breadth without shallow filler content. Replace or publish them incrementally as MDX files in `src/content/writing/`.

