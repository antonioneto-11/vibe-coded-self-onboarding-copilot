<script lang="ts">
  import { onMount, onDestroy, tick } from 'svelte';
  import { Badge, BadgeColor } from 'Catalyst/components/Badge';

  // ── Types ──────────────────────────────────────────────────────────────

  type Phase = 'start' | 'docs' | 'formc' | 'escrow' | 'bd' | 'setup' | 'live';

  type AdvisorCardType =
    | 'work-summary'
    | 'gap-flag'
    | 'review-panel'
    | 'escrow-card'
    | 'bd-comments'
    | 'compliance'
    | 'tech-setup'
    | 'launch'
    | 'nudge-in-chat';

  type ChatItem =
    | { role: 'advisor'; type: 'text'; text: string }
    | { role: 'user'; type: 'text'; text: string }
    | { role: 'advisor'; type: AdvisorCardType };

  type FormCField = {
    key: string;
    value: string;
    source: 'extracted' | 'CRM' | 'confirm' | 'your input' | 'edited';
    editable: boolean;
    isFlag: boolean;
  };

  type FormCSection = {
    num: string;
    title: string;
    status: 'auto' | 'flagged' | 'pending' | 'done' | 'has-edits';
    confirmed: boolean;
    flagged: boolean;
    flagCount: number;
    fields: FormCField[];
    advisorNote: string;
  };

  type ToastItem = { id: number; message: string };
  type QuickReply = {
    label: string;
    primary: boolean;
    recommended?: boolean;
    escapeHatch?: boolean;
    action: () => void;
  };

  // ── State ─────────────────────────────────────────────────────────────

  let phase: Phase = 'start';
  let formcView = false;
  let chatEl: HTMLElement;
  let chatItems: ChatItem[] = [];
  let chatInput = '';

  // Documents
  let doc1Uploaded = false;
  let doc2Uploaded = false;
  let doc1Uploading = false;
  let doc2Uploading = false;

  // BD
  let bd1Resolved = false;
  let bd2Resolved = false;

  // Compliance
  let complianceRows = [false, false, false, false, false];
  let complianceDone = false;

  // Tech setup
  let techStep1Done = false;
  let techStep2Done = false;
  let techStep3Done = false;

  // Escrow
  let escrowLinked = false;
  let escrowLinking = false;

  // Form C
  let activeSectionIdx = 0;
  let editSectionIdx = -1;
  let editFieldIdx = -1;
  let editValue = '';

  // Toasts
  let toasts: ToastItem[] = [];
  let toastId = 0;

  // Chat collapse — messages before chatCollapseIdx are rolled up after user acts
  let chatCollapseIdx = 0;
  let historyVisible = false;

  // Nudge
  let nudgeVisible = false;
  let nudgeHeaderAmber = false;
  let nudgeProgress = 0;
  let idleTimer: ReturnType<typeof setTimeout> | null = null;
  let nudgeIntervalId: ReturnType<typeof setInterval> | null = null;

  // ── Derived ───────────────────────────────────────────────────────────

  const phaseOrder: Phase[] = ['start', 'docs', 'formc', 'escrow', 'bd', 'setup', 'live'];
  const phaseIdx = (p: Phase) => phaseOrder.indexOf(p);

  $: currentPhaseIdx = phaseIdx(phase);
  $: isLive = phase === 'live';
  $: bdResolved = (bd1Resolved ? 1 : 0) + (bd2Resolved ? 1 : 0);
  $: techStepsCompleted = (techStep1Done ? 1 : 0) + (techStep2Done ? 1 : 0) + (techStep3Done ? 1 : 0);
  $: confirmedSections = formcSections.filter(s => s.confirmed).length;

  // Reactive so fractions re-compute whenever phase or progress vars change
  $: navFractions = navItems.map(item => navItemFraction(item));

  $: advisorStatusLabel = ({
    start:  'Advisor reviewed your docs',
    docs:   'Waiting for 2 documents',
    formc:  'Form C pre-filled — 17/19',
    escrow: 'Awaiting bank link',
    bd:     'BD comments surfaced',
    setup:  'Compliance cleared ✓',
    live:   "You're live!",
  } as Record<Phase, string>)[phase];

  $: welcomeSecondLine = ({
    start:  '2 things need your sign-off.',
    docs:   'Upload 2 documents to continue.',
    formc:  'Review and confirm Form C.',
    escrow: 'Link your escrow account.',
    bd:     'Resolve 2 BD comments.',
    setup:  'Complete your technical setup.',
    live:   'TechFlow Inc is now live.',
  } as Record<Phase, string>)[phase];

  $: quickReplies = getQuickReplies(phase, techStepsCompleted);

  $: progressTasks = [
    { label: 'Share authorization',  sub: 'Your call',       badge: 'your call',   done: phaseIdx(phase) > 0 },
    { label: 'Documents uploaded',   sub: 'Upload required', badge: 'your action', done: doc1Uploaded && doc2Uploaded },
    { label: 'Form C confirmed',     sub: '~20 min',         badge: '~20 min',     done: phaseIdx(phase) > 2 },
    { label: 'Escrow linked',        sub: 'Plaid, ~3 min',   badge: 'your action', done: escrowLinked },
    { label: 'BD comments resolved', sub: 'Advisor-led',     badge: 'Advisor-led', done: phaseIdx(phase) > 4 },
    { label: 'Technical setup',      sub: 'DNS/Zapier/GTM',  badge: '~20 min',     done: phase === 'live' },
  ];

  $: openDecisions = progressTasks.filter(t => !t.done).length;

  // ── Nav ───────────────────────────────────────────────────────────────

  const navItems: Array<{ label: string; phase: Phase; total: number }> = [
    { label: 'Setup & Details',  phase: 'start',  total: 1 },
    { label: 'Documents',        phase: 'docs',   total: 2 },
    { label: 'Form C Review',    phase: 'formc',  total: 8 },
    { label: 'Escrow',           phase: 'escrow', total: 1 },
    { label: 'BD Review',        phase: 'bd',     total: 2 },
    { label: 'Technical Setup',  phase: 'setup',  total: 3 },
  ];

  function navItemState(item: { phase: Phase }): 'done' | 'active' | 'pending' {
    const ip = phaseIdx(item.phase);
    const cp = phaseIdx(phase);
    if (ip < cp) return 'done';
    if (ip === cp) return 'active';
    return 'pending';
  }

  function navItemFraction(item: { phase: Phase; total: number }): string {
    const state = navItemState(item);
    if (state === 'done') return `${item.total}/${item.total}`;
    if (state === 'active') {
      if (item.phase === 'start')  return `0/1`;
      if (item.phase === 'docs')   return `${(doc1Uploaded ? 1 : 0) + (doc2Uploaded ? 1 : 0)}/2`;
      if (item.phase === 'formc')  return `${confirmedSections}/8`;
      if (item.phase === 'escrow') return `${escrowLinked ? 1 : 0}/1`;
      if (item.phase === 'bd')     return `${bdResolved}/2`;
      if (item.phase === 'setup')  return `${techStepsCompleted}/3`;
    }
    return `0/${item.total}`;
  }

  // ── Form C data ───────────────────────────────────────────────────────

  // PROTOTYPE ONLY — static section definitions
  let formcSections: FormCSection[] = [
    {
      num: '1–5', title: 'Issuer & Offering', status: 'auto', confirmed: false, flagged: false, flagCount: 0,
      fields: [
        { key: 'Company name',       value: 'TechFlow Inc',              source: 'CRM',       editable: false, isFlag: false },
        { key: 'EIN',                value: '47-3821940',                source: 'extracted', editable: false, isFlag: false },
        { key: 'State of inc.',      value: 'Delaware',                  source: 'extracted', editable: false, isFlag: false },
        { key: 'Date of inc.',       value: 'March 14, 2019',            source: 'extracted', editable: false, isFlag: false },
        { key: 'Registered agent',   value: 'Corporation Service Co.',   source: 'extracted', editable: false, isFlag: false },
      ],
      advisorNote: 'All five issuer fields extracted from Articles of Incorporation. Entity name matches HubSpot CRM record exactly.',
    },
    {
      num: '6–7', title: 'Offering Terms', status: 'flagged', confirmed: false, flagged: true, flagCount: 2,
      fields: [
        { key: 'Offering type',      value: 'Reg CF',                    source: 'CRM',     editable: false, isFlag: false },
        { key: 'Target amount',      value: '$1,500,000',                source: 'CRM',     editable: true,  isFlag: false },
        { key: 'Maximum amount',     value: '$5,000,000',                source: 'CRM',     editable: true,  isFlag: false },
        { key: 'Minimum investment', value: '',                          source: 'confirm', editable: true,  isFlag: true  },
        { key: 'Investor limits',    value: 'Per Reg CF annual limits',  source: 'extracted', editable: false, isFlag: false },
      ],
      advisorNote: 'Minimum investment amount is missing — required for Form C. Offering type and investor limits determined from your CRM record and EDGAR rules.',
    },
    {
      num: '8–9', title: 'Officers & Directors', status: 'auto', confirmed: false, flagged: false, flagCount: 0,
      fields: [
        { key: 'CEO',               value: 'Jamie Park',  source: 'CRM',       editable: true,  isFlag: false },
        { key: 'Ownership (CEO)',   value: '34%',         source: 'extracted', editable: true,  isFlag: false },
        { key: 'CTO',               value: 'Alex Reyes',  source: 'CRM',       editable: true,  isFlag: false },
        { key: 'Ownership (CTO)',   value: '28%',         source: 'extracted', editable: true,  isFlag: false },
        { key: 'Bad actor check',   value: 'Passed',      source: 'extracted', editable: false, isFlag: false },
      ],
      advisorNote: 'Officer details sourced from HubSpot CRM. Ownership percentages extracted from cap table. Bad actor check completed via EDGAR — no adverse findings.',
    },
    {
      num: '10', title: 'Use of Proceeds', status: 'flagged', confirmed: false, flagged: true, flagCount: 2,
      fields: [
        { key: 'Product development', value: '',    source: 'confirm', editable: true, isFlag: true  },
        { key: 'Sales & marketing',   value: '',    source: 'confirm', editable: true, isFlag: true  },
        { key: 'Operations',          value: '15%', source: 'CRM',     editable: true, isFlag: false },
        { key: 'Working capital',     value: '10%', source: 'CRM',     editable: true, isFlag: false },
      ],
      advisorNote: 'Product and sales percentages were not in your intake form. SEC requires specific disclosure of how proceeds will be used — add percentages to unlock this section.',
    },
    {
      num: '11', title: 'Risk Factors', status: 'auto', confirmed: false, flagged: false, flagCount: 0,
      fields: [
        { key: 'Risk 1',          value: 'Early-stage — no guarantee of revenue',         source: 'extracted', editable: true,  isFlag: false },
        { key: 'Risk 2',          value: 'Capital dependent — additional raises likely',  source: 'extracted', editable: true,  isFlag: false },
        { key: 'Risk 3',          value: 'Market competition risk',                       source: 'extracted', editable: true,  isFlag: false },
        { key: 'Total drafted',   value: '8 risks',                                       source: 'extracted', editable: false, isFlag: false },
        { key: 'Litigation',      value: 'None',                                          source: 'extracted', editable: false, isFlag: false },
      ],
      advisorNote: '8 risk factors drafted from your pitch deck and standard Reg CF disclosures. Review and edit any that need refinement.',
    },
    {
      num: '13', title: 'Cap Table', status: 'flagged', confirmed: false, flagged: true, flagCount: 1,
      fields: [
        { key: 'Authorized shares', value: '10,000,000', source: 'confirm',   editable: true,  isFlag: true  },
        { key: 'Issued shares',     value: '6,200,000',  source: 'extracted', editable: false, isFlag: false },
        { key: 'SAFE holders',      value: '3',          source: 'extracted', editable: false, isFlag: false },
        { key: 'Option pool',       value: '8.5%',       source: 'extracted', editable: false, isFlag: false },
      ],
      advisorNote: 'The Feb 2024 amendment may have changed your authorized share count. Confirm the current authorized total before submitting.',
    },
    {
      num: '15', title: 'Financial Statements', status: 'pending', confirmed: false, flagged: false, flagCount: 0,
      fields: [
        { key: 'Revenue (FY2024)',   value: '—', source: 'confirm', editable: false, isFlag: false },
        { key: 'Net income',         value: '—', source: 'confirm', editable: false, isFlag: false },
        { key: 'Total assets',       value: '—', source: 'confirm', editable: false, isFlag: false },
        { key: 'Total liabilities',  value: '—', source: 'confirm', editable: false, isFlag: false },
      ],
      advisorNote: 'Waiting on FY2024 reviewed financials upload. Upload the document to auto-fill this section.',
    },
    {
      num: '19', title: 'Perks', status: 'auto', confirmed: false, flagged: false, flagCount: 0,
      fields: [
        { key: 'Standard perk',  value: 'DealMaker branded kit on $500+ investment', source: 'CRM',        editable: true, isFlag: false },
        { key: 'Premium perk',   value: '',                                          source: 'your input', editable: true, isFlag: false },
        { key: 'Perk terms',     value: 'Non-equity, no time limit',                source: 'extracted',  editable: false, isFlag: false },
      ],
      advisorNote: 'Standard perk from your intake form. Premium perk is optional — add one to incentivize larger investments.',
    },
  ];

  // ── Chat helpers ──────────────────────────────────────────────────────

  function scrollChat() {
    tick().then(() => {
      if (chatEl) chatEl.scrollTop = chatEl.scrollHeight;
    });
  }

  function advisorText(text: string) {
    chatItems = [...chatItems, { role: 'advisor', type: 'text', text }];
    scrollChat();
  }

  function advisorCard(type: AdvisorCardType) {
    chatItems = [...chatItems, { role: 'advisor', type }];
    scrollChat();
  }

  function userText(text: string) {
    chatItems = [...chatItems, { role: 'user', type: 'text', text }];
    scrollChat();
  }

  // ── Document upload ───────────────────────────────────────────────────

  function simulateUpload(doc: 1 | 2) {
    if (doc === 1) {
      doc1Uploading = true;
      setTimeout(() => {
        doc1Uploading = false;
        doc1Uploaded = true;
        // Update Section 15 with extracted financials
        formcSections[6] = {
          ...formcSections[6],
          status: 'auto',
          fields: [
            { key: 'Revenue (FY2024)',  value: '$1,240,000', source: 'extracted', editable: false, isFlag: false },
            { key: 'Net income',        value: '($180,000)', source: 'extracted', editable: false, isFlag: false },
            { key: 'Total assets',      value: '$2,890,000', source: 'extracted', editable: false, isFlag: false },
            { key: 'Total liabilities', value: '$640,000',   source: 'extracted', editable: false, isFlag: false },
          ],
          advisorNote: 'Figures extracted from FY2024 reviewed financials. Cross-checked with the accountant\'s report — no discrepancies.',
        };
        formcSections = [...formcSections];
        checkDocsComplete();
      }, 1800);
    } else {
      doc2Uploading = true;
      setTimeout(() => {
        doc2Uploading = false;
        doc2Uploaded = true;
        checkDocsComplete();
      }, 1800);
    }
  }

  function checkDocsComplete() {
    if (doc1Uploaded && doc2Uploaded && phase === 'docs') {
      setTimeout(() => {
        advisorText("Both documents processed. I've extracted the financial figures and updated Form C — Section 15 is now auto-filled. Everything looks clean.");
        advisorCard('review-panel');
        phase = 'formc';
      }, 600);
    }
  }

  // ── BD resolution ─────────────────────────────────────────────────────

  function resolveBD1() {
    bd1Resolved = true;
    if (bd2Resolved) triggerCompliance();
  }

  function resolveBD2() {
    bd2Resolved = true;
    if (bd1Resolved) triggerCompliance();
  }

  function triggerCompliance() {
    setTimeout(() => {
      advisorText('Both BD comments resolved. Running Guardian compliance check now...');
      advisorCard('compliance');
      startComplianceAnimation();
    }, 500);
  }

  // ── Compliance animation ──────────────────────────────────────────────

  function startComplianceAnimation() {
    [0, 1, 2, 3, 4].forEach(i => {
      setTimeout(() => {
        complianceRows[i] = true;
        complianceRows = [...complianceRows];
        if (i === 4) {
          setTimeout(() => {
            complianceDone = true;
            setTimeout(() => {
              advisorText("All 5 compliance checks passed — no issues. Last step before you go live: DNS, Zapier, and GTM. Let's get those done.");
              advisorCard('tech-setup');
              phase = 'setup';
            }, 800);
          }, 600);
        }
      }, (i + 1) * 900);
    });
  }

  // ── Tech setup steps ──────────────────────────────────────────────────

  function confirmTechStep(step: 1 | 2 | 3) {
    if (step === 1) techStep1Done = true;
    if (step === 2) techStep2Done = true;
    if (step === 3) {
      techStep3Done = true;
      setTimeout(() => {
        advisorText("DNS propagated, Zapier connected, GTM snippet confirmed. You're ready. Press go live when you're ready to launch.");
      }, 400);
    }
  }

  // ── Escrow ────────────────────────────────────────────────────────────

  function linkEscrow() {
    escrowLinking = true;
    userText('Connect bank (Plaid)');
    setTimeout(() => {
      escrowLinking = false;
      escrowLinked = true;
      advisorCard('escrow-card');
      setTimeout(() => {
        advisorText("Escrow account verified. Your broker dealer has two comments on Form C — I've surfaced them below. Resolve both and we move to compliance.");
        advisorCard('bd-comments');
        phase = 'bd';
      }, 800);
    }, 1800);
  }

  // ── Form C interaction ────────────────────────────────────────────────

  function confirmSection(idx: number) {
    formcSections[idx] = { ...formcSections[idx], confirmed: true, status: 'done' };
    formcSections = [...formcSections];
    if (idx + 1 < formcSections.length) activeSectionIdx = idx + 1;
  }

  function openFieldEdit(sIdx: number, fIdx: number, currentValue: string) {
    editSectionIdx = sIdx;
    editFieldIdx = fIdx;
    editValue = currentValue;
  }

  function saveFieldEdit() {
    if (editSectionIdx < 0) return;
    formcSections[editSectionIdx].fields[editFieldIdx].value = editValue;
    formcSections[editSectionIdx].fields[editFieldIdx].source = 'edited';
    if (formcSections[editSectionIdx].confirmed) {
      formcSections[editSectionIdx].confirmed = false;
      formcSections[editSectionIdx].status = 'has-edits';
    } else if (formcSections[editSectionIdx].status !== 'flagged') {
      formcSections[editSectionIdx].status = 'has-edits';
    }
    formcSections = [...formcSections];
    showToast(`${formcSections[editSectionIdx].fields[editFieldIdx].key} updated`);
    editSectionIdx = -1;
    editFieldIdx = -1;
  }

  function cancelFieldEdit() {
    editSectionIdx = -1;
    editFieldIdx = -1;
  }

  function flagForAdvisor() {
    if (editSectionIdx < 0) return;
    const key = formcSections[editSectionIdx].fields[editFieldIdx].key;
    showToast(`${key} flagged for Advisor`);
    editSectionIdx = -1;
    editFieldIdx = -1;
  }

  // ── Toasts ────────────────────────────────────────────────────────────

  function showToast(msg: string) {
    const id = ++toastId;
    toasts = [...toasts, { id, message: msg }];
    setTimeout(() => { toasts = toasts.filter(t => t.id !== id); }, 3000);
  }

  // ── Quick replies ─────────────────────────────────────────────────────

  function getQuickReplies(p: Phase, techDone: number): QuickReply[] {
    if (p === 'start') return [
      { label: 'Yes — Feb 2024 amendment', primary: true,  recommended: true,  action: handleStartYes   },
      { label: 'No amendment',             primary: false, recommended: false, action: handleStartNo    },
      { label: 'Upload docs first',        primary: false, recommended: false, escapeHatch: true, action: handleUploadFirst },
    ];
    if (p === 'formc') return [
      { label: 'Open Form C →',  primary: true,  recommended: true,  action: () => { formcView = true; } },
      { label: 'Ask the Advisor', primary: false, recommended: false, escapeHatch: true, action: () => {} },
    ];
    if (p === 'escrow') return [
      { label: 'Connect bank (Plaid)', primary: true,  recommended: true,  action: linkEscrow },
      { label: "I'll do this later",   primary: false, recommended: false, escapeHatch: true, action: () => {} },
    ];
    if (p === 'setup' && techDone >= 3) return [
      { label: 'Go live now →', primary: true, recommended: true, action: handleGoLive },
    ];
    return [];
  }

  function collapseHistory() {
    // Seal everything up to now as collapsed history
    chatCollapseIdx = chatItems.length;
    historyVisible = false;
  }

  function handleStartYes() {
    userText('Yes — there was a February 2024 amendment to the articles.');
    collapseHistory();
    setTimeout(() => {
      advisorText("Got it. Section 13 will reflect 10,000,000 authorized shares — consistent with your cap table. Now I need two documents to complete Section 15 of Form C. Upload them below and I'll extract the figures automatically.");
      phase = 'docs';
    }, 600);
  }

  function handleStartNo() {
    userText('No amendment — original articles are still current.');
    collapseHistory();
    setTimeout(() => {
      advisorText("Confirmed — 8,000,000 authorized shares, no amendment to disclose. Two documents still needed to complete Section 15. Upload them below.");
      phase = 'docs';
    }, 600);
  }

  function handleUploadFirst() {
    userText("Let me upload the documents first.");
    collapseHistory();
    setTimeout(() => {
      advisorText("Sure — upload below. I'll extract what I need and we'll finalise the share count before you confirm Form C.");
      phase = 'docs';
    }, 600);
  }

  function handleFormCSubmit() {
    formcView = false;
    collapseHistory();
    advisorText("Form C submitted to your broker dealer. They'll respond within 24–48 hours. While we wait — link your escrow account now so it's ready on day 1. Takes about 3 minutes.");
    phase = 'escrow';
  }

  function handleGoLive() {
    userText("Let's go live!");
    setTimeout(() => {
      advisorCard('launch');
      phase = 'live';
    }, 600);
  }

  // ── Nudge system ──────────────────────────────────────────────────────

  const nudgeMsg: Record<string, string> = {
    start:  "The Advisor is waiting to finalise Section 13 — your yes or no on the share amendment takes 5 seconds and unblocks Form C.",
    docs:   "The Advisor needs two documents to complete Section 15 — financials and the accountant's report. Upload them to proceed.",
    formc:  "Form C is pre-filled and ready. The Advisor has drafted all 19 fields — your review takes ~20 minutes and submits to BD.",
    escrow: "The Advisor has cleared Form C. Linking your escrow account takes ~3 minutes and is the only remaining blocker before BD review.",
    bd:     "BD has reviewed Form C. The Advisor has surfaced both comments — resolving them moves you directly to compliance clearance.",
    setup:  "Compliance has cleared. Three quick technical steps remain — DNS, Zapier, and GTM — and you're live.",
  };

  function resetIdleTimer() {
    nudgeVisible = false;
    nudgeHeaderAmber = false;
    nudgeProgress = 0;
    if (idleTimer) clearTimeout(idleTimer);
    if (nudgeIntervalId) clearInterval(nudgeIntervalId);
    if (phase === 'live') return;
    idleTimer = setTimeout(fireNudge, 20000);
  }

  function fireNudge() {
    nudgeVisible = true;
    nudgeHeaderAmber = true;
    const start = Date.now();
    nudgeIntervalId = setInterval(() => {
      nudgeProgress = Math.min(100, ((Date.now() - start) / 60000) * 100);
    }, 300);
  }

  function dismissNudge() {
    nudgeVisible = false;
    nudgeHeaderAmber = false;
    nudgeProgress = 0;
    if (nudgeIntervalId) clearInterval(nudgeIntervalId);
    resetIdleTimer();
  }

  // ── Docs panel ───────────────────────────────────────────────────────
  let docsExpanded = false;

  // Auto-expand when there are missing docs; collapse when all done
  $: if (doc1Uploaded && doc2Uploaded) docsExpanded = false;

  // ── Init ──────────────────────────────────────────────────────────────

  onMount(() => {
    // Orientation-first: show what the system already did, then surface the flag.
    chatItems = [
      {
        role: 'advisor', type: 'text',
        text: "Here's what I pulled together before you arrived. I've processed your HubSpot CRM data, Articles of Incorporation, and cap table — and pre-filled 17 of 19 Form C fields. Two things still need your input before we can finalise.",
      },
    ];
    advisorCard('work-summary');
    setTimeout(() => {
      advisorText("Before we lock Form C in — there's one discrepancy I need your call on. Your articles of incorporation reference a February 2024 amendment. Your cap table already reflects the updated share count. Did that amendment change your authorized total?");
      advisorCard('gap-flag');
      // Anything above this point is "orientation" and can be collapsed once user acts.
      chatCollapseIdx = chatItems.length;
    }, 800);
    resetIdleTimer();
  });

  onDestroy(() => {
    if (idleTimer) clearTimeout(idleTimer);
    if (nudgeIntervalId) clearInterval(nudgeIntervalId);
  });
