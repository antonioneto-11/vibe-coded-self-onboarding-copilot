# DealMaker Self-Onboarding Prototype

A mid-to-high fidelity interactive prototype of DealMaker's future self-service onboarding experience, built for stakeholder alignment and engineering scoping.

## Stack

- [SvelteKit 2](https://kit.svelte.dev/) + Vite
- [Tailwind CSS](https://tailwindcss.com/)
- DealMaker Catalyst design system (snapshot)
- No backend, no auth — all mock data

## Running locally

```bash
npm install   # first time only
npm run dev   # opens at http://localhost:5174
```

## Screens

### New Customer Intake
| # | Screen | Path |
|---|--------|------|
| 1 | Welcome | `/onboarding/new-customer/welcome` |
| 2 | Seed Inputs + AI Kickoff | `/onboarding/new-customer/get-started` |
| 3 | Company Details | `/onboarding/new-customer/company-details` |
| 4 | Document Uploads + Extraction | `/onboarding/new-customer/documents` |
| 5 | Offering Structure | `/onboarding/new-customer/offering` |
| 6 | Onboarding Hub | `/onboarding/new-customer/hub` |

### Post-Intake
| # | Screen | Path |
|---|--------|------|
| 7 | Onboarding Launchpad | `/onboarding/new-customer/launchpad` |
| 8 | Treasury / Stripe Connect | `/onboarding/new-customer/payment` |
| 9 | Due Diligence + BD Review | `/onboarding/new-customer/due-diligence` |
| 10 | Simplified BIP Form | `/onboarding/new-customer/bip` |
| 11 | Form C Builder with AI Draft | `/onboarding/new-customer/form-c` |
| 12 | Pre-launch QA / Test-live Mode | `/onboarding/new-customer/pre-launch` |
| 13 | Creative & Strategy | `/onboarding/new-customer/creative-strategy` |

### Company Profile
| # | Screen | Path |
|---|--------|------|
| 13 | Company Profile (Canonical Record) | `/onboarding/company-profile` |

### Re-raise
| # | Screen | Path |
|---|--------|------|
| 14 | Re-raise Launchpad | `/onboarding/re-raise/14` |
| 15 | Re-raise Intake — Change Detection | `/onboarding/re-raise/15` |

### IM
| # | Screen | Path |
|---|--------|------|
| 16 | IM Dashboard | `/onboarding/im/16` |
| 17 | AI-drafted Follow-up Email | `/onboarding/im/17` |

### Copilot Portal (new)
| # | Screen | Path |
|---|--------|------|
| — | AI Advisor Copilot | `/copilot` |

The Copilot Portal is a 6-phase AI advisor flow covering: setup & details, document uploads, Form C review, escrow linking, BD review, and technical setup — all driven through a conversational advisor panel with smart nudges and inline editing.

## Key files

- `PROTOTYPE_BRIEF.md` — source of truth for all screens, mock data, and annotations
- `CLAUDE.md` — coding conventions, component aliases, what to use/avoid
- `src/routes/onboarding/` — all onboarding prototype screens
- `src/routes/copilot/` — Copilot Portal prototype
- `catalyst/components/` — DealMaker Catalyst design system snapshot
