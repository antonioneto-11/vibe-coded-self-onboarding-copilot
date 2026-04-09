<script lang="ts">
  import AnnotationPanel from '../../AnnotationPanel.svelte';
  import {annotationsVisible} from '../../prototypeStore';
  import type {AnnotationEntry} from '../../prototypeStore';
  import {Badge, BadgeColor} from 'Catalyst/components/Badge';
  import {Button} from 'Catalyst/components/Button';
  import {SectionNotice} from 'Catalyst/components/SectionNotice';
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

  type PanelState = 'issuer-upload' | 'bd-review';
  let panelState: PanelState = 'issuer-upload';

  // PROTOTYPE ONLY — document list
  type DocStatus = 'not_uploaded' | 'uploaded' | 'completed';
  type DocItem = {
    id: string;
    category: string;
    label: string;
    status: DocStatus;
    filename?: string;
  };

  const documents: DocItem[] = [
    {id: 'd1', category: 'Corporate', label: 'Articles of Incorporation',   status: 'completed',    filename: 'Acme_Corp_AOI_2021.pdf'},
    {id: 'd2', category: 'Corporate', label: 'Shareholder register',         status: 'completed',    filename: 'Shareholders_April2026.xlsx'},
    {id: 'd3', category: 'Corporate', label: 'Board resolution',             status: 'not_uploaded'},
    {id: 'd4', category: 'Financial', label: 'Bank statements (Q1 2026)',    status: 'not_uploaded'},
    {id: 'd5', category: 'Financial', label: 'Financial projections',        status: 'not_uploaded'},
    {id: 'd6', category: 'Offering',  label: 'Term sheet',                   status: 'completed',    filename: 'TermSheet_v2.pdf'},
    {id: 'd7', category: 'Offering',  label: 'Draft Form C',                 status: 'not_uploaded'},
    {id: 'd8', category: 'Offering',  label: 'Use of proceeds breakdown',    status: 'not_uploaded'},
  ];

  $: completedCount = documents.filter((d) => {
    const assess = docAssessState[d.id] ?? 'idle';
    return (assess === 'idle' && d.status === 'completed') ||
           (assess === 'accepted' && bdReview[d.id]?.decision === 'accepted');
  }).length;

  // PROTOTYPE ONLY — document hints
  const docHints: Record<string, string> = {
    d1: 'Confirms your legal entity type, registered agent, and initial structure.',
    d2: 'A current list of all shareholders and their ownership percentages.',
    d3: 'A signed resolution authorizing the company to raise capital via this offering.',
    d4: 'Three months of recent statements to verify cash position and financial health.',
    d5: 'Your forward-looking revenue and expense model.',
    d6: 'The proposed terms of the investment, including valuation and instrument type.',
    d7: 'The SEC disclosure document covering your business, financials, and use of proceeds.',
    d8: 'A detailed breakdown of how you plan to spend the capital raised.',
  };

  // PROTOTYPE ONLY — assessment flow
  type AssessState = 'idle' | 'uploading' | 'reviewing' | 'accepted' | 'issue';

  // Predetermined outcomes: only d4 surfaces an issue on upload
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
    <!-- Header + state toggle -->
    <div class="sticky top-0 z-10 border-b border-gray-200 bg-white px-8 py-4">
      <div class="flex items-center gap-4">
        <div>
          <h1 class="text-xl font-semibold text-gray-900">Due Diligence</h1>
          <p class="mt-0.5 text-xs text-gray-500">Acme Corp · Reg CF</p>
        </div>
        <div class="ml-auto flex items-center gap-3">
          <div class="flex rounded-md border border-gray-200 p-0.5 text-xs font-medium">
            <button
              on:click={() => (panelState = 'issuer-upload')}
              class="rounded px-3 py-1 transition-colors {panelState === 'issuer-upload'
                ? 'bg-gray-900 text-white'
                : 'text-gray-500 hover:text-gray-900'}"
            >
              A — Issuer Upload View
            </button>
            <button
              on:click={() => (panelState = 'bd-review')}
              class="rounded px-3 py-1 transition-colors {panelState === 'bd-review'
                ? 'bg-gray-900 text-white'
                : 'text-gray-500 hover:text-gray-900'}"
            >
              B — BD Review Panel
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="p-8">
      {#if panelState === 'issuer-upload'}
        <!-- ── STATE A: Issuer upload view ── -->
        <div class="mx-auto max-w-5xl space-y-5">
          <!-- BD review progress -->
          <div class="rounded-xl border border-gray-200 bg-white px-5 py-4">
            <div class="mb-2 flex items-center justify-between">
              <div class="flex items-center gap-1">
                <span class="text-sm font-medium text-gray-700">Document review</span>
                <span id="bd-review-label" class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
                <Tooltip triggeredBy="#bd-review-label" placement="top" class="z-20">
                  <p class="max-w-[220px] leading-relaxed">Completed means DealMaker has finished its manual review of the document and confirmed it meets requirements.</p>
                </Tooltip>
              </div>
              <span class="text-xs text-gray-400">{completedCount} of {documents.length} completed</span>
            </div>
            <div class="h-2 overflow-hidden rounded-full bg-gray-100">
              <div class="h-full rounded-full bg-indigo-500 transition-all duration-700" style="width: {(completedCount / documents.length) * 100}%"></div>
            </div>
          </div>

          <!-- Document checklist — 3 columns, one per category -->
          <div class="grid grid-cols-3 gap-4">
            {#each ['Corporate', 'Financial', 'Offering'] as category}
              <div class="space-y-3">
                <h3 class="text-xs font-semibold uppercase tracking-wider text-gray-400">{category} documents</h3>
                {#each documents.filter((d) => d.category === category) as doc}
                  {@const assess = docAssessState[doc.id] ?? 'idle'}
                  {@const bdDecision = bdReview[doc.id] ?? null}
                  {@const isCompleted = (assess === 'idle' && doc.status === 'completed') || (assess === 'accepted' && bdDecision?.decision === 'accepted')}
                  {@const isUploaded = assess === 'accepted' && !bdDecision}
                  {@const isIssue = assess === 'issue' || (assess === 'accepted' && bdDecision?.decision === 'rejected')}
                  {@const isUploading = assess === 'uploading'}
                  {@const isReviewing = assess === 'reviewing'}
                  {@const currentFile = docFiles[doc.id] ?? null}
                  {@const issueMessage = (bdDecision?.decision === 'rejected' && bdDecision.reason) ? bdDecision.reason : (docIssues[doc.id] ?? '')}

                  <div class="rounded-xl border transition-colors
                    {isCompleted  ? 'border-green-200 bg-green-50/20'
                    : isUploaded  ? 'border-indigo-100 bg-indigo-50/20'
                    : isIssue     ? 'border-red-200 bg-red-50/20'
                    : 'border-gray-200 bg-white'}">
                    <div class="p-4">
                      <!-- Header -->
                      <Tooltip triggeredBy="#doc-info-{doc.id}" placement="top">
                        <p class="max-w-[220px] leading-relaxed">{docHints[doc.id]}</p>
                      </Tooltip>
                      <div class="flex items-start justify-between gap-2">
                        <div class="min-w-0">
                          <div class="flex items-center gap-1">
                            <p class="text-sm font-semibold text-gray-900">{doc.label}</p>
                            <span id="doc-info-{doc.id}" class="material-symbols-outlined flex-shrink-0 cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
                          </div>
                        </div>
                        {#if isCompleted}
                          <span class="material-symbols-outlined flex-shrink-0 text-xl text-green-500">check_circle</span>
                        {:else if isUploaded}
                          <span class="flex-shrink-0"><Badge semantic={BadgeColor.INFO} label="Pending review" /></span>
                        {:else if isIssue}
                          <span class="flex-shrink-0"><Badge semantic={BadgeColor.ERROR} label="Action needed" /></span>
                        {:else if !isUploading && !isReviewing}
                          <span class="flex-shrink-0"><Badge semantic={BadgeColor.WARNING} label="Upload now" /></span>
                        {/if}
                      </div>

                      <!-- Body -->
                      <div class="mt-3">
                        {#if isUploading}
                          <!-- Upload progress -->
                          <div class="rounded-lg border border-gray-100 bg-white p-3">
                            <div class="flex min-w-0 items-center gap-2">
                              <span class="material-symbols-outlined flex-shrink-0 text-base text-gray-400">description</span>
                              <span class="min-w-0 flex-1 truncate text-xs font-medium text-gray-700">{currentFile?.name ?? ''}</span>
                              <span class="flex-shrink-0 text-xs tabular-nums text-gray-400">{docUploadProgress[doc.id] ?? 0}%</span>
                            </div>
                            <div class="mt-2 h-1.5 overflow-hidden rounded-full bg-gray-100">
                              <div class="h-full rounded-full bg-indigo-500 transition-all duration-150" style="width:{docUploadProgress[doc.id] ?? 0}%"></div>
                            </div>
                          </div>

                        {:else if isReviewing}
                          <!-- Assessment in progress -->
                          <div class="rounded-lg border border-indigo-100 bg-white p-3">
                            <div class="flex items-center justify-between gap-2">
                              <div class="flex min-w-0 items-center gap-2">
                                <span class="material-symbols-outlined flex-shrink-0 text-base text-gray-400">description</span>
                                <span class="min-w-0 truncate text-xs font-medium text-gray-700">{currentFile?.name ?? ''}</span>
                              </div>
                              <div class="flex flex-shrink-0 items-center gap-1 text-xs text-indigo-600">
                                <div class="h-3 w-3 animate-spin rounded-full border-2 border-indigo-200 border-t-indigo-500"></div>
                                Reviewing…
                              </div>
                            </div>
                          </div>

                        {:else if isCompleted}
                          <!-- Completed — BD reviewed -->
                          <label class="flex cursor-pointer items-center gap-2 rounded-lg border border-green-100 bg-white p-3 transition-colors hover:border-gray-200">
                            <input type="file" class="sr-only" on:change={(e) => handleFileInput(e, doc.id)} />
                            <span class="material-symbols-outlined flex-shrink-0 text-base text-green-500">description</span>
                            <span class="flex-1 truncate text-xs font-medium text-gray-700">{currentFile?.name ?? (doc.filename ?? '')}</span>
                          </label>

                        {:else if isUploaded}
                          <!-- Uploaded — pending BD review -->
                          <label class="flex cursor-pointer items-center gap-2 rounded-lg border border-indigo-100 bg-white p-3 transition-colors hover:border-gray-200">
                            <input type="file" class="sr-only" on:change={(e) => handleFileInput(e, doc.id)} />
                            <span class="material-symbols-outlined flex-shrink-0 text-base text-indigo-400">description</span>
                            <span class="flex-1 truncate text-xs font-medium text-gray-700">{currentFile?.name ?? (doc.filename ?? '')}</span>
                          </label>

                        {:else if isIssue}
                          <!-- Issue found -->
                          <div class="mb-2 flex min-w-0 items-center gap-2 rounded-lg border border-gray-100 bg-white p-3">
                            <span class="material-symbols-outlined flex-shrink-0 text-base text-gray-400">description</span>
                            <span class="min-w-0 flex-1 truncate text-xs font-medium text-gray-700">{currentFile?.name ?? (doc.filename ?? '')}</span>
                          </div>
                          <div class="mb-2 flex items-start gap-1.5 rounded-lg border border-red-200 bg-red-50/60 px-3 py-2">
                            <span class="material-symbols-outlined mt-0.5 flex-shrink-0 text-sm text-red-500">error</span>
                            <p class="text-xs leading-relaxed text-red-800">{issueMessage}</p>
                          </div>
                          <label class="flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-lg border-2 border-dashed border-neutral-300 bg-neutral-50 px-4 py-5 text-center transition-colors hover:border-indigo-300 hover:bg-indigo-50/40">
                            <input type="file" class="sr-only" accept=".pdf,.doc,.docx,.xlsx" on:change={(e) => handleFileInput(e, doc.id)} />
                            <span class="material-symbols-outlined text-xl text-gray-400">upload_file</span>
                            <span class="text-xs font-medium text-neutral-700">Upload corrected file</span>
                          </label>

                        {:else}
                          <!-- Idle — not yet uploaded -->
                          <label class="flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-lg border-2 border-dashed border-neutral-300 bg-neutral-50 px-4 py-5 text-center transition-colors hover:border-indigo-300 hover:bg-indigo-50/40">
                            <input type="file" class="sr-only" accept=".pdf,.doc,.docx,.xlsx" on:change={(e) => handleFileInput(e, doc.id)} />
                            <span class="material-symbols-outlined text-xl text-gray-400">upload_file</span>
                            <span class="text-xs font-medium text-neutral-700">Click to select or drag a file</span>
                            <span class="text-xs text-neutral-400">PDF, DOC up to 50 MB</span>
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
        <!-- ── STATE B: BD Review Panel ── -->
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
                <!-- Doc header -->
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

                <!-- Actions -->
                <div class="px-5 py-4 space-y-3">
                  {#if showRejectionInput === doc.id}
                    <textarea
                      class="w-full rounded-lg border border-gray-200 px-3 py-2 text-xs text-gray-700 placeholder-gray-400 focus:border-indigo-300 focus:outline-none"
                      rows="2"
                      placeholder="Describe the issue so the issuer knows what to fix…"
                      bind:value={rejectionDraft[doc.id]}
                    ></textarea>
                    <div class="flex gap-2">
                      <Button semantic="error" label="Send rejection" on:click={() => bdReject(doc.id)} />
                      <Button style="outlined" semantic="neutral" label="Cancel" on:click={() => showRejectionInput = null} />
                    </div>
                  {:else}
                    <div class="flex gap-2">
                      <Button semantic="brand" label="Accept" on:click={() => bdAccept(doc.id)} />
                      <Button style="outlined" semantic="neutral" label="Reject" on:click={() => showRejectionInput = doc.id} />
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
