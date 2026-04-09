# Self-Service Onboarding — Prototype Brief
**For:** Claude Code session building the interactive prototype
**Owner:** Richard Strauss, Product Lead
**Date:** April 8, 2026
**Purpose:** Stakeholder value alignment + engineering effort scoping for HL solutioning

---

## 1. What You Are Building

An interactive, navigable prototype of the future-state DealMaker self-service onboarding experience. This is a **mid-to-high fidelity prototype** — not pixel-perfect design, but realistic enough that a stakeholder can click through it and understand the interaction model for each proposed solution.

**Built in the existing DealMaker frontend architecture.** Use existing components, design tokens, and UI patterns from the repo. Do not invent a new design language. The prototype should feel like it belongs in the product.

**This is not a production build.** Data is mocked. State is local. Navigation is linear/clickable, not fully dynamic. The goal is to visualize what each solution looks and feels like — not to wire up real APIs.

---

## 2. Context

DealMaker is a regulated capital markets platform. Issuers (founders/CEOs raising capital via Reg CF, Reg A, or Reg D offerings) currently onboard over 60–90 days with heavy manual involvement from DealMaker's Account Management and Implementation Manager teams. Almost no onboarding happens inside the DealMaker product itself — it's managed via Arrows (external task tool), SharePoint, and email.

This prototype visualizes the future state where onboarding is fully in-product, intelligent, and self-service. It covers two user types:
- **Issuer** — the external customer completing their onboarding
- **IM/AM (Implementation Manager / Account Manager)** — the internal DealMaker team managing and monitoring the process

There are two onboarding paths:
- **New Customer** — first-time issuer, full onboarding, ~60-day target
- **Re-raise** — returning issuer launching a subsequent offering, delta-only, ~30–45-day target

> **Note:** E-signature integration has been removed from the solution matrix (premise invalidated April 6, 2026) and does not appear in any screen.

---

## 3. Reference Files — Read These First

Before writing any code, read these files. They are the source of truth for what goes in each screen.

- **Future State — New Customer Journey.html** — swim-lane diagram showing all phases, all actor lanes, and every solution tag for the new customer flow
- **Future State — Re-raise Journey.html** — same structure for the re-raise flow

Both files are in the same directory as this brief. The solution tags (✨ new capability, 🤖 AI-powered, ⚡ automated, 🔄 carried forward, 🧪 currently in beta) directly map to what each screen needs to show. The 🧪 beta tag indicates solutions already being actively tested in the product — these should be framed as "in progress" rather than purely future-state in the prototype.

> **Flow note:** The prototype is structured as a journey walkthrough, not a solution gallery. Screens 1–6 form the intake wizard that an issuer completes before arriving at the Launchpad (Screen 7). Solutions surface at the moment they naturally occur in the flow — they are not isolated feature demos.

---

## 4. Prototype Structure & Navigation

The prototype has a **top-level navigation shell** that lets reviewers:
1. Follow the complete new customer onboarding journey from start to finish (Screens 1–12)
2. Jump to the Company Profile (Screen 13), accessible from both paths
3. Switch to the **Re-raise path** (Screens 14–15)
4. Switch to the **IM view** (Screens 16–17)
5. Jump directly to any of the 17 screens via a screen index

The flow tells a story: cost disclosure → intake (5 steps) → launchpad → task execution → pre-launch. A reviewer experiencing the prototype is walking the issuer journey — solutions appear in context, not as standalone demos.

Within each path, screens are navigable in sequence (Next / Back), and the top nav always shows which screen you're on.

### Screen Index

| # | Screen | View | Path |
|---|--------|------|------|
| 1 | Cost Disclosure | Issuer | New Customer |
| 2 | Intake: Seed Inputs + AI Kickoff | Issuer | New Customer |
| 3 | Intake: Team Contacts | Issuer | New Customer |
| 4 | Intake: Document Uploads + Extraction | Issuer | New Customer |
| 5 | Intake: Offering Structure (AI pre-populated) | Issuer | New Customer |
| 6 | Intake: Compliance Pre-check | Issuer | New Customer |
| 7 | Onboarding Launchpad | Issuer | New Customer |
| 8 | Treasury / Stripe Connect Setup | Issuer | New Customer |
| 9 | Due Diligence Upload + BD Review + Redlining | Issuer / BD | New Customer |
| 10 | Simplified BIP Form (Reg CF) | Issuer | New Customer |
| 11 | Form C Builder with AI Draft | Issuer | New Customer |
| 12 | Pre-launch QA / Test-live Mode | Issuer | New Customer |
| 13 | Company Profile (Canonical Record) | Issuer | Both |
| 14 | Re-raise Launchpad | Issuer | Re-raise |
| 15 | Re-raise Intake — Change Detection + Bad Actor Check | Issuer | Re-raise |
| 16 | IM Dashboard | IM | Both |
| 17 | AI-drafted Follow-up Email (Stall Alert) | IM | Both |

