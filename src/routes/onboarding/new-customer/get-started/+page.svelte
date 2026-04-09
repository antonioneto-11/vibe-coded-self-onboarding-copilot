<script lang="ts">
  import {goto} from '$app/navigation';
  import AnnotationPanel from '../../AnnotationPanel.svelte';
  import {annotationsVisible, aoiUploaded} from '../../prototypeStore';
  import type {AnnotationEntry} from '../../prototypeStore';
  import {Badge, BadgeColor} from 'Catalyst/components/Badge';
  import {Button} from 'Catalyst/components/Button';
  import {Modal} from 'Catalyst/components/Modal';
  import {TextInput} from 'Catalyst/components/TextInput';
  import FileDropZone from 'Catalyst/components/FileDropZone/FileDropZone.svelte';

  const annotations: AnnotationEntry[] = [
    {
      solution: 'CRM-to-intake pre-population',
      rank: 'N/A', theme: 2, complexity: 'Low',
      painPoints: 'Intake opens with a blank form even though the issuer\'s company name, website, and contact info are already in HubSpot from the sales cycle — every re-entered field is friction and a source of error.',
      rationale: 'The company website is the single seed input needed to trigger public record lookups. Asking for it on Step 1 — before the issuer has done anything else — means the background pipeline can resolve entity, officer, and filing data while they continue through the wizard.',
    },
    {
      solution: 'AI document intelligence pipeline (ingestion → pre-population → Form C draft)',
      rank: 3, theme: 2, complexity: 'High',
      painPoints: 'WHOIS, state registrations, and SEC EDGAR lookups are currently done by hand during compliance review — weeks after the issuer has already submitted data that may be incorrect or incomplete.',
      rationale: 'Triggering the pipeline at Step 1 gives it 4+ steps of runway to resolve before the issuer reaches Offering Structure. Extracted data arrives pre-populated rather than being entered manually and then corrected later.',
    },
  ];

  // AI kickoff jobs
  let modalOpen = false;
  let allDone   = false;

  type ExtractedItem = {value: string; usedFor: string};
  type Job = {
    label:       string;
    items:       ExtractedItem[];
    conditional?: string; // shown when result depends on issuer history
    done:        boolean;
    ms:          number;
  };
  let jobs: Job[] = [];

  // ── Jobs when AOI was uploaded ──────────────────────────────────────────
  const jobsWithAoi: Job[] = [
    {
      label: 'Extracting entity details from articles of incorporation…',
      items: [
        {value: 'Legal entity name: Acme Corp',             usedFor: 'Exact registered name used on all SEC filings, Form C, and legal documents'},
        {value: 'Entity type: C-Corp',                      usedFor: 'Determines which security types are available and which regulatory path applies'},
        {value: 'State of incorporation: Delaware',         usedFor: 'Required for Secretary of State verification and Form C filing'},
        {value: 'Date of incorporation: March 14, 2021',    usedFor: 'Required disclosure in Form C and due diligence documents'},
        {value: 'Registered agent: Corporation Service Co.', usedFor: 'Required on Form C; used for official legal and SEC correspondence'},
      ],
      done: false, ms: 700,
    },
    {
      label: 'Verifying entity with Delaware Secretary of State…',
      items: [
        {value: 'Entity status: Active',        usedFor: 'Active status required before raise can go live — suspended entities cannot accept investment'},
        {value: 'Name changes: None on file',   usedFor: 'Any name change in the last 3 years must be disclosed in Form C'},
        {value: 'Good standing: Confirmed',     usedFor: 'Required for escrow bank approval and broker-dealer sign-off'},
      ],
      done: false, ms: 1400,
    },
    {
      label: 'Scanning SEC EDGAR for prior filings…',
      items: [
        {value: 'No prior SEC filings found', usedFor: 'CIK registration will be required before Form C can be submitted — prompted later in the flow'},
      ],
      conditional: 'If a prior filing exists: CIK pre-fills the issuer ID field · Fiscal year end pre-fills offering structure · Prior security type and raise amount pre-populate offering terms',
      done: false, ms: 2100,
    },
    {
      label: 'Looking up team and web presence…',
      items: [
        {value: 'Domain registrar: Cloudflare',    usedFor: 'Confirms domain ownership for investor-facing communications and portal setup'},
        {value: 'Signing officer: Jordan Lee',     usedFor: 'Pre-populates the signing officer field on the offering structure screen'},
        {value: 'Employee count: ~12 (LinkedIn)',  usedFor: 'Required in Form C Section 4 — number of employees disclosure'},
      ],
      done: false, ms: 2800,
    },
  ];

  // ── Jobs when no AOI was uploaded ───────────────────────────────────────
  const jobsWithoutAoi: Job[] = [
    {
      label: 'Resolving domain registrar via WHOIS…',
      items: [
        {value: 'Registrar: Cloudflare',                  usedFor: 'Confirms domain ownership for investor-facing communications and portal setup'},
        {value: 'Domain registered: September 2020',      usedFor: 'Corroborates company founding timeline for due diligence'},
      ],
      done: false, ms: 700,
    },
    {
      label: 'Searching Secretary of State records by company name…',
      items: [
        {value: 'Entity found: Acme Corp · Delaware',         usedFor: 'Confirms legal entity name and state of incorporation without AOI upload'},
        {value: 'Status: Active · Incorporated March 2021',   usedFor: 'Active status required before raise can go live; incorporation date required on Form C'},
        {value: 'Name changes: None on file',                 usedFor: 'Any name change in the last 3 years must be disclosed in Form C'},
      ],
      done: false, ms: 1400,
    },
    {
      label: 'Scanning SEC EDGAR for prior filings…',
      items: [
        {value: 'No prior SEC filings found', usedFor: 'CIK registration will be required before Form C can be submitted — prompted later in the flow'},
      ],
      conditional: 'If a prior filing exists: CIK pre-fills the issuer ID field · Fiscal year end pre-fills offering structure · Prior security type and raise amount pre-populate offering terms',
      done: false, ms: 2100,
    },
    {
      label: 'Looking up signing officer and team via website…',
      items: [
        {value: 'Signing officer: Jordan Lee',    usedFor: 'Pre-populates the signing officer field on the offering structure screen'},
        {value: 'Employee count: ~12 (LinkedIn)', usedFor: 'Required in Form C Section 4 — number of employees disclosure'},
      ],
      done: false, ms: 2800,
    },
  ];

  // ── Compliance / KYC — always run, not shown to issuer ──────────────────
  let hiddenJobs: Job[] = [
    {
      label: 'Running AML and financial crime screening…',
      items: [{value: 'No matches found across 50+ financial crime databases', usedFor: 'Required for broker-dealer approval before raise can go live'}],
      done: false, ms: 1100,
    },
    {
      label: 'Checking OFAC and global sanctions lists…',
      items: [{value: 'Clear across all active watchlists', usedFor: 'Required for regulatory compliance; any flag is reviewed by the internal compliance team before approval'}],
      done: false, ms: 1900,
    },
    {
      label: 'Verifying beneficial ownership…',
      items: [{value: 'Ultimate beneficial owner: Jordan Lee (51%)', usedFor: 'Required for FinCEN compliance and escrow bank KYC verification'}],
      done: false, ms: 2600,
    },
  ];

  function start() {
    jobs = ($aoiUploaded ? jobsWithAoi : jobsWithoutAoi).map((j) => ({...j, done: false}));
    allDone = false;
    modalOpen = true;
    jobs.forEach((job, i) => {
      setTimeout(() => {
        jobs[i].done = true;
        jobs = [...jobs];
        if (jobs.every((j) => j.done)) allDone = true;
      }, job.ms);
    });
    hiddenJobs.forEach((job, i) => {
      setTimeout(() => {
        hiddenJobs[i].done = true;
        hiddenJobs = [...hiddenJobs];
      }, job.ms);
    });
  }

  function dismiss() {
    modalOpen = false;
    goto('/onboarding/new-customer/company-details');
  }

  // Articles of Incorporation — optional early upload
  type UploadState = 'idle' | 'uploading' | 'extracting' | 'done';
  let aoiState: UploadState = 'idle';
  let aoiFilename = '';
  let aoiProgress = 0;
  let aoiFile: File | null = null;

  $: if (aoiFile) simulateAoiUpload(aoiFile.name);

  function simulateAoiUpload(filename: string) {
    if (aoiState !== 'idle') return;
    aoiFilename = filename;
    aoiState = 'uploading';
    aoiProgress = 0;

    let progress = 0;
    const tick = setInterval(() => {
      progress += Math.random() * 18 + 7;
      if (progress >= 100) {
        clearInterval(tick);
        aoiProgress = 100;
        // Jump straight to done — extracted fields surface on the next screen
        setTimeout(() => { aoiState = 'done'; aoiUploaded.set(true); }, 400);
      } else {
        aoiProgress = Math.round(progress);
      }
    }, 180);
  }
