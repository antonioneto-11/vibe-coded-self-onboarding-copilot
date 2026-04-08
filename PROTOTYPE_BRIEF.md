# Self-Service Onboarding — Prototype Brief
**For:** Claude Code session building the interactive prototype
**Owner:** Richard Strauss, Product Lead
**Date:** April 2026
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

---

## 3. Reference Files — Read These First

Before writing any code, read these files. They are the source of truth for what goes in each screen.

- **Future State — New Customer Journey.html** — swim-lane diagram showing all phases, all actor lanes, and every solution tag for the new customer flow
- **Future State — Re-raise Journey.html** — same structure for the re-raise flow

Both files are in the same directory as this brief. The solution tags (✨ new capability, 🤖 AI-powered, ⚡ automated, 🔄 carried forward, 🧪 currently in beta) directly map to what each screen needs to show. The 🧪 beta tag indicates solutions already being actively tested in the product — these should be framed as "in progress" rather than purely future-state in the prototype.

---

## 4. Prototype Structure & Navigation

The prototype has a **top-level navigation shell** that lets reviewers:
1. Switch between **Issuer View** and **IM View**
2. Switch between **New Customer** and **Re-raise** paths (within Issuer View)
3. Jump directly to any of the 12 screens via a screen index/menu

Within each path, screens are navigable in sequence (Next / Back), and the top nav always shows which screen you're on.

### Screen Index

| # | Screen | View | Path |
|---|--------|------|------|
| 1 | Onboarding Launchpad | Issuer | New Customer |
| 2 | Smart Intake Form + AI Pre-population | Issuer | New Customer |
| 3 | Treasury / Stripe Connect Early Setup | Issuer | New Customer |
| 4 | In-product Due Diligence Upload + BD Review | Issuer | New Customer |
| 5 | Simplified BIP Form (Reg CF) | Issuer | New Customer |
| 6 | Form C Builder with AI Draft | Issuer | New Customer |
| 7 | Pre-launch QA / Test-live Mode | Issuer | New Customer |
| 8 | Company Profile (Canonical Record) | Issuer | Both |
| 9 | Re-raise Launchpad | Issuer | Re-raise |
| 10 | Re-raise Intake — Change Detection + Bad Actor Check | Issuer | Re-raise |
| 11 | IM Dashboard | IM | Both |
| 12 | AI-drafted Follow-up Email (Stall Alert) | IM | Both |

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

If a screen visualizes multiple solutions (e.g., Screen 2 covers both the smart intake form and AI pre-population), list all of them in the annotation panel, one entry per solution.

---

## 6. Screen-by-Screen Specifications

---

### Screen 1 — Onboarding Launchpad (Issuer, New Customer)
**Solutions visualized:** Onboarding home screen/launchpad · Deal close trigger → immediate portal access · Self-service portal shell creation · Parallel task tracks · Launch date cascade · In-portal training and help content

**What to show:**
- A dedicated "Get to Launch" home screen inside the issuer portal, visible from Day 0
- Header: projected launch date (e.g., "Projected launch: June 3") with a live countdown — if a task slips, the date recalculates visibly (show this as a hover state or animation)
- Progress bar: overall % complete, e.g., "32% complete · ~38 days to launch"
- A "Your portal has been created" completed task card near the top of the checklist — the portal shell was auto-generated when intake was submitted, BD auto-assigned as admin, with default settings pre-configured. No manual setup was required. This completed item is visible so the issuer (and IM) can see it happened automatically.
- **Parallel task groups** (not a linear list): show two or three groups that can proceed simultaneously, e.g.:
  - Group A: Company Setup & Intake (in progress)
  - Group B: Due Diligence (unlocked, not started)
  - Group C: Creative & Strategy (in progress, separate track)
- Within each group: task cards with status (complete / in progress / blocked / not started), estimated time, and a tooltip help icon that shows contextual guidance inline (this is the in-portal training)
- A "What's blocking you" section at the top if any tasks are overdue or stuck
- The overall feel: a command centre, not a checklist. The issuer can see everything, understand where they are, and knows exactly what to do next