---

## 5. Annotation Layer

Every screen must include a **persistent annotation panel** — a collapsible sidebar or overlay (toggled by an "Annotations" button) that shows:

```
Solution:        [Name from solution matrix]
Pain point:      [Brief description of what this eliminates]
Matrix rank:     [Rank # from solution prioritization matrix]
Complexity:      [Low / Medium / High — engineering signal]
Theme:           [1: Onboarding in the Product / 2: Intelligent Intake /
                  3: A Data Model Built for Repeat Business /
                  4: Operational Leverage]
```

Annotations default to **visible** on first load. Reviewer can toggle them off to see the clean UI.

If a screen visualizes multiple solutions, list all of them in the annotation panel, one entry per solution.

---

## 6. Screen-by-Screen Specifications

---

### Screen 1 — Cost Disclosure (Issuer, New Customer)
**Solutions visualized:** Onboarding cost disclosure at handoff

**What to show:**
- The first screen an issuer sees after their deal closes and they're handed off to the onboarding portal — presented before the intake wizard begins
- A clean summary of all expected third-party costs organized by category:
  - **Required platforms**: Disqus (Reg CF comment board), Klaviyo (email platform), Stripe Connect (payout processing)
  - **Deal-structure dependent**: SPV legal fees (if applicable), EDGAR CIK filing (free, ~2 days), reviewed/audited financials
  - **Optional / Marketing Services only**: Google & Meta Ads (budget set by issuer), Webflow landing page (included)
- Each line item: platform name, purpose in one sentence, approximate cost range, when it's required
- A "Got it — start onboarding →" CTA that leads into the intake wizard (Screen 2)
- Feel: transparent, matter-of-fact. Not a scare screen — a trust-building moment that shows DealMaker has nothing to hide

**Annotations:**
- Solution: Onboarding cost disclosure at handoff · Rank N/A · Theme 1 · Complexity: Low
- Pain point eliminated: Third-party costs discovered mid-onboarding after signing; cost surprises erode issuer trust at the moment they are most committed; sales team has no standard reference for proactive disclosure

---

### Screen 2 — Intake: Seed Inputs + AI Kickoff (Issuer, New Customer)
**Solutions visualized:** CRM-to-intake pre-population · AI document intelligence pipeline (kickoff)

**What to show — two states (triggered by "Continue →" button):**

**State A — Seed input form:**
- Step 1 of 5 progress indicator at top
- Three inputs:
  1. Company website URL — with note "Used to look up your domain registrar and team information"
  2. Legal entity name + state of incorporation (side by side)
  3. "Have you raised capital publicly before?" (Yes/No toggle) — if Yes, reveals optional "SEC CIK or prior Form C URL" field with note explaining what it unlocks
- "Continue →" button kicks off background lookups

**State B — Background jobs running:**
- "Looking up your company data…" header
- Animated job list with spinner → checkmark transitions:
  - "Resolving domain registrar via WHOIS…" → "✓ Registrar: Cloudflare"
  - "Checking Delaware business records…" → "✓ No name changes on file (incorporated 2021)"
  - "Scanning SEC EDGAR for prior filings…" → "✓ Prior Form C found — 2 fields pre-loaded"
  - "Checking LinkedIn and company website…" → "✓ Signing officer: Jordan Lee"
- After all complete: "4 fields pre-loaded" confirmation box in indigo with note that results will appear in the Offering Structure step
- "Continue in the background →" available before completion; "Continue to team contacts →" after all done

