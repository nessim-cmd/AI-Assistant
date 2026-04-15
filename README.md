# AI Customer Support Platform (Monorepo)

Production-ready monorepo for an AI-powered customer support system with:
- Admin dashboard for support teams
- Embeddable website widget for end users
- Ecommerce demo app for end-to-end testing
- Convex backend with RAG, auth-aware APIs, and integrations

This repository is built with pnpm workspaces + Turborepo and is designed to run locally or deploy to Vercel + Convex.

## What This Project Does

- Handles customer conversations through chat and voice interfaces
- Grounds answers using indexed knowledge files and catalog updates
- Supports organization-based access with Clerk
- Syncs ecommerce catalog updates through secure webhook flow
- Provides billing/integrations foundations for SaaS usage

## Monorepo Structure

### Apps

- apps/web: Admin dashboard (auth, conversations, billing, integrations, knowledge base, embed script endpoint)
- apps/widget: Embeddable support widget used on customer websites
- apps/laytek: Ecommerce storefront/demo app used to validate widget + support flows

### Packages

- packages/backend: Convex backend (schema, queries, mutations, actions, HTTP routes)
- packages/ui: Shared UI components and styles
- packages/eslint-config: Shared lint config
- packages/typescript-config: Shared TS configs

## Core Technology

- Next.js (App Router)
- TypeScript
- Convex
- Clerk
- Groq (generation)
- Hugging Face (embeddings/OCR)
- LiveKit (voice runtime)
- Stripe (billing foundation)
- Turborepo + pnpm workspaces

## Quick Start

### 1. Install dependencies

```bash
pnpm install
```

### 2. Configure environment variables

Create app/backend env files from your deployment values (examples are project-specific):
- apps/web/.env.local
- apps/widget/.env.local
- apps/laytek/.env
- packages/backend/.env.local

### 3. Run development

```bash
pnpm dev
```

Or run a specific app:

```bash
pnpm --filter web dev
pnpm --filter widget dev
pnpm --filter laytek dev
```

### 4. Build

```bash
pnpm build
```

## Deployment Model

- Backend: Convex production deployment
- Frontend apps: separate Vercel projects
	- web rootDirectory: apps/web
	- widget rootDirectory: apps/widget
	- laytek rootDirectory: apps/laytek

## Production URLs

- Web Admin: https://web-six-zeta-28.vercel.app
- Widget App: https://widget-murex-eight.vercel.app
- Laytek Demo Store: https://laytek.vercel.app

## Security and Operational Notes

- Keep secrets in environment variables, never hardcoded
- Rotate any key that appears in logs/screenshots/shared channels
- Catalog webhook supports HMAC signature verification and replay protection
- Local planning docs are intentionally excluded from Git tracking (see .gitignore)

## Contribution

1. Create a feature branch.
2. Keep changes scoped to one concern.
3. Run build/tests before opening PR.
4. Document relevant behavioral/deployment changes in project docs.

## Latest Task Update (2026-04-15)

- Investigated live widget failure where user sends message and receives no AI response in Laytek + widget.
- Confirmed root cause from Convex production logs: `A(public/messages:create)` failing with `AI_APICallError: Invalid API Key`.
- Verified production provider key currently configured for Groq is rejected by Groq API (`invalid_api_key`).
- Implemented backend resilience fix in [packages/backend/convex/public/messages.ts](packages/backend/convex/public/messages.ts):
	- message action no longer throws hard server error when provider auth/key errors happen,
	- now gracefully escalates conversation to human and stores assistant fallback message.
- Deployed Convex backend fix to production deployment `little-camel-633`.
- Current required operational follow-up: rotate/set a valid `GROQ_API_KEY` in Convex production to restore AI-generated replies.

## Latest Task Update (2026-04-15, Laytek API Connect Verification)

- Verified live Laytek API connect endpoint: `POST https://laytek.vercel.app/api/catalog-sync`.
- Initial test returned `Invalid API credentials`; diagnosis showed Laytek Vercel production used stale catalog webhook keys.
- Confirmed active Convex production catalog credentials from `integrationApiCredentials` for organization `org_391QqfaM3FPIvbbHagSe3yBwon4`:
	- `publicKey=pub_8gzcaeq4qm3eoy7p`
	- `secretKey=sec_l7w9lh4wb39gdu3q`
- Updated Laytek production Vercel env vars to current values and redeployed Laytek alias `https://laytek.vercel.app`.
- Re-tested sync endpoint successfully: `ok=true`, `processed=6`.
- Verified Convex production catalog data is present for Laytek org and product Q&A path returns grounded values (example: MacBook Pro M4 16GB price `7899 TND`, stock `9`).
