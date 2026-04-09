<script lang="ts">
  import {onMount} from 'svelte';
  import {page} from '$app/stores';
  import AnnotationPanel from '../../AnnotationPanel.svelte';
  import {annotationsVisible, bacComplete, bipComplete} from '../../prototypeStore';
  import type {AnnotationEntry} from '../../prototypeStore';
  import {Badge, BadgeColor} from 'Catalyst/components/Badge';
  import {Button} from 'Catalyst/components/Button';
  import {Tooltip} from 'Catalyst/components/Tooltip';

  const annotations: AnnotationEntry[] = [
    {solution: 'Embedded document upload in portal',                  rank: 1,     theme: 1, complexity: 'Medium', beta: true},
    {solution: 'Broker dealer review workflow in-product',            rank: 11,    theme: 4, complexity: 'Medium', beta: true},
    {solution: 'Clarification request workflow',                      rank: 18,    theme: 2, complexity: 'Low'},
    {solution: 'SEC EDGAR / CIK code early prompting',                rank: 'N/A', theme: 2, complexity: 'Low'},
    {solution: 'In-product document redlining and review workflow',   rank: 'N/A', theme: 2, complexity: 'Medium'},
  ];
  const painPoint =
    'SharePoint tracking gaps; BD feedback over email with no traceability; EDGAR CIK code surfaces as a last-minute pre-launch item; counsel submits entirely new documents on every revision — forcing DMS to re-review from scratch each time.';

  type PanelState = 'documents' | 'bd-review';
  let panelState: PanelState = 'documents';

  function toggleBDReview() {
    panelState = panelState === 'bd-review' ? 'documents' : 'bd-review';
  }

  // PROTOTYPE ONLY — document list
  type DocStatus = 'not_uploaded' | 'completed' | 'from_profile';
  type DocItem = {
    id: string;
    label: string;
    status: DocStatus;
    filename?: string;
    formLink?: string;
  };

  type DocCategory = {label: string; docs: DocItem[]};

  const documents: DocItem[] = [
    {id: 'd1',   label: 'Articles of Incorporation',    status: 'from_profile'},
    {id: 'd2',   label: 'Shareholder register',          status: 'completed',    filename: 'Shareholders_April2026.xlsx'},
    {id: 'd_ba', label: 'Bad actor certifications',      status: 'not_uploaded', formLink: '/onboarding/new-customer/bad-actor-check'},
    {id: 'd_bip',label: 'Business Information Packet',   status: 'not_uploaded', formLink: '/onboarding/new-customer/bip'},
    {id: 'd3',   label: 'Board resolution',              status: 'not_uploaded'},
    {id: 'd4',   label: 'Bank statements (Q1 2026)',     status: 'not_uploaded'},
    {id: 'd5',   label: 'Financial projections',         status: 'not_uploaded'},
    {id: 'd6',   label: 'Term sheet',                    status: 'completed',    filename: 'TermSheet_v2.pdf'},
    {id: 'd7',   label: 'Draft Form C',                  status: 'not_uploaded'},
    {id: 'd8',   label: 'Use of proceeds breakdown',     status: 'not_uploaded'},
  ];

  // PROTOTYPE ONLY — grouped by category for column layout
  const docCategories: DocCategory[] = [
    {
      label: 'Corporate',
      docs: documents.filter(d => ['d1', 'd2', 'd_ba', 'd_bip', 'd3'].includes(d.id)),
    },
    {
      label: 'Financial',
      docs: documents.filter(d => ['d4', 'd5'].includes(d.id)),
    },
    {
      label: 'Offering',
      docs: documents.filter(d => ['d6', 'd7', 'd8'].includes(d.id)),
    },
  ];

  // PROTOTYPE ONLY — document hints
  const docHints: Record<string, string> = {
    d1:   'Confirms your legal entity type, registered agent, and initial structure.',
    d2:   'A current list of all shareholders and their ownership percentages.',
    d_ba:  'Certifications from all directors, officers, and 20%+ shareholders confirming no disqualifying events apply to this offering.',
    d_bip: 'Required by your escrow bank (Enterprise Bank and Trust). Covers entity details, financials, and ownership — completed as a web form, not a PDF.',
    d3:   'A signed resolution authorizing the company to raise capital via this specific offering.',
    d4:   'Three months of recent statements to verify cash position and financial health.',
    d5:   'Your forward-looking revenue and expense model.',
    d6:   'The proposed terms of the investment, including valuation and instrument type.',
    d7:   'The SEC disclosure document covering your business, financials, and use of proceeds.',
    d8:   'A detailed breakdown of how you plan to spend the capital raised.',
  };

  $: sectionCompletedCount = documents.filter((d) => {
    const assess = docAssessState[d.id] ?? 'idle';
    return d.status === 'from_profile' ||
           (assess === 'idle' && d.status === 'completed') ||
           (assess === 'accepted' && bdReview[d.id]?.decision === 'accepted');
  }).length;

  // PROTOTYPE ONLY — assessment flow
  type AssessState = 'idle' | 'uploading' | 'reviewing' | 'accepted' | 'issue';

  // d4 (bank statements) surfaces a date issue on upload
  const docIssues: Record<string, string> = {
    d4: 'This file appears to be from Q3 2025. We need statements from January–March 2026.',
  };

  let docFiles: Record<string, File> = {};
  let docAssessState: Record<string, AssessState> = {};
  let docUploadProgress: Record<string, number> = {};

  function handleFileInput(e: Event, docId: string) {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    if (file) {
      docFiles[docId] = file;
      docFiles = {...docFiles};
      simulateAssessment(docId);
    }
  }

  function simulateAssessment(docId: string) {
    docAssessState[docId] = 'uploading';
    docUploadProgress[docId] = 0;
    docAssessState = {...docAssessState};

    let progress = 0;
    const tick = setInterval(() => {
      progress += Math.random() * 18 + 7;
      if (progress >= 100) {
        clearInterval(tick);
        docUploadProgress[docId] = 100;
        docUploadProgress = {...docUploadProgress};
        setTimeout(() => {
          docAssessState[docId] = 'reviewing';
          docAssessState = {...docAssessState};
          setTimeout(() => {
            docAssessState[docId] = docIssues[docId] ? 'issue' : 'accepted';
            docAssessState = {...docAssessState};
          }, 2000);
        }, 300);
      } else {
        docUploadProgress[docId] = Math.round(progress);
        docUploadProgress = {...docUploadProgress};
      }
    }, 150);
  }

  // PROTOTYPE ONLY — BD review decisions
  type BDDecision = {decision: 'accepted' | 'rejected'; reason: string};
  let bdReview: Record<string, BDDecision> = {};
  let rejectionDraft: Record<string, string> = {};
  let showRejectionInput: string | null = null;

  function bdAccept(docId: string) {
    bdReview[docId] = {decision: 'accepted', reason: ''};
    bdReview = {...bdReview};
  }

  function bdReject(docId: string) {
    bdReview[docId] = {decision: 'rejected', reason: rejectionDraft[docId] ?? ''};
    bdReview = {...bdReview};
    showRejectionInput = null;
  }

  $: pendingBDReview = documents.filter((d) => (docAssessState[d.id] ?? 'idle') === 'accepted' && !bdReview[d.id]);