</script>

<div class="flex h-full overflow-hidden">
  <div class="flex-1 overflow-auto">
    <div class="sticky top-0 z-10 border-b border-gray-200 bg-white px-8 py-4">
      <div class="flex items-center gap-3">
        <div>
          <h1 class="text-xl font-semibold text-gray-900">Let's get started</h1>
          <p class="mt-0.5 text-xs text-gray-500">Acme Corp · Company setup · Step 1 of 3</p>
        </div>
        <div class="ml-auto flex items-center gap-1.5">
          {#each [1, 2, 3] as step}
            <div class="h-1.5 w-8 rounded-full {step === 1 ? 'bg-indigo-600' : 'bg-gray-200'}"></div>
          {/each}
        </div>
      </div>
    </div>

    <div class="mx-auto max-w-xl px-8 py-8">
      <div class="space-y-6">
        <div>
          <h2 class="text-base font-semibold text-gray-900">Tell us about your company</h2>
          <p class="mt-1 text-sm text-gray-500">
            We'll look up public records and pre-fill your intake form — saving time on later steps.
          </p>
        </div>

        <div class="space-y-4">
          <!-- Company website -->
          <div>
            <label class="mb-1.5 block text-sm font-medium text-gray-700">Company website</label>
            <TextInput value="https://acmecorp.com" placeholder="https://yourcompany.com" />
            <div class="mt-1 flex items-center gap-1.5">
              <span class="inline-flex items-center rounded border border-orange-200 bg-orange-50 px-1.5 py-0.5 text-[10px] font-medium text-orange-700">HubSpot CRM</span>
              <span class="text-[10px] text-gray-400">Used to look up your domain registrar and team information</span>
            </div>
          </div>

          <!-- Articles of Incorporation — optional at this step -->
          <div>
            <div class="mb-1.5 flex items-center gap-2">
              <label class="text-sm font-medium text-gray-700">Articles of Incorporation</label>
              <Badge semantic={BadgeColor.NEUTRAL} label="Optional" />
            </div>

            {#if aoiState === 'idle'}
              <FileDropZone bind:file={aoiFile} accept=".pdf,.doc,.docx" hint="PDF, DOC up to 50 MB" />

            {:else if aoiState === 'uploading' || aoiState === 'extracting'}
              <div class="rounded-lg border border-gray-100 bg-white p-4">
                <div class="flex items-center gap-2.5">
                  <span class="material-symbols-outlined text-base text-gray-400">description</span>
                  <span class="flex-1 truncate text-xs font-medium text-gray-700">{aoiFilename}</span>
                  <span class="text-xs tabular-nums text-gray-400">{aoiProgress}%</span>
                </div>
                <div class="mt-2.5 h-1.5 overflow-hidden rounded-full bg-gray-100">
                  <div class="h-full rounded-full bg-indigo-500 transition-all duration-150" style="width: {aoiProgress}%"></div>
                </div>
              </div>

            {:else if aoiState === 'done'}
              <div class="rounded-lg border border-green-100 bg-white p-4">
                <div class="flex items-center gap-2">
                  <span class="material-symbols-outlined text-base text-green-500">check_circle</span>
                  <span class="flex-1 text-xs font-medium text-gray-700">{aoiFilename}</span>
                  <Badge semantic={BadgeColor.SUCCESS} label="Received" />
                </div>
              </div>
            {/if}
            <div class="mt-1 flex items-center gap-1.5">
              <span class="text-[10px] text-gray-400">Used to extract your entity details and pre-fill your company profile</span>
            </div>
          </div>
        </div>

        <div class="flex justify-end">
          <Button semantic="brand" label="Continue →" on:click={start} />
        </div>
      </div>
    </div>

    <!-- Background lookup modal -->
    <Modal
      bind:open={modalOpen}
      title="Background extraction pipeline"
      size="sm"
      on:close={dismiss}
    >
      <svelte:fragment slot="body">
        <div class="space-y-5 px-6 py-5">
          <p class="text-sm text-gray-500">
            {allDone
              ? 'Extraction complete. Structured data is ready to be mapped to intake fields.'
              : 'Triggered on form submission. These jobs run server-side and resolve before the issuer reaches the relevant intake steps.'}
          </p>

          <div class="space-y-2">
            {#each jobs as job}
              <div class="rounded-lg border {job.done ? 'border-green-100 bg-green-50/40' : 'border-gray-100 bg-gray-50'}">
                {#if job.done}
                  <div class="px-3 py-2.5">
                    <div class="flex items-center gap-2 text-sm font-medium text-gray-700">
                      <span class="material-symbols-outlined text-base text-green-500">check_circle</span>
                      {job.label.replace('…', '')}
                    </div>
                    <div class="mt-2 ml-6 space-y-2">
                      {#each job.items as item}
                        <div>
                          <p class="text-xs font-medium text-gray-700">{item.value}</p>
                          <p class="text-xs text-gray-400">→ {item.usedFor}</p>
                        </div>
                      {/each}
                      {#if job.conditional}
                        <div class="mt-1 rounded border border-indigo-100 bg-indigo-50/60 px-2.5 py-1.5">
                          <p class="text-xs text-indigo-600"><span class="font-medium">If prior filing found:</span> {job.conditional}</p>
                        </div>
                      {/if}
                    </div>
                  </div>
                {:else}
                  <div class="flex items-center gap-3 px-3 py-2.5">
                    <div class="h-4 w-4 flex-shrink-0 animate-spin rounded-full border-2 border-gray-200 border-t-indigo-500"></div>
                    <span class="text-sm text-gray-500">{job.label}</span>
                  </div>
                {/if}
              </div>
            {/each}
          </div>

          <div class="space-y-2">
            <p class="text-xs text-gray-500">
              These checks are required for regulatory compliance. Results feed into the issuer's risk profile and are reviewed internally before the raise is approved to go live.
            </p>
            {#each hiddenJobs as job}
              <div class="rounded-lg border {job.done ? 'border-green-100 bg-green-50/40' : 'border-gray-100 bg-gray-50'}">
                {#if job.done}
                  <div class="px-3 py-2.5">
                    <div class="flex items-center gap-2 text-sm font-medium text-gray-700">
                      <span class="material-symbols-outlined text-base text-green-500">check_circle</span>
                      {job.label.replace('…', '')}
                    </div>
                    <div class="mt-2 ml-6 space-y-2">
                      {#each job.items as item}
                        <div>
                          <p class="text-xs font-medium text-gray-700">{item.value}</p>
                          <p class="text-xs text-gray-400">→ {item.usedFor}</p>
                        </div>
                      {/each}
                    </div>
                  </div>
                {:else}
                  <div class="flex items-center gap-3 px-3 py-2.5">
                    <div class="h-4 w-4 flex-shrink-0 animate-spin rounded-full border-2 border-gray-200 border-t-indigo-500"></div>
                    <span class="text-sm text-gray-500">{job.label}</span>
                  </div>
                {/if}
              </div>
            {/each}
          </div>
        </div>
      </svelte:fragment>
      <svelte:fragment slot="footer">
        <div class="flex w-full justify-end">
          <Button semantic="brand" label="Close" on:click={dismiss} />
        </div>
      </svelte:fragment>
    </Modal>
  </div>

  {#if $annotationsVisible}
    <AnnotationPanel
      screenNum={2}
      screenTitle="Intake: Seed Inputs + AI Kickoff"
      {annotations}
    />
  {/if}
</div>