**Annotations:**
- Solution: CRM-to-intake pre-population · Rank N/A · Theme 2 · Complexity: Low
- Solution: AI document intelligence pipeline (ingestion → pre-population → Form C draft) · Rank 3 · Theme 2 · Complexity: High
- Pain point eliminated: Intake opens with a blank form — data already in CRM re-entered manually; EDGAR/SoS/WHOIS lookups done by hand during compliance review weeks later

---

### Screen 3 — Intake: Team Contacts (Issuer, New Customer)
**Solutions visualized:** Smart intake form (deal-type adaptive) · Brand asset intake routing

**What to show:**
- Step 2 of 5 progress indicator
- Header: "Who should we work with?"
- Two core contact cards shown simultaneously (not sequentially): **Point person** and **Marketing contact** — each card has a role description, name field, and email field — pre-filled with mock data (Jordan Lee, Taylor Kim)
- A collapsible "Additional contacts (optional)" section at the bottom containing:
  - Governance contact (toggleable) — "Separate contact for due diligence and compliance items"
  - Investor relations contact (toggleable) — "Handles investor questions during the raise"
- Each section has a "+ Add" / "− Remove" toggle; expanding reveals name + email fields
- Feel: a team directory setup, not a quiz. Everything visible at once so a PA can fill it in one pass

**Annotations:**
- Solution: Smart intake form (deal-type adaptive) · Rank 18 · Theme 2 · Complexity: Medium
- Solution: Brand asset intake routing + format guidance · Rank N/A · Theme 2 · Complexity: Low
- Pain point eliminated: Team contacts collected sequentially — one question at a time — grinding through what a directory form handles in one pass; marketing assets routinely collected from the CEO

---

### Screen 4 — Intake: Document Uploads + Extraction (Issuer, New Customer)
**Solutions visualized:** AI document intelligence pipeline · Embedded document upload in portal (🧪 beta)

**What to show:**
- Step 3 of 5 progress indicator
- Intro banner: "Upload once — used everywhere. We'll extract fields for your intake form and queue these documents for your due diligence review. No re-uploading later."
- Three upload zones shown simultaneously:
  1. **Articles of Incorporation** (Required) — "We'll extract: entity name, state, date of incorporation, registered agent" — shown in completed/done state with "4 fields extracted" badge and extracted field chips
  2. **Prior pitch deck** (Optional) — "We'll extract: company overview, community & audience, roadmap highlights" — shown in idle state with an "Upload" button that triggers an animated upload → extracting → done flow
  3. **Draft term sheet or subscription agreement** (Optional) — shown in done state with "2 fields extracted" badge (security type, minimum investment)
- Each zone shows its state: idle / uploading / extracting (animated progress bar) / done (green with extracted field chips)
- Feel: parallel uploads with live feedback as fields populate in the background

**Annotations:**
- Solution: AI document intelligence pipeline (ingestion → pre-population → Form C draft) · Rank 3 · Theme 2 · Complexity: High
- Solution: Embedded document upload in portal · Rank 1 · Theme 1 · Complexity: Medium · 🧪 beta
- Solution: Brand asset intake routing + format guidance · Rank N/A · Theme 2 · Complexity: Low
- Pain point eliminated: Documents uploaded multiple times across phases for the same content; AI extraction has no home in the current flow — issuers are never given the opportunity to provide documents upfront

---

### Screen 5 — Intake: Offering Structure (AI pre-populated) (Issuer, New Customer)
**Solutions visualized:** Smart intake form (deal-type adaptive) · AI document intelligence pipeline (results) · Deal structure working session as standard onboarding touchpoint

**What to show:**
- Step 4 of 5 progress indicator
- Header: "Offering structure" — this is where the AI extraction results from Screens 2 and 4 surface

**Pre-filled fields section** (shown with source labels and confidence indicators):
- Entity name changed in last 3 years? → "No" (Secretary of State, High confidence)
- Fiscal year end → "December 31" (SEC EDGAR — prior Form C, High confidence)
- Security type → "Convertible Note" (Term sheet, High confidence)
- Minimum investment per investor → "$500" (Term sheet, High confidence)
- Signing officer → "Jordan Lee" (LinkedIn · company website, Review recommended — amber)
- Domain provider → "Cloudflare" (WHOIS lookup, High confidence)
- Each field shows source label, confidence badge (green = high, amber = review), and an "Edit" link that makes the field editable