</script>

<div class="flex h-full overflow-hidden">
  <div class="flex-1 overflow-auto">

    <!-- Header + tab toggle -->
    <div class="sticky top-0 z-10 border-b border-gray-200 bg-white px-8 py-4">
      <div class="flex items-center gap-4">
        <div>
          <h1 class="text-xl font-semibold text-gray-900">Due Diligence</h1>
          <p class="mt-0.5 text-xs text-gray-500">Acme Corp · Reg CF</p>
        </div>
        <div class="ml-auto flex items-center gap-3">
          <a href="/onboarding/new-customer/hub" class="text-xs text-gray-400 hover:text-gray-600">← Onboarding Hub</a>
          <button
            on:click={toggleBDReview}
            class="flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors
              {panelState === 'bd-review'
                ? 'border-gray-900 bg-gray-900 text-white'
                : 'border-gray-200 bg-white text-gray-600 hover:border-gray-400 hover:text-gray-900'}"
          >
            <span class="material-symbols-outlined text-sm leading-none">rate_review</span>
            BD Review
            {#if pendingBDReview.length > 0}
              <span class="ml-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-amber-400 text-[10px] font-bold text-white leading-none">{pendingBDReview.length}</span>
            {/if}
          </button>
        </div>
      </div>
    </div>

    <div class="p-8">

      {#if panelState === 'documents'}
        <div class="mx-auto max-w-5xl space-y-5">

          <!-- Progress bar -->
          <div class="rounded-xl border border-gray-200 bg-white px-5 py-4">
            <div class="mb-2 flex items-center justify-between">
              <div class="flex items-center gap-1">
                <span class="text-sm font-medium text-gray-700">Document review</span>
                <span id="bd-review-label" class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
                <Tooltip triggeredBy="#bd-review-label" placement="top" class="z-20">
                  <p class="max-w-[220px] leading-relaxed">Completed means DealMaker has finished its review and confirmed the document meets requirements.</p>
                </Tooltip>
              </div>
              <span class="text-xs text-gray-400">{sectionCompletedCount} of {documents.length} completed</span>
            </div>
            <div class="h-2 overflow-hidden rounded-full bg-gray-100">
              <div
                class="h-full rounded-full bg-indigo-500 transition-all duration-700"
                style="width: {documents.length > 0 ? (sectionCompletedCount / documents.length) * 100 : 0}%"
              ></div>
            </div>
          </div>

          <!-- Document list: Corporate / Financial / Offering -->
          <div class="mx-auto max-w-2xl space-y-8">
            {#each docCategories as category}
              <div class="space-y-3">
                <p class="text-xs font-semibold uppercase tracking-wider text-gray-400">{category.label}</p>
                {#each category.docs as doc}
                  {@const isFromProfile = doc.status === 'from_profile'}
                  {@const assess = docAssessState[doc.id] ?? 'idle'}
                  {@const bdDecision = bdReview[doc.id] ?? null}
                  {@const isFormComplete = !!doc.formLink && ((doc.id === 'd_ba' && $bacComplete) || (doc.id === 'd_bip' && $bipComplete))}
                  {@const isCompleted = !isFromProfile && ((assess === 'idle' && doc.status === 'completed') || (assess === 'accepted' && bdDecision?.decision === 'accepted'))}
                  {@const isUploaded  = assess === 'accepted' && !bdDecision}
                  {@const isIssue     = assess === 'issue' || (assess === 'accepted' && bdDecision?.decision === 'rejected')}
                  {@const isUploading = assess === 'uploading'}
                  {@const isReviewing = assess === 'reviewing'}
                  {@const currentFile = docFiles[doc.id] ?? null}
                  {@const issueMessage = (bdDecision?.decision === 'rejected' && bdDecision.reason) ? bdDecision.reason : (docIssues[doc.id] ?? '')}

                  <div class="rounded-xl border transition-colors
                    {isFormComplete    ? 'border-indigo-100 bg-indigo-50/20'
                    : isFromProfile    ? 'border-gray-200 bg-gray-50/60'
                    : isCompleted      ? 'border-green-200 bg-green-50/20'
                    : isUploaded       ? 'border-indigo-100 bg-indigo-50/20'
                    : isIssue          ? 'border-red-200 bg-red-50/20'
                    : 'border-gray-200 bg-white'}">
                    <div class="flex items-center gap-4 px-4 py-3">
                      <Tooltip triggeredBy="#doc-info-{doc.id}" placement="top">
                        <p class="max-w-[220px] leading-relaxed">{docHints[doc.id]}</p>
                      </Tooltip>

                      <!-- Label + hint icon -->
                      <div class="flex min-w-0 flex-1 items-center gap-1">
                        <p class="text-sm font-medium text-gray-900">{doc.label}</p>
                        <span id="doc-info-{doc.id}" class="material-symbols-outlined flex-shrink-0 cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
                      </div>

                      <!-- Inline file / progress / status area -->
                      <div class="flex flex-shrink-0 items-center gap-3">
                        {#if doc.formLink}
                          {#if isFormComplete}
                            <a
                              href={doc.formLink}
                              class="text-xs text-indigo-500 hover:text-indigo-700"
                            >Edit</a>
                            <Badge semantic={BadgeColor.INFO} label="Pending review" />
                          {:else}
                            <a
                              href={doc.formLink}
                              class="flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700 transition-colors hover:border-indigo-300 hover:bg-indigo-100"
                            >
                              <span class="material-symbols-outlined text-sm">edit_document</span>
                              Complete form →
                            </a>
                          {/if}
                        {:else if isFromProfile}
                          <a
                            href="/onboarding/company-profile"
                            class="flex items-center gap-1.5 text-xs text-indigo-500 hover:text-indigo-700"
                          >
                            <span class="material-symbols-outlined text-sm">domain</span>
                            Company profile
                          </a>
                          <span class="material-symbols-outlined text-xl text-gray-300">check_circle</span>

                        {:else if isUploading}
                          <div class="w-40">
                            <div class="mb-1 flex items-center justify-between">
                              <span class="truncate text-xs text-gray-500">{currentFile?.name ?? ''}</span>
                              <span class="ml-2 flex-shrink-0 text-xs tabular-nums text-gray-400">{docUploadProgress[doc.id] ?? 0}%</span>
                            </div>
                            <div class="h-1.5 overflow-hidden rounded-full bg-gray-100">
                              <div class="h-full rounded-full bg-indigo-500 transition-all duration-150" style="width:{docUploadProgress[doc.id] ?? 0}%"></div>
                            </div>
                          </div>

                        {:else if isReviewing}
                          <div class="flex items-center gap-1.5 text-xs text-indigo-600">
                            <div class="h-3 w-3 animate-spin rounded-full border-2 border-indigo-200 border-t-indigo-500"></div>
                            Reviewing…
                          </div>

                        {:else if isCompleted}
                          <span class="flex items-center gap-1 text-xs text-gray-400">
                            <span class="material-symbols-outlined text-sm text-green-500">description</span>
                            {currentFile?.name ?? (doc.filename ?? '')}
                          </span>
                          <label class="cursor-pointer text-xs text-indigo-500 hover:text-indigo-700">
                            <input type="file" class="sr-only" on:change={(e) => handleFileInput(e, doc.id)} />
                            Replace
                          </label>
                          <span class="material-symbols-outlined text-xl text-green-500">check_circle</span>

                        {:else if isUploaded}
                          <span class="flex items-center gap-1 text-xs text-gray-400">
                            <span class="material-symbols-outlined text-sm text-indigo-400">description</span>
                            {currentFile?.name ?? (doc.filename ?? '')}
                          </span>
                          <Badge semantic={BadgeColor.INFO} label="Pending review" />

                        {:else if isIssue}
                          <div class="flex max-w-xs items-start gap-1.5 rounded-lg border border-red-200 bg-red-50/60 px-3 py-1.5">
                            <span class="material-symbols-outlined mt-0.5 flex-shrink-0 text-sm text-red-500">error</span>
                            <p class="text-xs leading-relaxed text-red-800">{issueMessage}</p>
                          </div>
                          <label class="cursor-pointer text-xs font-medium text-indigo-500 hover:text-indigo-700">
                            <input type="file" class="sr-only" accept=".pdf,.doc,.docx,.xlsx" on:change={(e) => handleFileInput(e, doc.id)} />
                            Upload corrected file
                          </label>

                        {:else}
                          <label class="flex cursor-pointer items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-600 transition-colors hover:border-indigo-300 hover:text-indigo-600">
                            <input type="file" class="sr-only" accept=".pdf,.doc,.docx,.xlsx" on:change={(e) => handleFileInput(e, doc.id)} />
                            <span class="material-symbols-outlined text-sm">upload_file</span>
                            Upload
                          </label>
                        {/if}
                      </div>
                    </div>
                  </div>
                {/each}
              </div>
            {/each}
          </div>
        </div>

      {:else if panelState === 'bd-review'}
        <!-- BD Review Panel -->
        <div class="mx-auto max-w-2xl space-y-4">
          {#if pendingBDReview.length === 0}
            <div class="flex flex-col items-center justify-center gap-2 rounded-xl border border-gray-200 bg-gray-50 py-16 text-center">
              <span class="material-symbols-outlined text-3xl text-gray-300">inbox</span>
              <p class="text-sm font-medium text-gray-500">No documents pending review</p>
              <p class="text-xs text-gray-400">Documents submitted by the issuer will appear here.</p>
            </div>
          {:else}
            {#each pendingBDReview as doc}
              {@const file = docFiles[doc.id]}
              <div class="rounded-xl border border-gray-200 bg-white">
                <div class="flex items-center gap-3 border-b border-gray-100 px-5 py-3.5">
                  <span class="material-symbols-outlined text-base text-gray-400">description</span>
                  <div class="min-w-0 flex-1">
                    <p class="text-sm font-semibold text-gray-900">{doc.label}</p>
                    {#if file}
                      <p class="truncate text-xs text-gray-400">{file.name}</p>
                    {/if}
                  </div>
                  <Badge semantic={BadgeColor.WARNING} label="Awaiting review" />
                </div>
                <div class="space-y-3 px-5 py-4">
                  {#if showRejectionInput === doc.id}
                    <textarea
                      class="w-full rounded-lg border border-gray-200 px-3 py-2 text-xs text-gray-700 placeholder-gray-400 focus:border-indigo-300 focus:outline-none"
                      rows="2"
                      placeholder="Describe the issue so the issuer knows what to fix…"
                      bind:value={rejectionDraft[doc.id]}
                    ></textarea>
                    <div class="flex gap-2">
                      <Button semantic="error" label="Send rejection" on:click={() => bdReject(doc.id)} />
                      <Button style="outlined" semantic="neutral" label="Cancel" on:click={() => (showRejectionInput = null)} />
                    </div>
                  {:else}
                    <div class="flex gap-2">
                      <Button semantic="brand" label="Accept" on:click={() => bdAccept(doc.id)} />
                      <Button style="outlined" semantic="neutral" label="Reject" on:click={() => (showRejectionInput = doc.id)} />
                    </div>
                  {/if}
                </div>
              </div>
            {/each}
          {/if}
        </div>
      {/if}

    </div>
  </div>

  {#if $annotationsVisible}
    <AnnotationPanel
      screenNum={9}
      screenTitle="Due Diligence Upload + BD Review"
      {annotations}
      {painPoint}
    />
  {/if}
</div>