**Annotations:**
- Solution: Onboarding home screen / launchpad · Rank 4 · Theme 1 · Complexity: Medium
- Solution: Self-service portal shell creation · Rank N/A · Theme 1 · Complexity: Medium
- Solution: Parallel task tracks · Rank 8 · Theme 1 · Complexity: Medium
- Solution: Launch date cascade · Rank 4 · Theme 4 · Complexity: Medium
- Pain point eliminated: Issuer out of platform for ~80% of onboarding; no progress visibility; no motivational lever when tasks slip; portal shell previously required a manual Slack ping to the BD team to provision

---

### Screen 2 — Smart Intake Form + AI Pre-population + Compliance Pre-check
**Solutions visualized:** Smart intake form (deal-type adaptive) · Document ingestion + field pre-population · CRM-to-intake pre-population · Compliance pre-check + offering term validation at intake

**What to show — two states, toggle between them:**

**State A — Form with AI pre-population:**
- Intake form with fields pre-filled from CRM data (company name, offering type, primary contact, deal terms) — pre-filled fields highlighted with a subtle "Auto-filled" badge and an AI icon
- An "Upload your Articles of Incorporation" card at the top — after upload, show fields populating (team members, legal structure, counsel) with a brief "Extracting…" → "Fields updated" animation
- The form adapts based on deal type selector: switching from Reg CF to Reg A causes certain fields to appear/disappear (show this as an interaction)
- Tooltip on a complex field (e.g., SPV structure) showing contextual guidance

**State B — Compliance pre-check result:**
- After form submission, show a compliance validation screen
- One field flagged: e.g., perk structure (bonus shares) conflicts with an SEC rule for Reg A — shown as a clear inline error with: what was flagged, why it conflicts, and what the issuer should change
- A "Fix and resubmit" CTA
- Feel: this catches the issue now, not at week 10

**Annotations:**
- Solution: Smart intake form · Rank 18 · Theme 2 · Complexity: Medium
- Solution: Document ingestion + field pre-population · Rank 3 · Theme 2 · Complexity: High
- Solution: CRM-to-intake pre-population · Rank N/A · Theme 2 · Complexity: Low
- Solution: Compliance pre-check + offering term validation · Rank 1 · Theme 2 · Complexity: High
- Pain point eliminated: Manual re-entry of data already in CRM; Form C discrepancies discovered at week 10; perk/term misalignments caught late

> **Note:** E-signature integration has been removed from the solution matrix (premise invalidated) and does not appear in this or any screen.

---

### Screen 3 — Treasury / Stripe Connect Early Setup
**Solutions visualized:** Treasury / Stripe Connect setup timing

**What to show:**
- A payment account setup task that surfaces immediately after intake is completed — shown as the next unlocked item in the launchpad checklist, not a pre-launch item
- The screen itself: a focused payment setup flow — "Set up your payout account" — prompted right after intake, framed as "get this done now so it's not a blocker before launch"
- Fields: bank account details, payout destination, business verification — presented in a clean step-by-step flow inside the portal (not a redirect to an external Stripe-hosted page, or clearly framed as an embedded step if Stripe-hosted is required)
- A progress indicator: "Step 2 of 3 — Bank account connected ✓ · Micro-deposit verification pending"
- Micro-deposit verification shown as a clear, guided step — "Stripe will send two small deposits to your account within 1–2 business days. Return here to confirm the amounts." With a reminder mechanism so it doesn't get forgotten
- Feel: payment setup is a front-loaded, guided task — not a last-minute scramble in the week before launch

**Annotations:**
- Solution: Treasury / Stripe Connect setup timing · Rank N/A · Theme 1 · Complexity: Medium
- Pain point eliminated: Stripe Connect setup currently surfaces as a pre-launch task in the final days before go-live, creating a last-minute blocker; micro-deposit verification involves 4+ manual touchpoints with ~50% of issuers experiencing issues; funds can accumulate undetected for up to a month if verification is missed

---

### Screen 4 — In-product Due Diligence Upload + BD Review Panel
**Solutions visualized:** Embedded document upload in portal · Broker dealer review workflow in-product · Clarification request workflow · SEC EDGAR / CIK code early prompting

> **🧪 In beta now:** Both the issuer document upload and the BD review workflow directly in the DealMaker product are actively being tested (April 2026). Frame this screen as "this is what the beta experience becomes at full build-out" — not purely future-state.

**What to show — two states:**

