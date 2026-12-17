# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Two audiences, weighted equally:
- **Clienti freelance**: software house e aziende che cercano un backend developer a P.IVA, full-remote, per progetti medio-lunghi.
- **Recruiter e tech lead**: chi valuta un profilo per un'assunzione o un contratto, spesso in pochi minuti e arrivando da LinkedIn o GitHub.

Both need to understand quickly what Kevien builds, how he reasons about systems, and how to contact him or download the CV.

## Product Purpose
Personal portfolio / CV site of Kevien Damico, Backend Developer (Java/Spring, Node.js/TypeScript). Success is a visitor who leaves convinced of his backend and architecture skills and either downloads the CV or gets in touch.

## Positioning
A backend developer whose proof is system design, not UI screenshots: distributed architectures (Kafka, RabbitMQ), AWS infrastructure end-to-end, auth (Keycloak/OAuth2 PKCE), and a real production system he runs himself (the AI job-application pipeline).

## Operating Context
- Static site (HTML/CSS/vanilla JS bundled with webpack), deployed on GitHub Pages via GitHub Actions at keviendamico.github.io.
- Content in Italian.
- The "Progetti" grid is fetched live from the GitHub API (user `keviendamico`) and groups multi-repo systems into featured cards.

## Capabilities and Constraints
- No backend; no third-party runtime dependencies on the page.
- GitHub API unauthenticated limit (60 req/h): curated content must not depend on it.
- The job-hunter repository is private. Nothing from it may be published that exposes VPS addresses, internal subdomains, emails, tokens, IDs, or names of contacted/discarded companies; any screenshot must use fake or blurred data.

## Brand Commitments
- Name: Kevien Damico. Monogram "KD". Hero greeting "Hello, World! Sono".
- The job-hunter project appears under a descriptive name (e.g. "Pipeline di candidatura con AI e approvazione umana"), not as "job-hunter" in the title.

## Evidence on Hand
- CV PDF: `kevien_damico_cv.pdf`. Photo: `img/kevien-damico-reduced.jpg`.
- Public repos: BFF stack (bff-gateway, bff-authorization), E-commerce event-driven Kafka (`ecommerce-ms-*`), E-commerce Spring Cloud (`ecommerce-spring-cloud*`).
- job-hunter facts (from its own session): runs 24/7 on a VPS; job ingestion from LinkedIn/Indeed via Apify (schedule below); AI classification with structured questions + threshold rule; Multica board with Claude Code agent; human approval before any email; spontaneous applications over ~1,600 non-overlapping zones, batches of max 35/day; weekly feedback review; ~160 vitest tests; Node 22/TS, PostgreSQL 17 + Drizzle, Docker Compose, Caddy, GitHub Actions self-hosted runner, Metabase. Solved incident: Postgres pool exhausted by advisory locks, fixed with dedicated connection + watchdog.
- job-hunter additional facts (confirmed by the job-hunter session and the user's own flow diagrams): LinkedIn ingestion every 2 hours between 08:00 and 20:00, Indeed every 24 hours; Google Maps company collection at night by zone, hourly enrichment (site crawl, AI check, email quality); afternoon batch, morning sends one at a time within a daily limit; dedup by provider job id or hash; prefilter with blacklist and excluded words; email vs manual-apply branch; failed sends go to Blocked with an alert; "the DB is the outbox" with idempotent, repeatable steps; automatic stop near the Apify spend limit; sending via Gmail SMTP with CV and signature; the agent writes the cover letter in the job ad's language; when an offer is discarded the reason written in the comment is saved, and every Monday the agent opens the weekly review proposing threshold/question/filter changes.
- Public repo facts (from READMEs/descriptions): BFF uses Redis-backed sessions, RS256 internal JWTs without PII, Spring Cloud Gateway/WebFlux and Spring MVC, PostgreSQL + Flyway. Kafka e-commerce uses shared Avro schemas (Maven library) with Schema Registry, topics with 3 partitions and 3 replicas, Config Server; also exists as `ecommerce-monorepo-kafka`.
- job-hunter actors (confirmed by the user): Apify, Multica, Vercel AI, Claude, Kevien Damico as human in the loop, Resend for the daily report, Gmail with an app password to send applications in his name. The user chose not to show the Postgres advisory-lock incident on the page.
- Certification: AWS Certified Solutions Architect – Associate (SAA-C03), earned 2026-12-17, verifiable at https://www.credly.com/badges/63592ac8-5bca-40d9-b0ba-26454a4a2487.
- No testimonials, client names, or metrics beyond the above. Do not invent any.

## Product Principles
1. Show how he thinks: architecture and trade-offs over feature lists.
2. Real over decorative: every visual explains a mechanism; no stock or generative "evocative" imagery.
3. Fast and dependable: static, light, works even when GitHub's API does not.
4. Privacy by default on private work.