**Manual fields section:**
- IR email (empty text input)
- Investor jurisdiction (three toggleable options: US, Canada, International)
- Ancillary fee (optional, empty number input)

**Deal Structure Working Session card** (collapsible, amber-tinted):
- Title: "Deal Structure Working Session — Scheduled in your onboarding checklist"
- Subtitle: "Capture your current thinking so the session stays focused"
- Expanded state shows: security type preference chip selector, target valuation text input, perks yes/no toggle
- Feel: lightweight prep, not a full questionnaire

**Annotations:**
- Solution: Smart intake form (deal-type adaptive) · Rank 18 · Theme 2 · Complexity: Medium
- Solution: AI document intelligence pipeline (ingestion → pre-population → Form C draft) · Rank 3 · Theme 2 · Complexity: High
- Solution: Deal structure working session as a standard onboarding touchpoint · Rank N/A · Theme 4 · Complexity: Low
- Solution: Billing contact validation at intake · Rank N/A · Theme 2 · Complexity: Low
- Pain point eliminated: Offering structure fields entered manually, often incorrectly, with errors found at week 10; deal structure session has no standard prep — issuers arrive underprepared and sessions run long

---

### Screen 6 — Intake: Compliance Pre-check (Issuer, New Customer)
**Solutions visualized:** Compliance pre-check + offering term validation at intake

**What to show:**
- Step 5 of 5 — all progress dots filled; subtitle: "Checked against 47 SEC rules in 0.8s"
- A warning SectionNotice: "1 compliance issue found before submission — catching this now avoids a week-10 rework"
- **Flagged field card** with red border:
  - Title: "Offering perks — conflicts with Reg CF rule (17 CFR § 227.204)"
  - "SEC rule conflict" badge (red)
  - Three-part explanation inside a white inset box:
    - What you entered: "10% bonus shares within 30 days"
    - Why it conflicts: time-based perk = discriminatory pricing
    - What to change: remove time component or replace with non-equity perk
- "9 of 10 fields passed compliance check" green summary bar
- CTAs: "← Fix and resubmit" (back to Screen 5) and "Submit intake → view launchpad" (to Screen 7)
- Feel: this catches the issue at day 2, not at week 10. The gate exists before submission.

**Annotations:**
- Solution: Compliance pre-check + offering term validation at intake · Rank 1 · Theme 2 · Complexity: High
- Pain point eliminated: Offering term compliance issues (perk structure, discriminatory pricing, SPV conflicts) discovered at week 10 after counsel has drafted Form C — forcing expensive rework and delaying launch by 2–4 weeks

---

### Screen 7 — Onboarding Launchpad (Issuer, New Customer)
**Solutions visualized:** Onboarding home screen/launchpad · Automated deal provisioning on close · Parallel task tracks · Launch date cascade · In-portal training and help content

> **Flow note:** This screen appears after the issuer completes the 5-step intake wizard (Screens 1–6). It is not the entry point — it is the reward for completing intake.

**What to show:**
- A dedicated "Get to Launch" home screen inside the issuer portal, visible from Day 0
- Header: projected launch date (e.g., "Projected launch: June 3") with a live countdown — if a task slips, the date recalculates visibly (show this as a hover state or animation on the stalled task)
- Progress bar: overall % complete, e.g., "32% complete · ~38 days to launch"
- A "Your portal has been created" completed task card near the top — the portal shell was auto-generated when intake was submitted, BD auto-assigned as admin, with default settings pre-configured; shown as automated (no manual action required)
- **Parallel task groups** (not a linear list): three groups that can proceed simultaneously:
  - Group A: Company Setup & Intake (in progress)
  - Group B: Due Diligence (unlocked, not started)
  - Group C: Creative & Strategy (in progress, separate track)
- Within each group: task cards with status (complete / in progress / blocked / not started), estimated time, and a tooltip help icon that shows contextual guidance inline
- A "What's blocking you" section if any tasks are overdue — shows the stalled intake form with a cascade indicator: clicking "see launch impact" reveals the date shifting from June 3 to June 7 (+4 days)
- Feel: a command centre, not a checklist