</script>

<svelte:window on:click={resetIdleTimer} on:keydown={resetIdleTimer} />

<!-- Toast -->
{#each toasts as toast (toast.id)}
  <div class="pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2">
    <div class="flex items-center gap-2 rounded-full bg-gray-900 px-4 py-2.5 text-sm text-white shadow-xl">
      <span class="material-symbols-outlined text-sm text-teal-400">check_circle</span>
      {toast.message}
    </div>
  </div>
{/each}

<div class="flex h-full overflow-hidden bg-white text-sm">

  <!-- ── Column 1: Nav sidebar (210px) ──────────────────────────────────── -->
  <div class="flex w-[210px] flex-shrink-0 flex-col border-r border-gray-100 bg-white">
    <!-- Deal header -->
    <div class="border-b border-gray-100 px-4 py-4">
      <p class="text-xs font-semibold text-gray-900">TechFlow Inc</p>
      <p class="mt-0.5 text-xs text-gray-400">Reg CF · $1.5M</p>
      <div class="mt-2.5">
        <span class="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium {isLive ? 'bg-teal-100 text-teal-700' : 'bg-gray-100 text-gray-500'}">
          <span class="h-1.5 w-1.5 rounded-full {isLive ? 'bg-teal-500' : 'bg-gray-400'}"></span>
          {isLive ? 'Live' : 'Draft'}
        </span>
      </div>
    </div>

    <!-- Nav items -->
    <div class="flex-1 overflow-y-auto px-2 py-2">
      {#each navItems as item, i}
        {@const state = navItemState(item)}
        <div class="flex items-center gap-2 rounded-lg px-2 py-2 {state === 'active' ? 'border-l-[3px] border-teal-500 rounded-l-none bg-teal-50/50 pl-[5px]' : state === 'done' ? 'opacity-60' : ''}">
          <!-- Status circle -->
          <div class="flex-shrink-0">
            {#if state === 'done'}
              <div class="flex h-5 w-5 items-center justify-center rounded-full bg-teal-500">
                <span class="material-symbols-outlined text-[11px] text-white" style="font-size:11px">check</span>
              </div>
            {:else if state === 'active'}
              <div class="flex h-5 w-5 items-center justify-center rounded-full border-2 border-teal-500">
                <div class="h-2 w-2 rounded-full bg-teal-500"></div>
              </div>
            {:else}
              <div class="h-5 w-5 rounded-full border-2 border-gray-200"></div>
            {/if}
          </div>
          <div class="min-w-0 flex-1">
            <p class="truncate text-xs {state === 'done' ? 'text-gray-400 line-through' : state === 'active' ? 'font-semibold text-teal-700' : 'text-gray-600'}">{item.label}</p>
          </div>
          <span class="flex-shrink-0 text-[10px] text-gray-400">{navFractions[i]}</span>
        </div>
      {/each}
    </div>

    <!-- Go live indicator — footer, not a nav step -->
    <div class="border-t border-gray-100 px-4 py-3">
      <div class="flex items-center gap-2">
        <span class="material-symbols-outlined text-base {isLive ? 'text-teal-500' : 'text-gray-300'}">rocket_launch</span>
        <span class="text-xs {isLive ? 'font-semibold text-teal-600' : 'text-gray-400'}">{isLive ? 'Live ✓' : 'Go live'}</span>
      </div>
    </div>
  </div>

  <!-- ── Column 3: Main area ────────────────────────────────────────────── -->
  <div class="flex flex-1 flex-col overflow-hidden">

    {#if formcView}
    <!-- ══════════════════════════════════════════════════════════════════ -->
    <!-- FORM C DOCUMENT VIEW                                              -->
    <!-- ══════════════════════════════════════════════════════════════════ -->
    <div class="flex h-full flex-col overflow-hidden">

      <!-- Topbar -->
      <div class="flex flex-shrink-0 items-center gap-4 border-b border-gray-200 bg-white px-6 py-3">
        <button
          on:click={() => { formcView = false; }}
          class="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-800"
        >
          <span class="material-symbols-outlined text-base leading-none">arrow_back</span>
          Back to Advisor
        </button>
        <div class="flex-1">
          <p class="text-sm font-semibold text-gray-900">Form C — TechFlow Inc</p>
          <p class="text-xs text-gray-400">Advisor draft · {confirmedSections}/8 sections confirmed · {formcSections.filter(s => s.flagged).length} sections flagged</p>
        </div>
        <button class="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-50">
          Save progress
        </button>
        <button
          on:click={handleFormCSubmit}
          class="rounded-lg px-4 py-1.5 text-xs font-semibold text-white transition-colors {confirmedSections >= 8 ? 'bg-teal-600 hover:bg-teal-700' : 'bg-teal-300 cursor-not-allowed'}"
        >
          Confirm all & submit →
        </button>
      </div>

      <div class="flex flex-1 overflow-hidden">
        <!-- Section navigator (200px) -->
        <div class="flex w-[200px] flex-shrink-0 flex-col overflow-y-auto border-r border-gray-100 bg-white py-2 px-2">
          {#each formcSections as section, i}
            <button
              on:click={() => { activeSectionIdx = i; }}
              class="flex items-start gap-2 rounded-lg px-2 py-2 text-left transition-colors {activeSectionIdx === i ? 'border-l-[3px] border-teal-500 rounded-l-none bg-teal-50/50 pl-[5px]' : 'hover:bg-gray-50'}"
            >
              <div class="mt-1 h-2 w-2 flex-shrink-0 rounded-full {section.confirmed ? 'bg-teal-500' : section.flagged ? 'bg-amber-400' : section.status === 'pending' ? 'bg-gray-200' : 'bg-gray-300'}"></div>
              <div>
                <p class="text-[10px] text-gray-400">§{section.num}</p>
                <p class="text-xs {activeSectionIdx === i ? 'font-semibold text-teal-700' : 'text-gray-700'}">{section.title}</p>
              </div>
            </button>
          {/each}
        </div>

        <!-- Section content -->
        <div class="flex-1 overflow-y-auto bg-gray-50/60 p-5">
          {#each formcSections as section, sIdx}
            <div
              class="mb-4 rounded-xl border bg-white p-5 transition-shadow {activeSectionIdx === sIdx ? 'ring-1 ring-teal-200 shadow-sm' : ''} {section.flagged && !section.confirmed ? 'border-amber-100' : 'border-gray-100'}"
            >
              <!-- Section header -->
              <div class="mb-4 flex items-center gap-3">
                <span class="text-xs font-bold text-gray-300">§{section.num}</span>
                <h3 class="flex-1 text-sm font-semibold text-gray-900">{section.title}</h3>
                <span class="rounded-full px-2 py-0.5 text-[11px] font-medium
                  {section.status === 'done'      ? 'bg-teal-50 text-teal-700'
                  : section.status === 'flagged'  ? 'bg-amber-50 text-amber-700'
                  : section.status === 'has-edits'? 'bg-purple-50 text-purple-700'
                  : section.status === 'pending'  ? 'bg-gray-100 text-gray-400'
                  : 'bg-gray-100 text-gray-600'}">
                  {#if section.status === 'done'}✓ confirmed
                  {:else if section.status === 'flagged'}{section.flagCount} flagged
                  {:else if section.status === 'has-edits'}has edits
                  {:else if section.status === 'pending'}pending upload
                  {:else}auto-filled{/if}
                </span>
              </div>

              <!-- Fields -->
              <div class="divide-y divide-gray-50">
                {#each section.fields as field, fIdx}
                  <div>
                    {#if field.editable || field.isFlag}
                      <button
                        class="flex w-full items-center rounded px-3 py-2 text-left transition-colors hover:bg-gray-50 {editSectionIdx === sIdx && editFieldIdx === fIdx ? 'bg-teal-50/40' : ''}"
                        on:click={() => openFieldEdit(sIdx, fIdx, field.value)}
                      >
                        <span class="w-44 flex-shrink-0 text-xs text-gray-400">{field.key}</span>
                        <span class="flex-1 text-xs font-medium
                          {field.isFlag && !field.value ? 'italic text-amber-500'
                          : field.source === 'edited' ? 'text-purple-700'
                          : 'text-teal-700 underline decoration-dashed decoration-teal-300 underline-offset-2'}">
                          {field.value || (field.isFlag ? 'Required — click to add' : '—')}
                        </span>
                        <span class="ml-2 flex-shrink-0 rounded px-1.5 py-0.5 text-[10px] font-medium
                          {field.source === 'extracted'  ? 'bg-teal-50 text-teal-600'
                          : field.source === 'CRM'       ? 'bg-indigo-50 text-indigo-600'
                          : field.source === 'edited'    ? 'bg-purple-50 text-purple-600'
                          : field.source === 'confirm'   ? 'bg-amber-50 text-amber-600'
                          : 'bg-gray-100 text-gray-500'}">
                          {field.source}
                        </span>
                      </button>
                    {:else}
                      <div class="flex items-center rounded px-3 py-2">
                        <span class="w-44 flex-shrink-0 text-xs text-gray-400">{field.key}</span>
                        <span class="flex-1 text-xs font-medium text-gray-900">
                          {field.value || '—'}
                        </span>
                        <span class="ml-2 flex-shrink-0 rounded px-1.5 py-0.5 text-[10px] font-medium
                          {field.source === 'extracted'  ? 'bg-teal-50 text-teal-600'
                          : field.source === 'CRM'       ? 'bg-indigo-50 text-indigo-600'
                          : field.source === 'edited'    ? 'bg-purple-50 text-purple-600'
                          : field.source === 'confirm'   ? 'bg-amber-50 text-amber-600'
                          : 'bg-gray-100 text-gray-500'}">
                          {field.source}
                        </span>
                      </div>
                    {/if}

                    <!-- Inline edit popover -->
                    {#if editSectionIdx === sIdx && editFieldIdx === fIdx}
                      <div class="mx-3 mb-2 mt-1 rounded-lg border border-gray-200 bg-white p-3 shadow-lg">
                        <p class="mb-2 text-xs font-semibold text-gray-700">{field.key}</p>
                        <input
                          type="text"
                          bind:value={editValue}
                          class="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-100"
                          placeholder="Enter value..."
                        />
                        <div class="mt-2 flex items-center gap-2">
                          <button
                            on:click={saveFieldEdit}
                            class="rounded-lg bg-teal-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-teal-700"
                          >
                            Save change
                          </button>
                          <button
                            on:click={cancelFieldEdit}
                            class="rounded-lg px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-50"
                          >
                            Cancel
                          </button>
                          <div class="flex-1"></div>
                          <button
                            on:click={flagForAdvisor}
                            class="rounded-lg border border-amber-200 px-3 py-1.5 text-xs font-medium text-amber-600 hover:bg-amber-50"
                          >
                            Flag for Advisor
                          </button>
                        </div>
                      </div>
                    {/if}
                  </div>
                {/each}
              </div>

              <!-- Advisor note -->
              <div class="mt-3 rounded-lg bg-teal-50 px-3 py-2">
                <div class="flex items-start gap-1.5">
                  <div class="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-teal-400"></div>
                  <p class="text-xs leading-relaxed text-teal-700">{section.advisorNote}</p>
                </div>
              </div>

              <!-- Section 15 upload warning -->
              {#if section.num === '15' && !doc1Uploaded}
                <div class="mt-3 rounded-lg border border-amber-100 bg-amber-50 px-3 py-2">
                  <p class="text-xs text-amber-700">Upload FY2024 reviewed financials in the Documents card to auto-fill this section.</p>
                </div>
              {/if}

              <!-- Confirm button -->
              <div class="mt-4 flex justify-end">
                {#if section.confirmed}
                  <span class="flex items-center gap-1.5 text-xs font-medium text-teal-600">
                    <span class="material-symbols-outlined text-sm">check_circle</span>
                    Confirmed
                  </span>
                {:else}
                  <button
                    on:click={() => confirmSection(sIdx)}
                    class="rounded-lg bg-teal-600 px-4 py-2 text-xs font-medium text-white hover:bg-teal-700"
                  >
                    Confirm section →
                  </button>
                {/if}
              </div>
            </div>
          {/each}
        </div>
      </div>

      <!-- Footer -->
      <div class="flex flex-shrink-0 items-center justify-between border-t border-gray-200 bg-white px-6 py-3">
        <span class="text-xs text-gray-400">Sections confirmed: {confirmedSections} / 8</span>
        <div class="flex gap-2">
          <button class="rounded-lg border border-gray-200 px-4 py-2 text-xs font-medium text-gray-600 hover:bg-gray-50">
            Save progress
          </button>
          <button
            on:click={handleFormCSubmit}
            class="rounded-lg px-4 py-2 text-xs font-semibold text-white transition-colors {confirmedSections >= 8 ? 'bg-teal-600 hover:bg-teal-700' : 'bg-teal-300 cursor-not-allowed'}"
          >
            Confirm all & submit →
          </button>
        </div>
      </div>
    </div>

    {:else}
    <!-- ══════════════════════════════════════════════════════════════════ -->
    <!-- CHAT VIEW                                                          -->
    <!-- ══════════════════════════════════════════════════════════════════ -->

    <!-- Topbar -->
    <div class="flex flex-shrink-0 items-center gap-3 border-b border-gray-200 bg-white px-6 py-3">
      <div class="flex-1">
        <span class="text-sm font-semibold text-gray-900">TechFlow Inc</span>
        <span class="mx-2 text-gray-200">·</span>
        <span class="text-xs text-gray-500">Reg CF Onboarding</span>
      </div>
      <span class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium {isLive ? 'bg-teal-100 text-teal-700' : 'bg-gray-100 text-gray-500'}">
        <span class="h-1.5 w-1.5 rounded-full {isLive ? 'bg-teal-500 animate-pulse' : 'bg-gray-400'}"></span>
        {isLive ? 'Live' : 'Draft'}
      </span>
      <button class="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50">
        Invite team
      </button>
      <button class="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 hover:bg-gray-50">
        <span class="material-symbols-outlined text-base">more_vert</span>
      </button>
      <div class="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-xs font-semibold text-indigo-700">JP</div>
    </div>

    <!-- Welcome header -->
    <div class="flex flex-shrink-0 items-center gap-4 border-b border-gray-100 bg-white px-8 py-3">
      <div class="flex-1 min-w-0">
        <p class="text-[10px] font-semibold uppercase tracking-widest text-gray-400">Good morning, Jamie</p>
        <h1 class="mt-0.5 text-base font-bold text-gray-900">Your raise is nearly ready. <span class="font-normal text-gray-400">{welcomeSecondLine}</span></h1>
      </div>
      <span class="flex-shrink-0 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium {nudgeHeaderAmber ? 'bg-amber-100 text-amber-700 animate-pulse' : 'bg-teal-50 text-teal-700'}">
        <span class="h-1.5 w-1.5 rounded-full {nudgeHeaderAmber ? 'bg-amber-500' : 'bg-teal-500 animate-pulse'}"></span>
        {advisorStatusLabel}
      </span>
    </div>

    <!-- Two-column body -->
    <div class="flex flex-1 gap-5 overflow-hidden p-5">

      <!-- ── Left column: Advisor card + Documents card ── -->
      <div class="flex flex-1 flex-col gap-4 overflow-hidden">

        <!-- Advisor card -->
        <div class="flex flex-1 flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <!-- Card header -->
          <div class="flex flex-shrink-0 items-center gap-2 border-b border-gray-100 px-4 py-3">
            <span class="relative flex h-2 w-2">
              <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-75"></span>
              <span class="relative inline-flex h-2 w-2 rounded-full bg-teal-500"></span>
            </span>
            <span class="flex-1 text-xs font-semibold text-gray-700">The Advisor</span>
            <span class="rounded-full px-2 py-0.5 text-[10px] font-medium {nudgeHeaderAmber ? 'bg-amber-100 text-amber-700 animate-pulse' : 'bg-teal-50 text-teal-600'}">{advisorStatusLabel}</span>
            <span class="text-[10px] text-gray-300">AI · always on</span>
          </div>

          <!-- Chat area -->
          <div bind:this={chatEl} class="flex-1 overflow-y-auto space-y-3 px-4 py-4">

            <!-- Collapsed history toggle — shown once user has acted on a phase -->
            {#if chatCollapseIdx > 0}
              <div class="flex items-center gap-2">
                <div class="flex-1 border-t border-gray-100"></div>
                <button
                  on:click={() => (historyVisible = !historyVisible)}
                  class="flex items-center gap-1 rounded-full border border-gray-200 bg-white px-3 py-1 text-[10px] font-medium text-gray-400 hover:border-gray-300 hover:text-gray-600"
                >
                  <span class="material-symbols-outlined text-[12px] leading-none">{historyVisible ? 'expand_less' : 'history'}</span>
                  {historyVisible ? 'Hide earlier' : 'Show earlier conversation'}
                </button>
                <div class="flex-1 border-t border-gray-100"></div>
              </div>
            {/if}

            {#each chatItems as item, itemIdx}
            <!-- Skip orientation items once collapsed, unless user has toggled history open -->
            {#if itemIdx >= chatCollapseIdx || historyVisible || chatCollapseIdx === 0}

              {#if item.type === 'text'}
                {#if item.role === 'advisor'}
                  <div class="flex items-start gap-2">
                    <!-- Advisor: sparkle system icon, not a letter -->
                    <div class="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-teal-600">
                      <span class="material-symbols-outlined text-[14px] text-white" style="font-size:14px">auto_awesome</span>
                    </div>
                    <div class="max-w-[85%] rounded-2xl rounded-tl-sm border border-teal-100 bg-teal-50 px-4 py-3">
                      <p class="text-xs leading-relaxed text-gray-800">{item.text}</p>
                    </div>
                  </div>
                {:else}
                  <!-- User: JP initials -->
                  <div class="flex items-start justify-end gap-2">
                    <div class="max-w-[75%] rounded-2xl rounded-tr-sm border border-gray-200 bg-white px-4 py-3">
                      <p class="text-xs leading-relaxed text-gray-800">{item.text}</p>
                    </div>
                    <div class="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-indigo-100 text-[11px] font-bold text-indigo-700">JP</div>
                  </div>
                {/if}

              {:else if item.type === 'gap-flag'}
                <!-- Gap flag card -->
                <div class="ml-9 rounded-xl border border-amber-200 bg-amber-50/50 p-4">
                  <div class="mb-3 flex items-center gap-2">
                    <span class="material-symbols-outlined text-base text-amber-500">flag</span>
                    <span class="text-xs font-semibold text-amber-800">Discrepancy — Section 13 · Authorized shares</span>
                  </div>

                  <!-- Side-by-side comparison -->
                  <div class="mb-3 rounded-lg border border-amber-100 bg-white px-3 py-2.5">
                    <div class="grid grid-cols-2 gap-3">
                      <div>
                        <p class="text-[10px] text-gray-400">Articles of Inc. (original)</p>
                        <p class="text-xs font-semibold text-gray-900">8,000,000</p>
                      </div>
                      <div>
                        <p class="text-[10px] text-gray-400">Cap table (current)</p>
                        <p class="text-xs font-semibold text-amber-600">10,000,000</p>
                      </div>
                    </div>
                    <p class="mt-2 text-[10px] text-gray-500">2M share difference. SEC Form C must use the current authorized total — not the original articles.</p>
                  </div>

                  <!-- Advisor recommendation -->
                  <div class="rounded-lg border border-teal-200 bg-teal-50 px-3 py-2.5">
                    <div class="mb-1 flex items-center gap-1.5">
                      <span class="material-symbols-outlined text-[13px] text-teal-600" style="font-size:13px">auto_awesome</span>
                      <span class="text-[10px] font-semibold uppercase tracking-wide text-teal-700">Advisor recommendation</span>
                    </div>
                    <p class="text-xs text-teal-900">Confirm the February 2024 amendment. Your cap table already reflects 10,000,000 shares — that's the most likely correct number. Confirming it now takes 5 seconds and unblocks Form C.</p>
                  </div>
                </div>

              {:else if item.type === 'work-summary'}
                <!-- Work summary card -->
                <div class="ml-9 rounded-xl border border-gray-100 bg-gray-50 p-4">
                  <div class="mb-3 flex items-center gap-2">
                    <span class="material-symbols-outlined text-base text-teal-500">auto_awesome</span>
                    <span class="text-xs font-semibold text-gray-700">What the Advisor completed</span>
                  </div>
                  <div class="mb-3 grid grid-cols-2 gap-x-6 gap-y-1.5">
                    {#each [
                      ['Company name',    'TechFlow Inc',      'CRM'],
                      ['EIN',             '47-3821940',        'extracted'],
                      ['State of inc.',   'Delaware',          'extracted'],
                      ['Date of inc.',    'March 14, 2019',    'extracted'],
                      ['CEO',             'Jamie Park',        'CRM'],
                      ['Ownership',       '34% / 28%',         'extracted'],
                      ['Bad actor check', 'Passed',            'extracted'],
                      ['Domain',          'techflow.io',       'WHOIS'],
                      ['Target amount',   '$1,500,000',        'CRM'],
                      ['Security type',   'SAFE 6% discount',  'CRM'],
                    ] as row}
                      <div class="flex items-center gap-2">
                        <span class="w-28 flex-shrink-0 text-[10px] text-gray-400">{row[0]}</span>
                        <span class="flex-1 text-[10px] font-medium text-gray-700">{row[1]}</span>
                        <span class="rounded px-1 py-0.5 text-[9px] {row[2] === 'extracted' ? 'bg-teal-50 text-teal-600' : row[2] === 'CRM' ? 'bg-indigo-50 text-indigo-500' : 'bg-gray-100 text-gray-500'}">{row[2]}</span>
                      </div>
                    {/each}
                  </div>
                  <!-- Field coverage bar -->
                  <div>
                    <div class="mb-1 flex items-center justify-between">
                      <span class="text-[10px] text-gray-500">Field coverage</span>
                      <span class="text-[10px] font-semibold text-gray-700">17 / 19 complete</span>
                    </div>
                    <div class="h-1.5 overflow-hidden rounded-full bg-gray-200">
                      <div class="h-full rounded-full bg-teal-500" style="width: 89%"></div>
                    </div>
                    <div class="mt-1.5 flex gap-3">
                      {#each [['bg-teal-500', 'Extracted (12)'], ['bg-indigo-400', 'From CRM (5)'], ['bg-amber-400', 'Need you (2)']] as [color, label]}
                        <div class="flex items-center gap-1">
                          <div class="h-1.5 w-1.5 rounded-full {color}"></div>
                          <span class="text-[10px] text-gray-400">{label}</span>
                        </div>
                      {/each}
                    </div>
                  </div>
                </div>

              {:else if item.type === 'review-panel'}
                <!-- Review panel -->
                <div class="ml-9 rounded-xl border border-teal-200 bg-teal-50/30 p-4">
                  <div class="mb-3 flex items-center gap-2">
                    <span class="material-symbols-outlined text-base text-teal-500">rate_review</span>
                    <span class="text-xs font-semibold text-teal-800">Form C ready for review</span>
                  </div>
                  <div class="mb-3 grid grid-cols-3 gap-3">
                    {#each [['12', 'Auto-filled', 'bg-teal-100 text-teal-700'], ['5', 'From CRM', 'bg-indigo-100 text-indigo-700'], ['2', 'Flagged', 'bg-amber-100 text-amber-700']] as [count, label, cls]}
                      <div class="rounded-lg {cls} px-3 py-2 text-center">
                        <p class="text-lg font-bold">{count}</p>
                        <p class="text-[10px]">{label}</p>
                      </div>
                    {/each}
                  </div>
                  <button
                    on:click={() => { formcView = true; }}
                    class="w-full rounded-lg bg-teal-600 py-2 text-xs font-semibold text-white hover:bg-teal-700"
                  >
                    Open full review →
                  </button>
                </div>

              {:else if item.type === 'escrow-card'}
                <!-- Escrow confirmation card -->
                <div class="ml-9 rounded-xl border border-green-200 bg-green-50/40 p-4">
                  <div class="mb-3 flex items-center gap-2">
                    <span class="material-symbols-outlined text-base text-green-500">verified</span>
                    <span class="text-xs font-semibold text-green-800">Escrow account verified</span>
                  </div>
                  <div class="grid grid-cols-2 gap-3">
                    {#each [['Bank', 'Silicon Valley Bank'], ['Account', '····4821'], ['Type', 'Checking'], ['Status', 'Verified ✓']] as [key, val]}
                      <div class="rounded-lg bg-white px-3 py-2">
                        <p class="text-[10px] text-gray-400">{key}</p>
                        <p class="text-xs font-semibold text-gray-900">{val}</p>
                      </div>
                    {/each}
                  </div>
                </div>

              {:else if item.type === 'bd-comments'}
                <!-- BD review comments -->
                <div class="ml-9 rounded-xl border border-gray-200 bg-white p-4">
                  <div class="mb-3 flex items-center gap-2">
                    <span class="material-symbols-outlined text-base text-gray-500">rate_review</span>
                    <span class="text-xs font-semibold text-gray-700">BD review comments — 2 items</span>
                  </div>
                  <div class="space-y-3">
                    <!-- Comment 1 -->
                    <div class="rounded-lg border {bd1Resolved ? 'border-green-100 bg-green-50/40' : 'border-gray-100 bg-gray-50'} p-3">
                      <div class="mb-1 flex items-center gap-2">
                        <span class="flex h-4 w-4 items-center justify-center rounded-full {bd1Resolved ? 'bg-green-500' : 'bg-gray-300'} text-[10px] font-bold text-white">1</span>
                        <span class="text-xs font-medium {bd1Resolved ? 'text-gray-400 line-through' : 'text-gray-800'}">Confirm minimum investment amount of $250,000</span>
                      </div>
                      <p class="mb-2 text-[10px] text-gray-500">BD requires the minimum investment threshold to be explicitly confirmed before sign-off.</p>
                      <p class="mb-2 rounded bg-teal-50 px-2 py-1 text-[10px] text-teal-700">Advisor draft: "Minimum investment: $250,000 per investor (Reg CF)"</p>
                      {#if !bd1Resolved}
                        <button
                          on:click={resolveBD1}
                          class="rounded-lg bg-teal-600 px-3 py-1.5 text-[11px] font-medium text-white hover:bg-teal-700"
                        >
                          Confirm →
                        </button>
                      {:else}
                        <span class="text-[10px] font-medium text-green-600">✓ Resolved</span>
                      {/if}
                    </div>
                    <!-- Comment 2 -->
                    <div class="rounded-lg border {bd2Resolved ? 'border-green-100 bg-green-50/40' : 'border-gray-100 bg-gray-50'} p-3">
                      <div class="mb-1 flex items-center gap-2">
                        <span class="flex h-4 w-4 items-center justify-center rounded-full {bd2Resolved ? 'bg-green-500' : 'bg-gray-300'} text-[10px] font-bold text-white">2</span>
                        <span class="text-xs font-medium {bd2Resolved ? 'text-gray-400 line-through' : 'text-gray-800'}">Provide accountant's review report as BD exhibit</span>
                      </div>
                      <p class="mb-2 text-[10px] text-gray-500">Required as Exhibit B to the BD agreement — the reviewed financials alone are not sufficient.</p>
                      {#if !bd2Resolved}
                        <button
                          on:click={resolveBD2}
                          class="rounded-lg bg-teal-600 px-3 py-1.5 text-[11px] font-medium text-white hover:bg-teal-700"
                        >
                          Upload exhibit →
                        </button>
                      {:else}
                        <span class="text-[10px] font-medium text-green-600">✓ Resolved</span>
                      {/if}
                    </div>
                  </div>
                </div>

              {:else if item.type === 'compliance'}
                <!-- Guardian compliance check -->
                <div class="ml-9 rounded-xl border {complianceDone ? 'border-green-200 bg-green-50/30' : 'border-gray-200 bg-white'} p-4">
                  <div class="mb-3 flex items-center gap-2">
                    <span class="material-symbols-outlined text-base {complianceDone ? 'text-green-500' : 'text-gray-500'}">shield</span>
                    <span class="text-xs font-semibold text-gray-700">Guardian compliance check</span>
                    {#if !complianceDone}
                      <div class="ml-auto h-3.5 w-3.5 animate-spin rounded-full border-2 border-gray-200 border-t-teal-500"></div>
                    {/if}
                  </div>
                  <div class="space-y-2">
                    {#each [
                      ['KYB — business identity verified',             'Delaware SOS + EDGAR'],
                      ['AML — no sanctions or watchlist matches',      'OFAC + FinCEN'],
                      ['Beneficial owners — all above 25% cleared',    'Cap table cross-check'],
                      ['EDGAR filing — CIK registration confirmed',    'SEC EDGAR API'],
                      ['Audit trail — all changes logged',             'DealMaker compliance log'],
                    ] as [label, detail], i}
                      <div class="flex items-center gap-2 transition-all duration-300 {complianceRows[i] ? 'opacity-100' : 'opacity-30'}">
                        <div class="flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full {complianceRows[i] ? 'bg-teal-500' : 'bg-gray-200'}">
                          {#if complianceRows[i]}
                            <span class="material-symbols-outlined text-[10px] text-white">check</span>
                          {/if}
                        </div>
                        <span class="flex-1 text-xs {complianceRows[i] ? 'text-gray-800' : 'text-gray-400'}">{label}</span>
                        <span class="text-[10px] text-gray-400">{detail}</span>
                      </div>
                    {/each}
                  </div>
                  {#if complianceDone}
                    <div class="mt-3 flex items-center gap-2 rounded-lg bg-green-100 px-3 py-2">
                      <span class="material-symbols-outlined text-base text-green-600">check_circle</span>
                      <p class="text-xs font-medium text-green-800">All 5 compliance checks passed — no issues found.</p>
                    </div>
                  {/if}
                </div>

              {:else if item.type === 'tech-setup'}
                <!-- Technical setup stepped card -->
                <div class="ml-9 rounded-xl border border-gray-200 bg-white p-4">
                  <div class="mb-3 flex items-center gap-2">
                    <span class="material-symbols-outlined text-base text-gray-500">settings</span>
                    <span class="flex-1 text-xs font-semibold text-gray-700">Technical setup</span>
                    <span class="text-[10px] text-gray-400">{techStepsCompleted} / 3 complete</span>
                  </div>
                  <div class="space-y-3">
                    <!-- Step 1: DNS -->
                    <div class="rounded-lg border {techStep1Done ? 'border-green-100 bg-green-50/30' : !techStep1Done ? 'border-teal-200 bg-teal-50/20' : 'border-gray-100 bg-gray-50'} p-3">
                      <div class="flex items-center gap-2">
                        <div class="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full {techStep1Done ? 'bg-teal-500' : 'border-2 border-teal-400'}">
                          {#if techStep1Done}
                            <span class="material-symbols-outlined text-[11px] text-white">check</span>
                          {:else}
                            <span class="text-[10px] font-bold text-teal-500">1</span>
                          {/if}
                        </div>
                        <span class="text-xs font-medium {techStep1Done ? 'text-gray-400 line-through' : 'text-gray-800'}">DNS — CNAME record</span>
                      </div>
                      {#if !techStep1Done}
                        <p class="mt-1.5 mb-2 text-[10px] text-gray-500">Add this CNAME to your Cloudflare DNS. Propagation takes 2–5 minutes.</p>
                        <div class="rounded bg-gray-900 px-3 py-2 font-mono text-[10px] text-green-400">
                          techflow.io CNAME → portal.dealmaker.tech
                        </div>
                        <button
                          on:click={() => confirmTechStep(1)}
                          class="mt-2 rounded-lg bg-teal-600 px-3 py-1.5 text-[11px] font-medium text-white hover:bg-teal-700"
                        >
                          CNAME added — confirm →
                        </button>
                      {:else}
                        <span class="mt-1 text-[10px] font-medium text-green-600">✓ DNS propagated</span>
                      {/if}
                    </div>
                    <!-- Step 2: Zapier -->
                    <div class="rounded-lg border {techStep2Done ? 'border-green-100 bg-green-50/30' : techStep1Done ? 'border-teal-200 bg-teal-50/20' : 'border-gray-100 bg-gray-50 opacity-50'} p-3">
                      <div class="flex items-center gap-2">
                        <div class="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full {techStep2Done ? 'bg-teal-500' : techStep1Done ? 'border-2 border-teal-400' : 'border-2 border-gray-300'}">
                          {#if techStep2Done}
                            <span class="material-symbols-outlined text-[11px] text-white">check</span>
                          {:else}
                            <span class="text-[10px] font-bold {techStep1Done ? 'text-teal-500' : 'text-gray-400'}">2</span>
                          {/if}
                        </div>
                        <span class="text-xs font-medium {techStep2Done ? 'text-gray-400 line-through' : 'text-gray-800'}">Zapier — investor sync</span>
                      </div>
                      {#if techStep1Done && !techStep2Done}
                        <p class="mt-1.5 mb-2 text-[10px] text-gray-500">Connect your Zapier account to auto-sync new investors to your CRM on every investment.</p>
                        <button
                          on:click={() => confirmTechStep(2)}
                          class="mt-1 rounded-lg bg-teal-600 px-3 py-1.5 text-[11px] font-medium text-white hover:bg-teal-700"
                        >
                          Zapier connected →
                        </button>
                      {:else if techStep2Done}
                        <span class="mt-1 text-[10px] font-medium text-green-600">✓ Investor sync active</span>
                      {/if}
                    </div>
                    <!-- Step 3: GTM -->
                    <div class="rounded-lg border {techStep3Done ? 'border-green-100 bg-green-50/30' : techStep2Done ? 'border-teal-200 bg-teal-50/20' : 'border-gray-100 bg-gray-50 opacity-50'} p-3">
                      <div class="flex items-center gap-2">
                        <div class="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full {techStep3Done ? 'bg-teal-500' : techStep2Done ? 'border-2 border-teal-400' : 'border-2 border-gray-300'}">
                          {#if techStep3Done}
                            <span class="material-symbols-outlined text-[11px] text-white">check</span>
                          {:else}
                            <span class="text-[10px] font-bold {techStep2Done ? 'text-teal-500' : 'text-gray-400'}">3</span>
                          {/if}
                        </div>
                        <span class="text-xs font-medium {techStep3Done ? 'text-gray-400 line-through' : 'text-gray-800'}">GTM — analytics snippet</span>
                      </div>
                      {#if techStep2Done && !techStep3Done}
                        <p class="mt-1.5 mb-2 text-[10px] text-gray-500">Add the GTM snippet to your deal page. Paste before closing &lt;/body&gt; tag.</p>
                        <div class="rounded bg-gray-900 px-3 py-2 font-mono text-[10px] text-green-400 overflow-x-auto">
                          &lt;script&gt;(function(w,d,s,l,i)...&lt;/script&gt;
                        </div>
                        <button
                          on:click={() => confirmTechStep(3)}
                          class="mt-2 rounded-lg bg-teal-600 px-3 py-1.5 text-[11px] font-medium text-white hover:bg-teal-700"
                        >
                          Snippet confirmed →
                        </button>
                      {:else if techStep3Done}
                        <span class="mt-1 text-[10px] font-medium text-green-600">✓ Analytics tracking active</span>
                      {/if}
                    </div>
                  </div>
                </div>

              {:else if item.type === 'launch'}
                <!-- Launch card -->
                <div class="ml-9 rounded-xl border border-teal-200 bg-teal-50/40 p-6 text-center">
                  <div class="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-teal-100">
                    <span class="material-symbols-outlined text-3xl text-teal-600">check_circle</span>
                  </div>
                  <h3 class="mb-1 text-base font-bold text-gray-900">TechFlow Inc is live</h3>
                  <p class="mb-4 text-xs text-gray-500">Your offering is now visible to investors.</p>
                  <div class="grid grid-cols-3 gap-3">
                    {#each [['Day 18', 'Time to live'], ['$1.5M', 'Target raise'], ['0', 'Open blockers']] as [stat, label]}
                      <div class="rounded-lg bg-white px-3 py-2.5">
                        <p class="text-lg font-bold text-teal-600">{stat}</p>
                        <p class="text-[10px] text-gray-400">{label}</p>
                      </div>
                    {/each}
                  </div>
                  <div class="mt-4 rounded-lg bg-teal-100/60 px-3 py-2">
                    <p class="text-[10px] text-teal-700">Your company profile and data model have been saved. Your next raise will inherit all of this — no re-entry required.</p>
                  </div>
                </div>

              {:else if item.type === 'nudge-in-chat'}
                <!-- In-chat nudge -->
                <div class="ml-9 rounded-xl border border-amber-200 bg-amber-50/50 p-3">
                  <div class="flex items-center gap-2">
                    <span class="material-symbols-outlined text-base text-amber-500">timer</span>
                    <p class="flex-1 text-xs text-amber-800">{nudgeMsg[phase] ?? ''}</p>
                    <button on:click={dismissNudge} class="text-[11px] font-medium text-teal-600 hover:underline">Continue now →</button>
                  </div>
                </div>
              {/if}

            {/if}
            {/each}
          </div>

          <!-- Quick replies — 3 levels: primary/recommended, secondary, escape hatch -->
          {#if quickReplies.length > 0}
            <div class="flex flex-shrink-0 flex-col gap-2 border-t border-gray-100 px-4 py-3">
              {#each quickReplies as reply}
                {@const isLinkingEscrow = reply.label === 'Connect bank (Plaid)' && escrowLinking}
                {#if reply.recommended}
                  <!-- Level 1: recommended primary action — full-width, teal, labelled -->
                  <button
                    on:click={reply.action}
                    disabled={isLinkingEscrow}
                    class="flex w-full items-center justify-between rounded-xl bg-teal-600 px-4 py-3 text-left transition-colors hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <span class="text-sm font-semibold text-white">
                      {#if isLinkingEscrow}
                        <span class="flex items-center gap-2">
                          <span class="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white"></span>
                          Connecting…
                        </span>
                      {:else}
                        {reply.label}
                      {/if}
                    </span>
                    <span class="rounded-full bg-teal-500/60 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white/90">Recommended</span>
                  </button>
                {:else if !reply.escapeHatch}
                  <!-- Level 2: secondary — outlined, same row -->
                  <button
                    on:click={reply.action}
                    class="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-left text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
                  >
                    {reply.label}
                  </button>
                {:else}
                  <!-- Level 3: escape hatch — plain text, muted -->
                  <button
                    on:click={reply.action}
                    class="px-1 py-1 text-left text-xs text-gray-400 underline-offset-2 hover:text-gray-600 hover:underline"
                  >
                    {reply.label}
                  </button>
                {/if}
              {/each}
            </div>
          {/if}

          <!-- Text input -->
          <div class="flex flex-shrink-0 items-center gap-2 border-t border-gray-100 px-4 py-3">
            <input
              type="text"
              bind:value={chatInput}
              placeholder="Ask the Advisor anything..."
              class="flex-1 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-xs outline-none focus:border-teal-300 focus:bg-white focus:ring-1 focus:ring-teal-100"
              on:keydown={(e) => { if (e.key === 'Enter' && chatInput.trim()) { userText(chatInput); chatInput = ''; } }}
            />
            <button
              on:click={() => { if (chatInput.trim()) { userText(chatInput); chatInput = ''; } }}
              class="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600 text-white hover:bg-teal-700"
            >
              <span class="material-symbols-outlined text-base">send</span>
            </button>
          </div>
        </div>

        <!-- Documents needed card — collapsible -->
        <div class="flex-shrink-0 rounded-xl border {(!doc1Uploaded || !doc2Uploaded) ? 'border-amber-200' : 'border-gray-200'} bg-white shadow-sm overflow-hidden">
          <!-- Header — always visible, click to expand/collapse -->
          <button
            on:click={() => (docsExpanded = !docsExpanded)}
            class="flex w-full items-center gap-2 px-4 py-3 text-left hover:bg-gray-50 transition-colors"
          >
            <span class="material-symbols-outlined text-base {(!doc1Uploaded || !doc2Uploaded) ? 'text-amber-400' : 'text-teal-500'}">
              {(!doc1Uploaded || !doc2Uploaded) ? 'upload_file' : 'check_circle'}
            </span>
            <span class="flex-1 text-xs font-semibold text-gray-700">Documents</span>
            <!-- Quick status chips -->
            {#if !doc1Uploaded || !doc2Uploaded}
              <span class="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-600">
                {(!doc1Uploaded ? 1 : 0) + (!doc2Uploaded ? 1 : 0)} needed
              </span>
            {:else}
              <span class="rounded-full bg-teal-50 px-2 py-0.5 text-[10px] font-medium text-teal-600">4 / 4 ✓</span>
            {/if}
            <span class="material-symbols-outlined text-base text-gray-400 transition-transform {docsExpanded ? 'rotate-180' : ''}">expand_more</span>
          </button>

          <!-- Expandable body -->
          {#if docsExpanded}
            <div class="border-t border-gray-100 px-4 pb-4 pt-3 space-y-3">

              <!-- Doc 1: FY2024 financials -->
              <div class="rounded-lg border {doc1Uploaded ? 'border-gray-100 opacity-60' : 'border-gray-200'} p-3">
                <div class="flex items-start gap-3">
                  <div class="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg {doc1Uploaded ? 'bg-teal-100' : 'bg-red-50'}">
                    <span class="material-symbols-outlined text-base {doc1Uploaded ? 'text-teal-500' : 'text-red-400'}">{doc1Uploaded ? 'check_circle' : 'picture_as_pdf'}</span>
                  </div>
                  <div class="flex-1 min-w-0">
                    <p class="text-xs font-semibold {doc1Uploaded ? 'text-gray-500' : 'text-gray-900'}">FY2024 reviewed financials</p>
                    {#if doc1Uploaded}
                      <p class="text-[10px] text-gray-400">Extracted: Revenue $1.24M · Net income ($180K) · Assets $2.89M</p>
                      <p class="mt-0.5 text-[10px] font-medium text-green-600">Processed by Advisor</p>
                    {:else}
                      <p class="text-[10px] text-gray-500">Reg CF required. Advisor extracts financials → auto-fills Form C §15.</p>
                      <span class="mt-1 inline-block rounded bg-amber-50 px-1.5 py-0.5 text-[10px] text-amber-600">Not in CRM — upload required</span>
                    {/if}
                  </div>
                  {#if !doc1Uploaded}
                    <button
                      on:click={() => simulateUpload(1)}
                      disabled={doc1Uploading}
                      class="flex-shrink-0 rounded-lg bg-teal-600 px-3 py-1.5 text-[11px] font-medium text-white hover:bg-teal-700 disabled:opacity-50"
                    >
                      {doc1Uploading ? 'Uploading…' : 'Upload PDF'}
                    </button>
                  {/if}
                </div>
              </div>

              <!-- Doc 2: Accountant's review report -->
              <div class="rounded-lg border {doc2Uploaded ? 'border-gray-100 opacity-60' : 'border-gray-200'} p-3">
                <div class="flex items-start gap-3">
                  <div class="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg {doc2Uploaded ? 'bg-teal-100' : 'bg-red-50'}">
                    <span class="material-symbols-outlined text-base {doc2Uploaded ? 'text-teal-500' : 'text-red-400'}">{doc2Uploaded ? 'check_circle' : 'picture_as_pdf'}</span>
                  </div>
                  <div class="flex-1 min-w-0">
                    <p class="text-xs font-semibold {doc2Uploaded ? 'text-gray-500' : 'text-gray-900'}">Accountant's review report</p>
                    {#if doc2Uploaded}
                      <p class="text-[10px] text-gray-400">Extracted: Accountant name · Firm · Review scope · Sign-off date</p>
                      <p class="mt-0.5 text-[10px] font-medium text-green-600">Processed by Advisor</p>
                    {:else}
                      <p class="text-[10px] text-gray-500">BD exhibit requirement. Advisor extracts accountant details.</p>
                      <span class="mt-1 inline-block rounded bg-amber-50 px-1.5 py-0.5 text-[10px] text-amber-600">Not in CRM — upload required</span>
                    {/if}
                  </div>
                  {#if !doc2Uploaded}
                    <button
                      on:click={() => simulateUpload(2)}
                      disabled={doc2Uploading}
                      class="flex-shrink-0 rounded-lg bg-teal-600 px-3 py-1.5 text-[11px] font-medium text-white hover:bg-teal-700 disabled:opacity-50"
                    >
                      {doc2Uploading ? 'Uploading…' : 'Upload PDF'}
                    </button>
                  {/if}
                </div>
              </div>

              <!-- Doc 3: Articles (done) -->
              <div class="rounded-lg border border-gray-100 p-3 opacity-60">
                <div class="flex items-center gap-3">
                  <div class="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-teal-100">
                    <span class="material-symbols-outlined text-base text-teal-500">check_circle</span>
                  </div>
                  <div>
                    <p class="text-xs font-semibold text-gray-500">Articles of incorporation</p>
                    <p class="text-[10px] text-gray-400">Extracted: EIN · Date of inc. · Registered agent · State</p>
                  </div>
                </div>
              </div>

              <!-- Doc 4: Cap table (done, 1 flag) -->
              <div class="rounded-lg border border-amber-100 bg-amber-50/20 p-3 opacity-70">
                <div class="flex items-center gap-3">
                  <div class="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-teal-100">
                    <span class="material-symbols-outlined text-base text-teal-500">check_circle</span>
                  </div>
                  <div>
                    <p class="text-xs font-semibold text-gray-500">Cap table</p>
                    <p class="text-[10px] text-gray-400">Extracted: Share classes · Ownership percentages · Option pool</p>
                    <p class="mt-0.5 text-[10px] text-amber-600">1 flag — authorized shares discrepancy</p>
                  </div>
                </div>
              </div>

            </div>
          {/if}
        </div>
      </div>

      <!-- ── Right column: sidebar cards ── -->
      <div class="flex w-72 flex-shrink-0 flex-col gap-4 overflow-y-auto">

        <!-- Nudge alert — system status framing, not user pressure -->
        {#if nudgeVisible}
          <div class="rounded-xl border border-amber-200 bg-amber-50 p-4">
            <div class="mb-2 flex items-center gap-2">
              <span class="material-symbols-outlined text-base text-amber-500">hourglass_top</span>
              <p class="flex-1 text-xs font-semibold text-amber-900">Advisor ready — waiting on one input</p>
            </div>
            <p class="mb-3 text-xs leading-relaxed text-amber-800">{nudgeMsg[phase] ?? ''}</p>
            <!-- Progress bar -->
            <div class="mb-3 h-1 overflow-hidden rounded-full bg-amber-100">
              <div class="h-full rounded-full bg-amber-400 transition-all" style="width: {nudgeProgress}%"></div>
            </div>
            <button
              on:click={dismissNudge}
              class="w-full rounded-xl bg-teal-600 py-2 text-xs font-semibold text-white hover:bg-teal-700"
            >
              Continue now →
            </button>
          </div>
        {/if}

        <!-- Next step card — mirrors primary CTA in plain language -->
        {#if !isLive}
          {@const nextTask = progressTasks.find(t => !t.done)}
          {#if nextTask}
            <div class="rounded-xl border-l-4 border-teal-500 bg-teal-50 px-4 py-3">
              <p class="text-[10px] font-semibold uppercase tracking-wide text-teal-600">Next step</p>
              <p class="mt-0.5 text-sm font-semibold text-gray-900">{nextTask.label}</p>
              <p class="mt-0.5 text-xs text-teal-700">{nextTask.sub} · {nextTask.badge}</p>
            </div>
          {/if}
        {/if}

        <!-- Progress card -->
        <div class="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div class="mb-3 flex items-center justify-between">
            <span class="text-xs font-semibold text-gray-700">Progress</span>
            {#if !isLive}
              <Badge semantic={BadgeColor.WARNING} label="{openDecisions} to go" />
            {:else}
              <Badge semantic={BadgeColor.SUCCESS} label="Complete" />
            {/if}
          </div>
          <div class="space-y-1.5">
            {#each progressTasks as task, i}
              {@const isBlocking = !task.done && i === currentPhaseIdx}
              {@const isFuture   = !task.done && i > currentPhaseIdx}
              <div class="flex items-start gap-2 rounded-lg px-2 py-1.5 transition-colors
                {isBlocking ? 'border-l-2 border-teal-400 bg-teal-50/60 pl-2' : ''}
                {isFuture   ? 'opacity-40' : ''}">
                <!-- Checkbox -->
                <div class="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded
                  {task.done    ? 'bg-teal-500'
                  : isBlocking  ? 'border-2 border-teal-400'
                  : 'border-2 border-gray-200'}">
                  {#if task.done}
                    <span class="material-symbols-outlined text-[10px] text-white">check</span>
                  {:else if isBlocking}
                    <div class="h-1.5 w-1.5 rounded-full bg-teal-400"></div>
                  {/if}
                </div>
                <div class="flex-1 min-w-0">
                  <p class="text-xs {task.done ? 'text-gray-400 line-through' : isBlocking ? 'font-semibold text-gray-900' : 'text-gray-600'}">{task.label}</p>
                  {#if isBlocking}
                    <p class="text-[10px] text-teal-600">Blocking — confirm to proceed</p>
                  {:else}
                    <p class="text-[10px] text-gray-400">{task.sub}</p>
                  {/if}
                </div>
                <span class="flex-shrink-0 rounded px-1.5 py-0.5 text-[9px] font-medium
                  {task.badge === 'your call' || task.badge === 'your action' ? 'bg-indigo-50 text-indigo-600'
                  : task.badge === 'Advisor-led' ? 'bg-teal-50 text-teal-600'
                  : 'bg-gray-100 text-gray-500'}">
                  {task.badge}
                </span>
              </div>
            {/each}
          </div>
        </div>

        <!-- Your deal card -->
        <div class="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <p class="mb-3 text-xs font-semibold text-gray-700">Your deal</p>
          <div class="space-y-1.5">
            {#each [
              ['Company',   'TechFlow Inc'],
              ['Reg type',  'Reg CF'],
              ['Target',    '$1,500,000'],
              ['Security',  'SAFE 6% discount'],
            ] as [key, val]}
              <div class="flex items-center justify-between">
                <span class="text-xs text-gray-400">{key}</span>
                <span class="text-xs font-medium text-gray-800">{val}</span>
              </div>
            {/each}
            <div class="flex items-center justify-between">
              <span class="text-xs text-gray-400">Est. live</span>
              <span class="text-xs font-semibold {isLive ? 'text-teal-600' : 'text-gray-800'}">{isLive ? 'Day 18 ✓' : 'Day 18'}</span>
            </div>
          </div>
        </div>

        <!-- Investment manager card -->
        <div class="rounded-xl border border-gray-200 bg-gray-50 p-4">
          <div class="flex items-center gap-3">
            <div class="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">SC</div>
            <div>
              <p class="text-xs font-semibold text-gray-800">Sarah Chen</p>
              <p class="text-[10px] text-gray-500">Investment Manager · DealMaker</p>
            </div>
          </div>
          <p class="mt-2.5 text-[10px] leading-relaxed text-gray-600">Sarah is your investment manager — she's watching your raise on her dashboard and will personally review anything flagged before BD sign-off.</p>
        </div>

      </div>
    </div>
    {/if}

  </div>
</div>
