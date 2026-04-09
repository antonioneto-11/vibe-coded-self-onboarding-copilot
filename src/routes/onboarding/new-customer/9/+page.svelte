<script lang="ts">
  import AnnotationPanel from '../../AnnotationPanel.svelte';
  import {annotationsVisible} from '../../prototypeStore';
  import type {AnnotationEntry} from '../../prototypeStore';
  import {Badge, BadgeColor} from 'Catalyst/components/Badge';
  import {Button} from 'Catalyst/components/Button';
  import {SectionNotice} from 'Catalyst/components/SectionNotice';

  const annotations: AnnotationEntry[] = [
    {solution: 'Embedded document upload in portal',                  rank: 1,     theme: 1, complexity: 'Medium', beta: true},
    {solution: 'Broker dealer review workflow in-product',            rank: 11,    theme: 4, complexity: 'Medium', beta: true},
    {solution: 'Clarification request workflow',                      rank: 18,    theme: 2, complexity: 'Low'},
    {solution: 'SEC EDGAR / CIK code early prompting',                rank: 'N/A', theme: 2, complexity: 'Low'},
    {solution: 'In-product document redlining and review workflow',   rank: 'N/A', theme: 2, complexity: 'Medium'},
  ];
  const painPoint =
    'SharePoint tracking gaps; BD feedback over email with no traceability; EDGAR CIK code surfaces as a last-minute pre-launch item; counsel submits entirely new documents on every revision — forcing DMS to re-review from scratch each time.';

  type PanelState = 'issuer-upload' | 'bd-review' | 'redlining';
  let panelState: PanelState = 'issuer-upload';

  // PROTOTYPE ONLY — document list
  type DocStatus = 'uploaded' | 'pending' | 'missing' | 'flagged';
  type DocItem = {
    id: string;
    category: string;
    label: string;
    status: DocStatus;
    filename?: string;
    clarification?: string;
  };

  const documents: DocItem[] = [
    {id: 'd1', category: 'Corporate', label: 'Articles of Incorporation',   status: 'uploaded', filename: 'Acme_Corp_AOI_2021.pdf'},
    {id: 'd2', category: 'Corporate', label: 'Shareholder register',         status: 'uploaded', filename: 'Shareholders_April2026.xlsx'},
    {id: 'd3', category: 'Corporate', label: 'Board resolution',             status: 'missing'},
    {
      id: 'd4',
      category: 'Financial',
      label: 'Bank statements (Jan–Mar)',
      status: 'flagged',
      filename: 'Bank_Q3_2025.pdf',
      clarification: 'Please provide your most recent 3 months of bank statements (current upload is from Q3 2025).',
    },
    {id: 'd5', category: 'Financial', label: 'Financial projections',        status: 'pending'},
    {id: 'd6', category: 'Offering',  label: 'Term sheet',                   status: 'uploaded', filename: 'TermSheet_v2.pdf'},
    {id: 'd7', category: 'Offering',  label: 'Draft Form C',                 status: 'pending'},
    {id: 'd8', category: 'Offering',  label: 'Use of proceeds breakdown',    status: 'missing'},
  ];

  const docStatusColor: Record<DocStatus, BadgeColor> = {
    uploaded: BadgeColor.SUCCESS,
    pending:  BadgeColor.WARNING,
    missing:  BadgeColor.NEUTRAL,
    flagged:  BadgeColor.ERROR,
  };
  const docStatusLabel: Record<DocStatus, string> = {
    uploaded: 'Uploaded',
    pending:  'Pending',
    missing:  'Missing',
    flagged:  'Action needed',
  };

  let expandedDoc: string | null = null;
  const toggleDoc = (id: string) => {
    expandedDoc = expandedDoc === id ? null : id;
  };

  type Comment = {author: string; section: string; body: string; resolved: boolean};
  const bdComments: Comment[] = [
    {
      author: 'Sarah M. (BD)',
      section: 'Bank statements',
      body: 'Please resubmit with statements from January–March 2026. Q3 2025 is outside the 3-month window.',
      resolved: false,
    },
    {
      author: 'Sarah M. (BD)',
      section: 'Articles of Incorporation',
      body: 'Confirmed — entity structure and registered agent match SEC records.',
      resolved: true,
    },
    {
      author: 'Sarah M. (BD)',
      section: 'Shareholder register',
      body: 'Shareholder register accepted. Note: any additions after this date will require a re-submission.',
      resolved: true,
    },
  ];

  type RedlineComment = {section: string; body: string; resolved: boolean};
  const redlineComments: RedlineComment[] = [
    {
      section: 'Section 4.2 — Revenue figure',
      body: 'Please update the revenue figure to match the audited financials submitted in DD. Currently shows $480K; audited shows $510K.',
      resolved: false,
    },
    {
      section: 'Section 4.2 — Business description',
      body: 'Changed "enterprise supply chain teams" to "mid-market logistics companies" — aligns with updated market positioning in pitch deck.',
      resolved: true,
    },
  ];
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
          <Badge semantic={BadgeColor.INFO} label="🧪 In beta" />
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
            <button
              on:click={() => (panelState = 'redlining')}
              class="rounded px-3 py-1 transition-colors {panelState === 'redlining'
                ? 'bg-gray-900 text-white'
                : 'text-gray-500 hover:text-gray-900'}"
            >
              C — Document Redlining
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="p-8">
      {#if panelState === 'issuer-upload'}
        <!-- ── STATE A: Issuer upload view ── -->
        <div class="max-w-2xl space-y-5">
          <SectionNotice
            semantic="info"
            title="Broker dealer has reviewed 3 of 8 documents — 1 requires your attention"
            message="Jump to the flagged document below to see the specific request."
          />

          <!-- CIK prompt -->
          <div class="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/60 p-4">
            <span class="material-symbols-outlined mt-0.5 text-xl text-amber-500">policy</span>
            <div class="flex-1">
              <p class="text-sm font-semibold text-amber-900">Start your SEC CIK code now</p>
              <p class="mt-0.5 text-xs text-amber-700">
                To file your offering with the SEC, you'll need a CIK code. This takes 2–3 business
                days to obtain — start now so it's ready when you need it.
              </p>
              <div class="mt-2 flex items-center gap-2">
                <Button semantic="brand" label="Get my CIK code →" />
                <Button semantic="neutral" label="Mark complete" />
              </div>
            </div>
          </div>

          <!-- Document checklist -->
          {#each ['Corporate', 'Financial', 'Offering'] as category}
            <div>
              <h3 class="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
                {category} documents
              </h3>
              <div class="space-y-2">
                {#each documents.filter((d) => d.category === category) as doc}
                  <div
                    class="rounded-lg border {doc.status === 'flagged'
                      ? 'border-red-200 bg-red-50/30'
                      : 'border-gray-100 bg-white'}"
                  >
                    <button
                      class="flex w-full items-center gap-3 p-3 text-left"
                      on:click={() => toggleDoc(doc.id)}
                    >
                      <span
                        class="material-symbols-outlined text-xl {doc.status === 'uploaded'
                          ? 'text-green-500'
                          : doc.status === 'flagged'
                            ? 'text-red-500'
                            : 'text-gray-300'}"
                      >
                        {doc.status === 'uploaded' || doc.status === 'flagged'
                          ? 'description'
                          : 'upload_file'}
                      </span>
                      <div class="flex-1">
                        <p class="text-sm font-medium text-gray-800">{doc.label}</p>
                        {#if doc.filename}
                          <p class="text-xs text-gray-400">{doc.filename}</p>
                        {/if}
                      </div>
                      <Badge semantic={docStatusColor[doc.status]} label={docStatusLabel[doc.status]} />
                    </button>
                    {#if doc.status === 'flagged' && expandedDoc === doc.id}
                      <div class="border-t border-red-200 bg-white px-4 py-3">
                        <div class="flex items-start gap-2">
                          <span class="material-symbols-outlined mt-0.5 text-base text-red-400"
                            >chat_bubble</span
                          >
                          <div>
                            <p class="text-xs font-semibold text-red-700">Clarification needed</p>
                            <p class="mt-0.5 text-xs text-gray-600">{doc.clarification}</p>
                          </div>
                        </div>
                        <div class="mt-3">
                          <Button semantic="brand" label="Upload new version" />
                        </div>
                      </div>
                    {/if}
                  </div>
                {/each}
              </div>
            </div>
          {/each}
        </div>

      {:else if panelState === 'bd-review'}
        <!-- ── STATE B: BD Review Panel ── -->
        <div class="max-w-3xl">
          <div class="flex gap-6">
            <div class="flex-1 rounded-xl border border-gray-200 bg-gray-50">
              <div class="flex items-center gap-2 border-b border-gray-200 px-4 py-3">
                <span class="material-symbols-outlined text-base text-gray-400">description</span>
                <span class="text-sm font-medium text-gray-700">Bank_Q3_2025.pdf</span>
                <Badge semantic={BadgeColor.ERROR} label="Outstanding comment" />
              </div>
              <div class="flex h-64 items-center justify-center text-sm text-gray-400">
                Document preview
              </div>
            </div>
            <div class="w-72 flex-shrink-0 space-y-3">
              <h3 class="text-sm font-semibold text-gray-700">BD Review</h3>
              {#each bdComments as comment}
                <div
                  class="rounded-lg border p-3 {comment.resolved
                    ? 'border-green-100 bg-green-50/40'
                    : 'border-amber-200 bg-amber-50/40'}"
                >
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-[10px] font-semibold uppercase tracking-wider text-gray-500"
                      >{comment.section}</span
                    >
                    {#if comment.resolved}
                      <span class="flex items-center gap-0.5 text-[10px] text-green-600">
                        <span class="material-symbols-outlined text-sm">check_circle</span>
                        Resolved
                      </span>
                    {:else}
                      <span class="flex items-center gap-0.5 text-[10px] text-amber-600">
                        <span class="material-symbols-outlined text-sm">pending</span>
                        Outstanding
                      </span>
                    {/if}
                  </div>
                  <p class="mt-1.5 text-xs leading-relaxed text-gray-700">{comment.body}</p>
                  <p class="mt-1 text-[10px] text-gray-400">{comment.author}</p>
                </div>
              {/each}
              <div class="pt-2">
                <div class="group relative">
                  <Button semantic="neutral" label="Resubmit for review" />
                  <div
                    class="pointer-events-none absolute bottom-full left-0 mb-1 hidden w-48 rounded-lg border border-gray-200 bg-white p-2 text-xs text-gray-600 shadow group-hover:block"
                  >
                    Resolve all outstanding comments before resubmitting.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      {:else}
        <!-- ── STATE C: Document Redlining ── -->
        <div class="max-w-3xl">
          <div
            class="mb-4 rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-xs text-gray-600"
          >
            Viewing: <strong>Form C — Section 4.2 Description of Business</strong> · 2 comments · 1
            outstanding
          </div>
          <div class="flex gap-6">
            <!-- Document with tracked changes -->
            <div class="flex-1 overflow-hidden rounded-xl border border-gray-200 bg-white">
              <div class="flex items-center gap-2 border-b border-gray-200 px-4 py-3">
                <span class="material-symbols-outlined text-base text-gray-400">description</span>
                <span class="text-sm font-medium text-gray-700">FormC_Draft_v3.pdf</span>
                <Badge semantic={BadgeColor.ERROR} label="1 outstanding" />
              </div>
              <div class="space-y-3 p-5 font-mono text-xs leading-relaxed text-gray-700">
                <p class="font-bold not-italic text-gray-500">§4.2 Description of Business</p>
                <p class="leading-6">
                  Acme Corp was founded in 2021 and operates as a B2B SaaS platform serving
                  <span class="rounded bg-green-100 px-0.5 text-green-800"
                    >mid-market logistics companies</span
                  >
                  <span class="rounded bg-red-100 px-0.5 text-red-800 line-through"
                    >enterprise supply chain teams</span
                  >. The company generated
                  <span
                    class="cursor-default rounded border-b-2 border-amber-400 bg-amber-50 px-0.5 text-amber-800"
                    title="Comment: revenue figure needs updating">$480,000</span
                  >
                  in revenue for fiscal year 2025.
                </p>
                <p class="text-gray-400">[§4.3 Use of Proceeds — no tracked changes]</p>
                <p class="leading-6">
                  The proceeds will be used primarily for
                  <span class="rounded bg-green-100 px-0.5 text-green-800"
                    >product development (40%), sales & marketing (35%), and operations (25%)</span
                  >.
                </p>
              </div>
              <div class="border-t border-gray-100 px-5 py-3">
                <div class="flex items-center gap-4 text-[10px] text-gray-500">
                  <span class="flex items-center gap-1"
                    ><span class="inline-block h-3 w-3 rounded bg-green-100"></span> Addition</span
                  >
                  <span class="flex items-center gap-1"
                    ><span class="inline-block h-3 w-3 rounded bg-red-100"></span> Deletion</span
                  >
                  <span class="flex items-center gap-1"
                    ><span
                      class="inline-block h-3 w-3 rounded border-b-2 border-amber-400 bg-amber-50"
                    ></span> Outstanding comment</span
                  >
                </div>
              </div>
            </div>

            <!-- DMS comment thread -->
            <div class="w-72 flex-shrink-0 space-y-3">
              <h3 class="text-sm font-semibold text-gray-700">DMS Review</h3>
              {#each redlineComments as comment}
                <div
                  class="rounded-lg border p-3 {comment.resolved
                    ? 'border-green-100 bg-green-50/40'
                    : 'border-amber-200 bg-amber-50/40'}"
                >
                  <div class="flex items-start justify-between gap-2">
                    <span
                      class="text-[10px] font-semibold uppercase leading-snug tracking-wider text-gray-500"
                      >{comment.section}</span
                    >
                    {#if comment.resolved}
                      <span
                        class="flex flex-shrink-0 items-center gap-0.5 text-[10px] text-green-600"
                      >
                        <span class="material-symbols-outlined text-sm">check_circle</span>
                        Resolved
                      </span>
                    {:else}
                      <span
                        class="flex flex-shrink-0 items-center gap-0.5 text-[10px] text-amber-600"
                      >
                        <span class="material-symbols-outlined text-sm">pending</span>
                        Outstanding
                      </span>
                    {/if}
                  </div>
                  <p class="mt-1.5 text-xs leading-relaxed text-gray-700">{comment.body}</p>
                </div>
              {/each}
              <div class="space-y-2 pt-2">
                <div class="group relative">
                  <Button semantic="neutral" label="Resubmit for review" />
                  <div
                    class="pointer-events-none absolute bottom-full left-0 mb-1 hidden w-52 rounded-lg border border-gray-200 bg-white p-2 text-xs text-gray-600 shadow group-hover:block"
                  >
                    Resolve all outstanding comments before resubmitting.
                  </div>
                </div>
                <p class="text-[10px] text-gray-400">1 of 2 comments outstanding · Issuer view</p>
              </div>
            </div>
          </div>
        </div>
      {/if}
    </div>
  </div>

  {#if $annotationsVisible}
    <AnnotationPanel
      screenNum={9}
      screenTitle="Due Diligence Upload + BD Review + Redlining"
      {annotations}
      {painPoint}
    />
  {/if}
</div>