**Annotations:**
- Solution: Onboarding home screen / launchpad · Rank 4 · Theme 1 · Complexity: Medium
- Solution: Automated deal provisioning on close (portal shell + issuer login + MarServ provisioning) · Rank N/A · Theme 1 · Complexity: Medium
- Solution: Parallel task tracks · Rank 8 · Theme 1 · Complexity: Medium
- Solution: Issuer engagement & accountability loop (stall detection + launch date cascade + AI-drafted follow-up) · Rank 4 · Theme 4 · Complexity: Medium
- Pain point eliminated: Issuer out of platform for ~80% of onboarding; no progress visibility; portal shell previously required a manual Slack ping to BD to provision

---

### Screen 8 — Treasury / Stripe Connect Setup (Issuer, New Customer)
**Solutions visualized:** Treasury / Stripe Connect setup timing

**What to show:**
- A payment account setup task that surfaces immediately after intake is completed — shown as the next unlocked item in the launchpad checklist, not a pre-launch item
- The screen: a focused payment setup flow — "Set up your payout account" — framed as "get this done now so it's not a blocker before launch"
- Fields: bank account details, payout destination, business verification — presented in a clean step-by-step flow inside the portal
- A progress indicator: "Step 2 of 3 — Bank account connected ✓ · Micro-deposit verification pending"
- Micro-deposit verification shown as a clear, guided step — "Stripe will send two small deposits to your account within 1–2 business days. Return here to confirm the amounts." with a reminder mechanism

**Annotations:**
- Solution: Treasury / Stripe Connect setup timing · Rank N/A · Theme 1 · Complexity: Medium
- Pain point eliminated: Stripe Connect setup currently surfaces as a pre-launch task in the final days before go-live, creating a last-minute blocker; micro-deposit verification involves 4+ manual touchpoints with ~50% of issuers experiencing issues

---

### Screen 9 — Due Diligence Upload + BD Review + Redlining (Issuer / BD, New Customer)
**Solutions visualized:** Embedded document upload in portal (🧪 beta) · Broker dealer review workflow in-product (🧪 beta) · Clarification request workflow · SEC EDGAR / CIK code early prompting · In-product document redlining

> **🧪 In beta now:** Both issuer document upload and BD review workflow in the DealMaker product are actively being tested (April 2026). Frame as "this is what the beta experience becomes at full build-out."

**What to show — three states, toggle between them:**

**State A — Issuer upload view:**
- Document upload checklist organized by category (Corporate, Financial, Offering)
- Each item: upload zone, status badge (uploaded / pending / missing / action needed), file preview
- BD progress banner: "Broker dealer has reviewed 3 of 8 documents — 1 requires your attention"
- **SEC EDGAR / CIK prompting**: amber inline prompt — "To file your offering with the SEC, you'll need a CIK code. This takes 2–3 business days — start now." with "Get my CIK code →" and "Mark complete" actions
- One document with a targeted clarification request: red indicator on the card, click reveals specific ask ("Please provide your most recent 3 months of bank statements — current upload is from Q3 2025")

**State B — BD review panel:**
- Split view: left = document preview, right = BD comment thread
- Comments tied to specific sections with resolved ✓ (green) and outstanding ● (amber) states
- "Resubmit" button greyed out with tooltip: "Resolve all outstanding comments before resubmitting"

**State C — Document redlining:**
- Document pane (left) with tracked changes: additions in green, deletions in red strikethrough, outstanding comment underlined in amber
- DMS comment thread (right): one outstanding ("update revenue figure $480K → $510K to match audited financials"), one resolved ("business description wording updated")
- Tracked-changes legend at bottom of document pane
- "Resubmit for review" with tooltip blocking until all comments resolved

**Annotations:**
- Solution: Embedded document upload in portal · Rank 1 · Theme 1 · Complexity: Medium · 🧪 beta
- Solution: Broker dealer review workflow in-product · Rank 11 · Theme 4 · Complexity: Medium · 🧪 beta
- Solution: Clarification request workflow · Rank 18 · Theme 2 · Complexity: Low
- Solution: SEC EDGAR / CIK code early prompting · Rank N/A · Theme 2 · Complexity: Low
- Solution: In-product document redlining and review workflow · Rank N/A · Theme 2 · Complexity: Medium
- Pain point eliminated: SharePoint tracking gaps; BD feedback over email with no traceability; EDGAR CIK code surfaces as a last-minute pre-launch item; counsel submits entirely new documents on every revision — forcing DMS to re-review from scratch each time