**State A — Issuer upload view:**
- Document upload checklist organized by category (Corporate documents, Financial documents, Offering documents)
- Each item: upload zone, status badge (uploaded / pending / missing), file preview
- A notification banner at top: "Broker dealer has reviewed 3 of 8 documents — 1 requires your attention" with a link to jump to the feedback
- One document with a targeted clarification request: a red indicator on the document card, click reveals: "Please provide your most recent 3 months of bank statements (current upload is from Q3 2025)" — specific, not generic
- **SEC EDGAR / CIK prompting**: an inline contextual prompt within the checklist — "To file your offering with the SEC, you'll need a CIK code. This takes 2–3 business days to obtain — start now so it's ready when you need it." With a "Get my CIK code →" link and a "Mark complete" action once obtained. Surfaced here in the Due Diligence phase, not as a pre-launch surprise.

**State B — BD review panel:**
- Split view or slide-in panel: left is the uploaded document, right is the BD review thread
- BD has left comments tied to specific sections (not email)
- Comment states: "Resolved ✓" (green) and "Outstanding ●" (amber)
- A "Resubmit" button is greyed out with tooltip: "Resolve all outstanding comments before resubmitting"
- Feel: like a document review tool, not email

**Annotations:**
- Solution: Embedded document upload in portal · Rank 1 · Theme 1 · Complexity: Medium
- Solution: Broker dealer review workflow in-product · Rank 11 · Theme 4 · Complexity: Medium
- Solution: Clarification request workflow · Rank 18 · Theme 2 · Complexity: Low
- Solution: SEC EDGAR / CIK code early prompting · Rank N/A · Theme 2 · Complexity: Low
- Pain point eliminated: SharePoint tracking gaps; BD feedback over email with no traceability; issuers "guessing" they completed DD correctly; EDGAR CIK code currently surfaces as a last-minute pre-launch item causing delays

---

### Screen 5 — Simplified BIP Form (Reg CF)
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

### Screen 6 — Form C Builder with AI Draft
**Solutions visualized:** Form C builder as universal default · AI-assisted Form C draft

**What to show:**
- The Form C builder interface with a partially completed form
- Sections where AI has pre-populated content from intake data + uploaded documents — shown with a subtle "AI-generated draft" indicator per field
- One section shown in detail: e.g., "Description of Business" — AI draft text visible, editable, with an "Accept" / "Edit" / "Regenerate" control per field
- An AI confidence indicator on fields (e.g., "High confidence — sourced from Articles of Incorporation" vs. "Review needed — inferred from intake form")
- At top: "Available to all issuers — no activation required" (subtle note confirming the gate is removed)

**Annotations:**
- Solution: Form C builder as universal default · Rank N/A · Theme 2 · Complexity: Low
- Solution: AI-assisted Form C draft · Rank 11 · Theme 2 · Complexity: High
- Pain point eliminated: Form C builder previously required per-customer DMS activation; manual compilation from multiple sources is time-intensive; counsel unfamiliar with Reg CF submits 100+ page documents

---

### Screen 7 — Pre-launch QA / Test-live Mode
**Solutions visualized:** Pre-launch 'test live' portal mode · Portal tab unlock before Active status (forecasting + Zaps)

**What to show:**
- The issuer portal in a "Test Live" state — a distinct portal status badge in the header (e.g., amber badge: "Test Live — not yet visible to investors")
- The full portal navigation is visible and functional for internal testing
- **Forecasting tab**: unlocked and showing projected raise trajectory (not grayed out, not locked)
- **Zaps / Integrations tab**: unlocked, showing Zap connection status — one integration shown as successfully tested ("Investor signup → CRM sync: ✓ Test passed")
- A prominent banner: "Your offering is not yet live to investors. Complete pre-launch checks to go live."
- Pre-launch checklist in the sidebar: DNS ✓, Email flow tested ✓, Zap integrations ✓, Payment account verified ✓ (Stripe Connect was completed in Phase 3 — shown here as already done), BD sign-off pending…

**Annotations:**
- Solution: Pre-launch test-live portal mode · Rank 22 · Theme 1 · Complexity: Medium
- Solution: Portal tab unlock before Active status · Rank 22 · Theme 4 · Complexity: Low
- Pain point eliminated: Zap integrations and email flows can only be tested once the portal goes fully Active; forecasting locked until Active status despite Marketing Services needing it from Day 1; comms team validates integrations live with real investors

---

