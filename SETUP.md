# Self-Onboarding Prototypes — Setup & Deployment Guide

Complete record of everything done to deploy this app to AWS and the issues encountered along the way. Written to be consumed by both humans and automation agents.

---

## Table of Contents

1. [App Overview](#1-app-overview)
2. [Local Development](#2-local-development)
3. [Build Issues & Fixes](#3-build-issues--fixes)
4. [AWS Deployment (S3 Static Website)](#4-aws-deployment-s3-static-website)
5. [Infrastructure Decisions](#5-infrastructure-decisions)
6. [Terraform Files](#6-terraform-files)
7. [Deployment Steps](#7-deployment-steps)
8. [Cost Tracking](#8-cost-tracking)
9. [Auth (Optional)](#9-auth-optional)
10. [CI/CD (GitHub Actions)](#10-cicd-github-actions)
11. [Patterns for Automation](#11-patterns-for-automation)

---

## 1. App Overview

- **Framework:** SvelteKit 2 with `@sveltejs/adapter-static`
- **Build tool:** Vite 5
- **UI:** Catalyst design system (snapshot from `dealmaker-rails`) + Tailwind CSS
- **State:** Svelte reactive state (`let`, `$:`, `writable()`) — no backend
- **Data:** Hardcoded fixtures, no database, no API calls
- **Purpose:** UI prototypes for the PM team — not production code
- **Output:** Static HTML/CSS/JS in `build/` directory

---

## 2. Local Development

```bash
npm install   # first time only
npm run dev
```

Opens at `http://localhost:5174`. Hot-reloads on save.

### Production build

```bash
npm run build
npm run preview   # preview the production build locally
```

---

## 3. Build Issues & Fixes

### Issue 1: TypeScript `as` casts with union types break `vite build`

**Error:** `ParseError: Unexpected token` at expressions like `opt.v as 'yes' | 'no'`

**Cause:** Svelte's template parser interprets the `|` character in TypeScript union types (e.g., `'yes' | 'no'`) as a Svelte template pipe. This only happens during `vite build` (full ahead-of-time compilation), not during `vite dev` (on-demand HMR transformation).

**File:** `src/routes/onboarding/new-customer/bip/+page.svelte`

**Patterns that broke:**
```svelte
<!-- BROKEN — Svelte parser sees | as pipe -->
on:click={() => { owner.isSigner = opt.v as 'yes' | 'no'; ... }}
on:click={() => { person.taxIdType = opt.v as TaxIdType; ... }}
on:click={() => { person.usCitizen = opt.v as YesNo; ... }}
```

**Fix:** Remove the type assertions — unnecessary for a prototype:
```svelte
<!-- FIXED -->
on:click={() => { owner.isSigner = opt.v; ... }}
on:click={() => { person.taxIdType = opt.v; ... }}
on:click={() => { person.usCitizen = opt.v; ... }}
```

**Why dev mode works but build doesn't:** Vite's dev server uses hot module replacement (HMR) which transforms files on-demand with a lighter processing pipeline. `vite build` runs the full Svelte compiler ahead of time, including the template parser that chokes on `|` inside `{...}` expressions. Same code, different compilation path.

**5 instances fixed** — 1 `TaxIdType` cast, 2 `YesNo` casts, 2 `'yes' | 'no'` literal union casts.

**Pattern to avoid:** Never use TypeScript `as` casts with union types (`|`) inside Svelte template expressions (`{...}`). If you need a cast, extract it to a function in the `<script>` block.

---

## 4. AWS Deployment (S3 Static Website)

### Architecture

```
Internet → Cloudflare DNS (HTTPS) → S3 website endpoint (HTTP)
```

That's it. No containers, no servers, no load balancers, no tunnels.

- **S3** hosts the static build output (`build/` directory)
- **Cloudflare** provides HTTPS and a custom domain via DNS CNAME (`dealmaker-labs.com` is already on Cloudflare)
- **GitHub Actions** builds and syncs to S3 on every push to `main`

### Why not Fargate/containers?

The initial plan used ECS Fargate + Cloudflare Tunnel (matching the spacejam/morpheus pattern). This was overkill:

| | Fargate | S3 |
|---|---|---|
| Monthly cost | ~$12 | ~$0.10 |
| Resources | 24 Terraform resources | 7 Terraform resources |
| Complexity | Docker, nginx, ECS, subnets, NAT, IAM roles, secrets | S3 bucket + IAM role |
| Deploy time | ~5 min (build image, push ECR, ECS stabilize) | ~30 sec (build, s3 sync) |
| Files needed | Dockerfile, nginx.conf, docker-compose.yml, .dockerignore, deploy.sh | deploy.sh |

Fargate made sense for spacejam (Next.js server + database + API keys) and morpheus (Next.js server + API keys). For a static site with no backend, S3 is the right tool.

### AWS services used

| Service | Purpose |
|---|---|
| S3 | Static file hosting with website configuration |
| IAM (OIDC) | GitHub Actions role for `s3 sync` |
| AWS Budgets | Monthly spend alerts ($10/mo ceiling) |

---

## 5. Infrastructure Decisions

### Why S3 static website hosting (not CloudFront)

CloudFront would add HTTPS with a custom domain and caching. We don't use it because:
- The AWS account doesn't have CloudFront permissions
- Cloudflare DNS already provides HTTPS when proxying the S3 website endpoint
- CDN caching is unnecessary for a low-traffic prototype

### Why Cloudflare DNS for HTTPS

`dealmaker-labs.com` is already managed by Cloudflare (spacejam and morpheus use it). Adding a proxied CNAME record gives us:
- HTTPS termination at Cloudflare edge (free)
- Custom domain (`onboarding.dealmaker-labs.com`)
- DDoS protection
- No AWS-side TLS configuration needed

### SPA fallback via S3 error document

`adapter-static` with `fallback: 'index.html'` generates a single `index.html` that handles client-side routing. S3's error document is set to `index.html`, so any 404 (e.g., `/onboarding/new-customer/1`) returns `index.html` which lets SvelteKit's client-side router handle the URL.

Note: S3 returns HTTP 404 status with the `index.html` body. Cloudflare may cache this. If caching becomes an issue, add a Cloudflare page rule to bypass cache.

---

## 6. Terraform Files

All in `infrastructure/terraform/onboarding-dev/`:

| File | Purpose |
|---|---|
| `provider.tf` | AWS provider v5.20.1, S3 backend, `default_tags` for cost tracking |
| `variables.tf` | Input variables (app_name, subdomain, budget, github_repo) |
| `onboarding-dev.auto.tfvars` | Dev values (budget $10/mo, alert emails) |
| `s3.tf` | S3 bucket, website config, public access, bucket policy |
| `github_actions.tf` | OIDC IAM role for GitHub Actions (S3 sync permissions) |
| `cost_tracking.tf` | AWS Budget ($10/mo) with alerts at 80% and 100% |
| `outputs.tf` | Website URL, bucket name, Cloudflare CNAME target |

### Conventions followed from existing infra

| Convention | How we matched it |
|---|---|
| S3 backend + DynamoDB locking | `bucket = "dealmaker-terraform-states"`, `dynamodb_table = "tf_state_lock"` |
| AWS profile | `dealmaker_dev` |
| Region | `ca-central-1` |
| OIDC for GitHub Actions | Reuses shared OIDC provider, new IAM role scoped to this repo |
| Cost tags | `App = onboarding`, `CostCenter = onboarding`, `Environment = dev` |

---

## 7. Deployment Steps

### Prerequisites

- AWS CLI with `dealmaker_dev` profile configured
- Terraform >= 1.5 installed
- Access to Cloudflare DNS dashboard for `dealmaker-labs.com`

### Step 1: Terraform

```bash
cd infrastructure/terraform/onboarding-dev
export AWS_PROFILE=dealmaker_dev

terraform init
terraform plan
terraform apply
```

Note the outputs — you'll need `cloudflare_cname_target` for DNS setup.

### Step 2: Cloudflare DNS

1. Go to Cloudflare dashboard → `dealmaker-labs.com` → DNS
2. Add a CNAME record:
   - **Name:** `onboarding`
   - **Target:** the `cloudflare_cname_target` output from Terraform (e.g., `onboarding-prototypes-dev.s3-website.ca-central-1.amazonaws.com`)
   - **Proxy status:** Proxied (orange cloud) — this enables HTTPS
3. Wait for DNS propagation (~1 min with Cloudflare)

### Step 3: First deploy

```bash
# Build and sync to S3
./deploy.sh
```

Or push to `main` on GitHub — the Actions workflow auto-deploys.

### Step 4: Verify

- **S3 direct:** `http://onboarding-prototypes-dev.s3-website.ca-central-1.amazonaws.com`
- **Custom domain:** `https://onboarding.dealmaker-labs.com`

### Subsequent deployments

```bash
# Local
./deploy.sh

# Or just push to main — GitHub Actions auto-deploys
git push origin main
```

---

## 8. Cost Tracking

### Cost allocation tags

Every resource is auto-tagged via `default_tags` in `provider.tf`:
- `App = onboarding`, `Environment = dev`, `ManagedBy = terraform`, `CostCenter = onboarding`

### AWS Budget ($10/month)

Email alerts at:
- 80% actual ($8) — warning
- 100% actual ($10) — over budget

### Cost estimate

| Resource | Monthly |
|---|---|
| S3 storage (< 100MB) | ~$0.01 |
| S3 requests (~1000/month) | ~$0.01 |
| Cloudflare DNS + HTTPS | Free |
| **Total** | **~$0.10** |

---

## 9. Auth (Optional)

### Current state

**No authentication.** The prototype is publicly accessible.

### Adding Cloudflare Zero Trust SSO later

If you want to restrict access to `@dealmaker.tech` emails, the recommended approach is to switch from S3 direct hosting to the Fargate + Cloudflare Tunnel pattern used by spacejam and morpheus. See `../dealmaker-stoda/SETUP.md` for the full pattern.

Alternatively, Cloudflare can add access rules to proxied DNS records without changing the backend — check Cloudflare Access → Applications in the Zero Trust dashboard.

---

## 10. CI/CD (GitHub Actions)

### Overview

Automated deployment via GitHub Actions on merge to `main`. No Docker, no ECR, no ECS — just `npm run build` and `aws s3 sync`.

### Files

| File | Purpose |
|---|---|
| `.github/workflows/deploy.yml` | Build and deploy on merge to main |
| `deploy.sh` | Local deploy script |
| `infrastructure/terraform/onboarding-dev/github_actions.tf` | OIDC IAM role for GitHub Actions |

### Workflow

```
Push to main → checkout → npm ci → npm run build → AWS OIDC auth → s3 sync → done
```

- **Trigger:** push to `main` + manual `workflow_dispatch`
- **Runner:** `ubuntu-latest` (no ARM64 needed — no Docker build)
- **Auth:** OIDC → `onboarding_dev-github-actions` IAM role
- **Deploy:** `aws s3 sync build/ s3://onboarding-prototypes-dev --delete`
- **Time:** ~30 seconds

### IAM permissions

The GitHub Actions role (`onboarding_dev-github-actions`) has minimal S3-only permissions:

| Permission | Scope | Purpose |
|---|---|---|
| `s3:PutObject` | `onboarding-prototypes-dev/*` | Upload files |
| `s3:DeleteObject` | `onboarding-prototypes-dev/*` | Remove old files (`--delete` flag) |
| `s3:ListBucket` | `onboarding-prototypes-dev` | Required for `s3 sync` diffing |
| `s3:GetBucketLocation` | `onboarding-prototypes-dev` | Required for `s3 sync` |

### Local deploy

```bash
./deploy.sh   # npm run build && aws s3 sync build/ s3://bucket --delete
```

---

## 11. Patterns for Automation

Lessons learned deploying this static SvelteKit app.

### Static site deployment

1. **Use S3 for static sites, not Fargate** — containers are overkill when the output is pre-built HTML/CSS/JS. S3 is cheaper ($0.10 vs $12/month), simpler (7 vs 24 Terraform resources), and faster to deploy (30 sec vs 5 min).
2. **Use Cloudflare DNS for HTTPS when CloudFront isn't available** — if the domain is already on Cloudflare, a proxied CNAME record provides free HTTPS. No AWS-side TLS configuration needed.
3. **S3 error document handles SPA routing** — set the error document to `index.html` so that deep URLs (`/onboarding/new-customer/1`) return the SPA shell instead of 404.
4. **Don't use Docker for static sites** — multi-stage build with nginx works but adds unnecessary complexity. `npm run build && aws s3 sync` is simpler and faster.

### Svelte build gotchas

5. **Never use TypeScript `as` casts with union types in Svelte templates** — the `|` character breaks the Svelte template parser during `vite build`. `vite dev` doesn't catch this because it uses a lighter transformation pipeline.
6. **Always test `npm run build` before setting up CI/CD** — dev mode can mask compile errors that only appear in production builds.

### Cost optimization

7. **Right-size the deployment to the app** — a static prototype doesn't need the same infrastructure as a full-stack app. S3 for static, Fargate for servers.
8. **Share infrastructure where possible** — OIDC providers, S3 state backends, and DynamoDB lock tables are account-wide. Don't recreate them per app.

---

## Environment Variable Inventory

This app has **no environment variables**. It's a static site with no backend, no API keys, and no database.

---

## TODO

- [ ] **Run `terraform apply`** — infrastructure not yet provisioned
- [ ] **Create Cloudflare DNS CNAME** — `onboarding` → S3 website endpoint (proxied)
- [ ] **First deploy** — `./deploy.sh` or push to main
- [ ] **Transfer GitHub repo** — if not already under `DealMakerTech` org