---

### Screen 10 — Simplified BIP Form (Reg CF) (Issuer, New Customer)
**Solutions visualized:** In-product Business Information Packet (BIP)

**What to show:**
- An in-product form presenting the Business Information Packet (required by escrow bank for Reg CF)
- Only crowdfunding-relevant fields shown — not the full 60-page PDF version
- Fields pre-filled where intake data applies (company name, address, directors already captured)
- A progress indicator: "Section 2 of 4 — Financial Information"
- Clear field labels with short help text for anything that might confuse a non-finance CEO
- Feel: a clean web form, not a PDF. Something an executive can complete in 15 minutes.

**Annotations:**
- Solution: In-product Business Information Packet · Rank N/A · Theme 2 · Complexity: Medium
- Pain point eliminated: ~60% of the original BIP is irrelevant to crowdfunding issuers; busy executives routinely postpone or abandon the PDF form, directly delaying launch

---

### Screen 11 — Form C Builder with AI Draft (Issuer, New Customer)
**Solutions visualized:** Form C builder as universal default · AI-assisted Form C draft

**What to show:**
- The Form C builder interface with a partially completed form
- Sections where AI has pre-populated content from intake data + uploaded documents — shown with a subtle "AI-generated draft" indicator per field
- One section shown in detail: "Description of Business" — AI draft text visible, editable, with "Accept" / "Edit" / "Regenerate" controls per field
- An AI confidence indicator on fields (e.g., "High confidence — sourced from Articles of Incorporation" vs. "Review needed — inferred from intake form")
- At top: "Available to all issuers — no activation required" (note confirming the gate is removed)

**Annotations:**
- Solution: Form C builder as universal default · Rank N/A · Theme 2 · Complexity: Low
- Solution: AI document intelligence pipeline (ingestion → pre-population → Form C draft) · Rank 3 · Theme 2 · Complexity: High
- Pain point eliminated: Form C builder previously required per-customer DMS activation; manual compilation from multiple sources is time-intensive; Form C currently initiated too late (Days 40–65)

---

### Screen 12 — Pre-launch QA / Test-live Mode (Issuer, New Customer)
**Solutions visualized:** Pre-launch 'test live' portal mode · Portal tab unlock before Active status

**What to show:**
- The issuer portal in a "Test Live" state — amber badge in header: "Test Live — not yet visible to investors"
- Full portal navigation visible and functional for internal testing
- **Forecasting tab**: unlocked and showing projected raise trajectory
- **Zaps / Integrations tab**: unlocked, showing one integration tested ("Investor signup → CRM sync: ✓ Test passed")
- A prominent banner: "Your offering is not yet live to investors. Complete pre-launch checks to go live."
- Pre-launch checklist in sidebar: DNS ✓, Email flow tested ✓, Zap integrations ✓, Payment account verified ✓ (Stripe Connect completed in Phase 3 — shown as already done), BD sign-off pending…

**Annotations:**
- Solution: Pre-Active portal unlocking (tab access + test-live mode) · Rank N/A · Theme 1/4 · Complexity: Medium
- Pain point eliminated: Zap integrations and email flows can only be tested once the portal goes fully Active; forecasting locked until Active status despite Marketing Services needing it from Day 1

---

### Screen 13 — Company Profile (Canonical Record) (Issuer, Both)
**Solutions visualized:** Company profile as canonical record · Company profile self-service maintenance · Document versioning · Deal inheritance

**What to show:**
- A "Company" page (distinct from a "Deal" page) in the portal navigation
- Sections: Team Members, Legal Counsel & Auditor, Bank & Escrow Details, Corporate Documents, Linked Deals
- **Corporate Documents section**: each document listed with version history (e.g., "Articles of Incorporation — v3, updated March 2026 · v2, January 2025 · v1, March 2024") — click to view any version
- **Linked Deals section**: shows all deals associated with this company — prior raise (closed) and current raise (in progress) — each deal as a card showing its status
- A "This deal inherits from your company profile" banner on the current deal card
- An "Edit" button on each section — issuer can update team members, counsel, bank details at any time
- Feel: the persistent source of truth that every deal draws from