### Screen 8 — Company Profile (Canonical Record)
**Solutions visualized:** Company profile as canonical record · Company profile self-service maintenance · Document versioning · Deal inheritance

**What to show:**
- A "Company" page (distinct from a "Deal" page) in the portal navigation
- Sections: Team Members, Legal Counsel & Auditor, Bank & Escrow Details, Corporate Documents, Linked Deals
- **Corporate Documents section**: each document listed with version history (e.g., "Articles of Incorporation — v3, updated March 2026 · v2, January 2025 · v1, March 2024") — click to view any version
- **Linked Deals section**: shows all deals associated with this company — prior raise (closed) and current raise (in progress) — each deal as a card showing its status
- A "This deal inherits from your company profile" banner visible on the current deal card — clicking it links back to this Company page
- An "Edit" button on each section — issuer can update team members, counsel, bank details at any time
- Feel: this is the persistent source of truth that every deal draws from

**Annotations:**
- Solution: Company profile as canonical record · Rank 6 · Theme 3 · Complexity: High
- Solution: Document versioning · Rank 24 · Theme 3 · Complexity: Low
- Solution: Deal inheritance · Rank 6 · Theme 3 · Complexity: High
- Pain point eliminated: No persistent company entity in DealMaker today — each deal is a standalone record; company information re-entered from scratch on every new offering; repeat issuers answer the same questions repeatedly

---

### Screen 9 — Re-raise Launchpad
**Solutions visualized:** Re-raise fast path · Deal inheritance · Custom email design portability

**What to show:**
- The onboarding launchpad variant for a returning issuer
- Header: "Welcome back, Acme Corp — let's get your next raise live"
- A "What we've carried forward" summary card at the top: company profile ✓, corporate documents ✓, prior shareholder records ✓, ad account access ✓, email designs ✓, Stripe payout details ✓
- The task checklist is dramatically shorter than the new customer version — only delta items remain (e.g., "Confirm updated offering terms", "Refresh bank statements", "Update Form C with new perk structure")
- A comparison indicator: "12 tasks vs. 34 for a new customer"
- Projected launch: "~35 days" (vs. "~60 days" shown for new customer)

**Annotations:**
- Solution: Re-raise fast path · Rank 8 · Theme 3 · Complexity: High
- Solution: Deal inheritance · Rank 6 · Theme 3 · Complexity: High
- Pain point eliminated: Returning issuers go through the same full 60–90-day process as first-timers; one customer on their 11th Reg CF round still runs the full process every time

---

### Screen 10 — Re-raise Intake: Change Detection + Conditional Bad Actor Check + Document Expiry
**Solutions visualized:** Change detection on re-raise · Conditional bad actor check workflow · Time-based document refresh reminders · Smart intake form (re-raise mode)

**What to show — three states, navigable in sequence:**

**State A — Change detection:**
- Intake form pre-populated with prior raise data
- A "What's changed since your last raise?" summary at the top — two columns: "Carried forward (no action)" and "Needs your confirmation"
- One section flagged: "Offering terms — new perk structure detected. Please review." — shown as an amber flag on that form section

**State B — Conditional bad actor check:**
- A single focused question: "Have any directors, officers, or 20%+ shareholders changed since your last offering?"
- Two options: Yes / No
- If "No" → check is skipped, screen advances with a "Bad actor check: waived (no changes)" confirmation
- If "Yes" → a targeted sub-form appears: "Please provide information for new individuals only" — name, role, ID upload
- Feel: surgical, not a full resubmission

**State C — Document expiry:**
- A proactive alert screen before the issuer proceeds: "2 documents require refresh before your raise can proceed"
- Bank statements: "Last submitted October 2025 — must be within 3 months of raise launch. Please upload statements from January–March 2026."
- (If applicable) Bad actor check: "Last completed 14 months ago — refresh required"
- Each item has an upload CTA inline

**Annotations:**
- Solution: Change detection on re-raise · Rank 24 · Theme 3 · Complexity: Medium
- Solution: Conditional bad actor check workflow · Rank N/A · Theme 3 · Complexity: Low
- Solution: Time-based document refresh reminders · Rank N/A · Theme 3 · Complexity: Low
- Pain point eliminated: No mechanism to indicate "same docs as last time"; bad actor checks and bank statements managed by IM memory and email; full re-submission required even for unchanged data

---