**Annotations:**
- Solution: Company data model (profile, inheritance & self-service) · Rank N/A · Theme 3 · Complexity: High
- Solution: Document versioning · Rank N/A · Theme 3 · Complexity: Low
- Pain point eliminated: No persistent company entity in DealMaker today — each deal is a standalone record; company information re-entered from scratch on every new offering

---

### Screen 14 — Re-raise Launchpad (Issuer, Re-raise)
**Solutions visualized:** Re-raise fast path · Deal inheritance · Custom email design portability

**What to show:**
- The onboarding launchpad variant for a returning issuer
- Header: "Welcome back, Acme Corp — let's get your next raise live"
- A "What we've carried forward" summary card at the top: company profile ✓, corporate documents ✓, prior shareholder records ✓, ad account access ✓, email designs ✓, Stripe payout details ✓
- The task checklist is dramatically shorter than the new customer version — only delta items remain (e.g., "Confirm updated offering terms", "Refresh bank statements", "Update Form C with new perk structure")
- A comparison indicator: "12 tasks vs. 34 for a new customer"
- Projected launch: "~35 days" (vs. "~60 days" for new customer)

**Annotations:**
- Solution: Re-raise fast path (fast path + change detection + social platform health check + payment carry-forward) · Rank N/A · Theme 3 · Complexity: High
- Solution: Company data model (profile, inheritance & self-service) · Rank N/A · Theme 3 · Complexity: High
- Solution: Re-raise creative asset library · Rank N/A · Theme 3 · Complexity: Medium
- Pain point eliminated: Returning issuers go through the same full 60–90-day process as first-timers; one customer on their 11th Reg CF round still runs the full process every time

---

### Screen 15 — Re-raise Intake: Change Detection + Bad Actor Check + Document Expiry (Issuer, Re-raise)
**Solutions visualized:** Change detection on re-raise · Conditional bad actor check · Time-based document refresh reminders · Smart intake form (re-raise mode)

**What to show — three states, navigable in sequence:**

**State A — Change detection:**
- Intake form pre-populated with prior raise data
- A "What's changed since your last raise?" summary at the top — "Carried forward (no action)" and "Needs your confirmation" columns
- One section flagged: "Offering terms — new perk structure detected. Please review." — amber flag on that section

**State B — Conditional bad actor check:**
- A single focused question: "Have any directors, officers, or 20%+ shareholders changed since your last offering?"
- Yes / No options — if "No" → check skipped with "Bad actor check: waived (no changes)" confirmation
- If "Yes" → targeted sub-form: "Please provide information for new individuals only" — name, role, ID upload
- Feel: surgical, not a full resubmission

**State C — Document expiry:**
- A proactive alert: "2 documents require refresh before your raise can proceed"
- Bank statements: "Last submitted October 2025 — must be within 3 months. Please upload January–March 2026 statements."
- Each item has an inline upload CTA

**Annotations:**
- Solution: Re-raise fast path (change detection + conditional bad actor check + payment carry-forward) · Rank N/A · Theme 3 · Complexity: High
- Solution: Time-based document refresh reminders · Rank N/A · Theme 3 · Complexity: Low
- Pain point eliminated: No mechanism to indicate "same docs as last time"; bad actor checks managed by IM memory and email; full re-submission required even for unchanged data

---

### Screen 16 — IM Dashboard (IM, Both)
**Solutions visualized:** AM/IM onboarding dashboard · Stall detection · Proactive document activity notifications · Onboarding health score · Launch date cascade · Role-based task routing · MarServ auto-provisioning

**What to show:**
- A portfolio-level dashboard: table or card view of all active onboarding accounts (5–6 mock deals)
- Per deal row/card: issuer name, deal type, current phase, health score (Red / Amber / Green), days since last issuer activity, projected launch date, open blockers count
- **Stall alert**: Acme Corp highlighted in amber — "no activity for 6 days · Blocked on: Due Diligence upload" — with "Draft follow-up" CTA linking to Screen 17
- **Proactive document activity notifications**: a feed showing "Volta Energy — 2 documents uploaded · 1 hour ago" and "BioLoop Inc — no document activity in 8 days · BD review still pending"
- **Health score detail**: hovering reveals breakdown — days elapsed vs. expected, % tasks complete, open BD comments, third-party dependencies
- **Launch date cascade**: one deal shows "Launch date updated — slipped 4 days due to delayed DD submission"
- **Role-based routing**: "Pending assignments" showing tasks auto-routed to BD, TA, MarServ — IM sees status without having delegated manually
- **MarServ auto-provisioning**: activity feed entry: "Marketing Services team auto-provisioned (4 members, 2 roles)"

**Annotations:**
- Solution: IM/AM operations dashboard + onboarding health score · Rank 3 · Theme 4 · Complexity: Medium
- Solution: Issuer engagement & accountability loop (stall detection + launch date cascade + AI-drafted follow-up) · Rank 4 · Theme 4 · Complexity: Medium
- Solution: Internal notifications & automated task routing · Rank N/A · Theme 4 · Complexity: Medium
- Solution: Automated deal provisioning on close · Rank N/A · Theme 1 · Complexity: Medium
- Pain point eliminated: IMs manage onboarding across multiple issuers with no centralised visibility; tracking done manually via Monday.com; stalls are reactive, not proactive; no visibility into document uploads without manually checking SharePoint

---

### Screen 17 — AI-drafted Follow-up Email (IM, Both)
**Solutions visualized:** AI-drafted follow-up emails for outstanding tasks · Stall detection and alerts

**What to show:**
- Triggered from Screen 16 via the "Draft follow-up" CTA on the stalled Acme Corp deal
- A modal or slide-in panel showing:
  - **Context header**: "Acme Corp has not progressed in 6 days — blocked on Due Diligence upload"
  - **Outstanding tasks pulled automatically**: 3–4 specific incomplete items (bank statements not uploaded, Articles of Incorporation awaiting signed version, BIP form 60% complete)
  - **AI-drafted email**: pre-composed email addressed to the issuer's contact, referencing each outstanding item specifically with links to the relevant portal section — not generic "please log in" language
  - **IM controls**: "Send as-is" / "Edit before sending" / "Dismiss"
  - Small note: "Draft generated from 4 outstanding tasks · Review before sending"
- Feel: the IM is reviewing and approving, not composing

**Annotations:**
- Solution: Issuer engagement & accountability loop (stall detection + launch date cascade + AI-drafted follow-up) · Rank 4 · Theme 4 · Complexity: Medium
- Pain point eliminated: IMs manually identify all outstanding tasks, compose a follow-up email, and send it for every stalled issuer — confirmed by IM team as the #1 near-term manual burden; time-consuming and inconsistent across a portfolio of deals

---

## 7. Mock Data to Use

Use the following consistent mock issuer throughout the prototype for continuity:

- **Company:** Acme Corp (new customer screens) / Volta Energy (re-raise screens)
- **Deal type:** Reg CF
- **Offering:** $1.2M raise, $500 minimum investment, time-based perk (10% bonus shares within 30 days)
- **IM:** Brent Carr
- **AM:** Riley Walsh
- **Counsel:** Greenfield Legal LLP
- **Launch target:** June 3, 2026 (new customer) / May 12, 2026 (re-raise)

For the IM Dashboard (Screen 16), populate with 5–6 deals at different stages:
- Acme Corp — Due Diligence (stalled, 6 days) — Reg CF — Health: Amber
- Volta Energy — Legal & Form C (on track) — Reg CF — Health: Green
- NorthStar Solar — Intake & Setup (on track) — Reg A — Health: Green
- BioLoop Inc — Pre-launch QA (minor blocker) — Reg CF — Health: Amber
- Cascade Robotics — Creative & Strategy (on track) — Reg D — Health: Green

---

## 8. What This Prototype Is Not

- It is **not a production build** — no real API calls, no real auth, no real data persistence
- It does **not cover** the investor experience, the sales process, billing/invoicing, or live raise management — those are out of scope for this initiative
- It does **not need to be mobile-responsive** — this is a desktop-first product
- It does **not need to implement** every micro-interaction — focus on the key interaction moments that communicate what the solution does

---

## 9. Delivery

The prototype should be runnable locally from the repo with a single command. Include a brief README section noting the route or entry point to launch it.

All 17 screens must be reachable from the top-level navigation shell. The annotation panel must be present on every screen and default to visible.