### Screen 11 — IM Dashboard
**Solutions visualized:** AM/IM onboarding dashboard · Stall detection and alerts · Proactive internal notifications for document activity · Onboarding health score · Launch date cascade · Role-based task routing · Marketing Services portal auto-provisioning

**What to show:**
- A portfolio-level dashboard: table or card view of all active onboarding accounts (show 5–6 mock deals)
- Per deal row/card: issuer name, deal type, current phase, health score (Red / Amber / Green with score), days since last issuer activity, projected launch date, open blockers count
- **Stall alert**: one deal highlighted in amber — "Acme Corp — no activity for 6 days · Blocked on: Due Diligence upload" — with a "Draft follow-up" CTA that links to Screen 12
- **Proactive document activity notifications**: a notification feed or activity column showing real-time document events — e.g., "Volta Energy — 2 documents uploaded · 1 hour ago" and "NorthStar Solar — BD review requested · 3 hours ago". Distinct from stall alerts: this is positive activity notification so IMs can act on momentum, not just on problems. One entry also shows: "BioLoop Inc — no document activity in 8 days · BD review still pending" — the inactivity version of the same signal.
- **Health score detail**: hovering on a health score shows breakdown — days elapsed vs. expected, % tasks complete, open BD comments, third-party dependencies outstanding
- **Launch date cascade**: one deal shows "Launch date updated — slipped 4 days due to delayed DD submission" with a timeline delta indicator
- **Role-based routing**: a "Pending assignments" section showing tasks that have been auto-routed to BD, TA, and MarServ — IM can see status without having delegated them manually
- **MarServ auto-provisioning**: a completed deal setup event in the activity feed: "Marketing Services team auto-provisioned (4 members, 2 roles)" — no manual action shown

**Annotations:**
- Solution: AM/IM onboarding dashboard · Rank 11 · Theme 4 · Complexity: Medium
- Solution: Stall detection and alerts · Rank 11 · Theme 4 · Complexity: Low
- Solution: Proactive internal notifications for document activity · Rank N/A · Theme 4 · Complexity: Low
- Solution: Onboarding health score · Rank 30 · Theme 4 · Complexity: Medium
- Solution: Launch date cascade · Rank 4 · Theme 4 · Complexity: Medium
- Solution: Role-based task routing · Rank 24 · Theme 4 · Complexity: Medium
- Solution: Marketing Services portal auto-provisioning · Rank 11 · Theme 4 · Complexity: Low
- Pain point eliminated: IMs manage onboarding across multiple issuers with no centralised visibility; tracking done manually via Monday.com; stalls are reactive, not proactive; no visibility into when issuers upload documents without manually checking SharePoint; ~95% of issuers never actively engage without prompting

---

### Screen 12 — AI-drafted Follow-up Email (Stall Alert)
**Solutions visualized:** AI-drafted follow-up emails for outstanding tasks · Stall detection and alerts

**What to show:**
- Triggered from Screen 11 via the "Draft follow-up" CTA on the stalled deal (Acme Corp)
- A modal or slide-in panel showing:
  - **Context header**: "Acme Corp has not progressed in 6 days — blocked on Due Diligence upload"
  - **Outstanding tasks pulled automatically**: a list of 3–4 specific incomplete items (e.g., "Bank statements not yet uploaded", "Articles of Incorporation — awaiting signed version", "BIP form 60% complete")
  - **AI-drafted email**: a pre-composed email addressed to the issuer's contact, referencing each outstanding item specifically with links to the relevant portal section — not generic "please log in and complete your tasks" language
  - **IM controls**: "Send as-is" / "Edit before sending" / "Dismiss"
  - Small note under the draft: "Draft generated from 4 outstanding tasks · Review before sending"
- Feel: the IM is reviewing and approving, not composing. The AI did the work.

**Annotations:**
- Solution: AI-drafted follow-up emails for outstanding tasks · Rank 11 · Theme 4 · Complexity: Medium
- Solution: Stall detection and alerts · Rank 11 · Theme 4 · Complexity: Low
- Pain point eliminated: IMs manually identify all outstanding tasks, compose a follow-up email, and send it for every stalled issuer — a time-consuming and inconsistent process across a portfolio of deals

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

For the IM Dashboard (Screen 12), populate with 5–6 deals at different stages:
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

All 12 screens must be reachable from the top-level navigation shell. The annotation panel must be present on every screen and default to visible.
