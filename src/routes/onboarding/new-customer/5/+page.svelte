<script lang="ts">
  import AnnotationPanel from '../../AnnotationPanel.svelte';
  import {annotationsVisible} from '../../prototypeStore';
  import type {AnnotationEntry} from '../../prototypeStore';
  import {Badge, BadgeColor} from 'Catalyst/components/Badge';
  import {Button} from 'Catalyst/components/Button';
  import {BaseInput} from 'Catalyst/components/BaseInput';
  import {TextInput} from 'Catalyst/components/TextInput';
  import {SelectInput} from 'Catalyst/components/SelectInput';
  import type {Option} from 'Catalyst/components/SelectInput';
  import FileDropZone from 'Catalyst/components/FileDropZone/FileDropZone.svelte';

  const annotations: AnnotationEntry[] = [
    {solution: 'Smart intake form (deal-type adaptive)',                                         rank: 18,    theme: 2, complexity: 'Medium'},
    {solution: 'AI document intelligence pipeline (ingestion → pre-population → Form C draft)', rank: 3,     theme: 2, complexity: 'High'},
    {solution: 'Billing contact validation at intake',                                           rank: 'N/A', theme: 2, complexity: 'Low'},
  ];
  const painPoint =
    'Offering structure fields entered manually, often with errors caught at week 10; no standard prep — issuers arrive underprepared and sessions run long or are skipped entirely.';

  // ── Document upload zones ──────────────────────────────────────────────
  type UploadState = 'idle' | 'uploading' | 'extracting' | 'done';

  type Zone = {
    id: string;
    label: string;
    required: boolean;
    hint: string;
    fields: string[];
    state: UploadState;
    filename: string;
    uploadProgress: number;
    visibleFields: number;
  };

  // PROTOTYPE ONLY — term sheet pre-fills security type + min investment; pitch deck is optional context
  let zones: Zone[] = [
    {
      id: 'termsheet',
      label: 'Draft term sheet or subscription agreement',
      required: false,
      hint: 'Pre-fills your security type and minimum investment below — upload if you have one',
      fields: ['Security type: Convertible Note', 'Minimum investment: $500'],
      state: 'idle',
      filename: '',
      uploadProgress: 0,
      visibleFields: 0,
    },
    {
      id: 'pitch',
      label: 'Prior pitch deck',
      required: false,
      hint: 'Helps our team understand your company story and raise goals',
      fields: ['Community: 4,200 LinkedIn · 8,100 Instagram', 'Roadmap Q3 2026: Series A', 'Founded 2021 · 12 FTEs'],
      state: 'idle',
      filename: '',
      uploadProgress: 0,
      visibleFields: 0,
    },
  ];

  let termsheetFile: File | null = null;
  let pitchFile:     File | null = null;

  $: if (termsheetFile) simulateUpload('termsheet', termsheetFile.name);
  $: if (pitchFile)     simulateUpload('pitch',     pitchFile.name);

  function simulateUpload(id: string, filename: string) {
    const idx = zones.findIndex((z) => z.id === id);
    if (idx < 0 || zones[idx].state !== 'idle') return;

    zones[idx] = {...zones[idx], state: 'uploading', filename, uploadProgress: 0};
    zones = [...zones];

    let progress = 0;
    const tick = setInterval(() => {
      progress += Math.random() * 18 + 7;
      if (progress >= 100) {
        progress = 100;
        clearInterval(tick);
        zones[idx] = {...zones[idx], uploadProgress: 100};
        zones = [...zones];

        setTimeout(() => {
          zones[idx] = {...zones[idx], state: 'extracting', visibleFields: 0};
          zones = [...zones];

          const total = zones[idx].fields.length;
          let revealed = 0;
          const fieldTick = setInterval(() => {
            revealed++;
            zones[idx] = {...zones[idx], visibleFields: revealed};
            zones = [...zones];
            if (revealed >= total) {
              clearInterval(fieldTick);
              setTimeout(() => {
                zones[idx] = {...zones[idx], state: 'done'};
                zones = [...zones];
                // Pre-fill offering fields when term sheet is uploaded
                if (id === 'termsheet') {
                  securityType = 'Convertible Note';
                  simpleFields[0] = {...simpleFields[0], value: '500', source: 'Term sheet (uploaded)'};
                  simpleFields = [...simpleFields];
                }
              }, 500);
            }
          }, 550);
        }, 350);
      } else {
        zones[idx] = {...zones[idx], uploadProgress: Math.round(progress)};
        zones = [...zones];
      }
    }, 180);
  }

  // ── Offering form fields ───────────────────────────────────────────────

  const securityTypes = ['SAFE', 'Convertible Note', 'Common Equity', 'Preferred Equity', 'Not sure yet'];
  let securityType = 'Not sure yet';

  type SimpleField = {label: string; value: string; source: string; tooltip: string};
  let simpleFields: SimpleField[] = [
    {
      label:   'Minimum investment per investor',
      value:   '',
      source:  '',
      tooltip: 'The smallest amount a single investor can contribute to your raise. Reg CF issuers typically set this between $500 and $1,000 for equity offerings.',
    },
    {
      label:   'Signing officer',
      value:   'Jordan Lee',
      source:  'LinkedIn · company website',
      tooltip: 'The person authorized to sign offering documents on behalf of your company — usually the CEO or a director.',
    },
  ];

  // Jurisdiction toggles
  let usSelected   = true;
  let caSelected   = false;
  let intlSelected = false;

  // Pre-money valuation — auto-formats with commas
  let valuationRaw = 8000000;
  $: valuationFormatted = valuationRaw.toLocaleString('en-US');

  function onValuationInput(e: Event) {
    const input = e.target as HTMLInputElement;
    const digits = input.value.replace(/[^0-9]/g, '');
    valuationRaw = digits ? parseInt(digits, 10) : 0;
    input.value = valuationRaw.toLocaleString('en-US');
  }

  let perksConsidered = false;
</script>

<div class="flex h-full overflow-hidden">
  <div class="flex-1 overflow-auto">
    <div class="sticky top-0 z-10 border-b border-gray-200 bg-white px-8 py-4">
      <div class="flex items-center gap-3">
        <div>
          <h1 class="text-xl font-semibold text-gray-900">Configure your offering</h1>
          <p class="mt-0.5 text-xs text-gray-500">Acme Corp · Offering setup · Step 1 of 2</p>
        </div>
        <div class="ml-auto flex items-center gap-1.5">
          {#each [1, 2] as step}
            <div class="h-1.5 w-8 rounded-full {step === 1 ? 'bg-indigo-600' : 'bg-gray-200'}"></div>
          {/each}
        </div>
      </div>
    </div>

    <div class="mx-auto max-w-2xl px-8 py-8">
      <div class="mb-6 flex items-start gap-3 rounded-xl border border-indigo-100 bg-indigo-50/60 p-4">
        <span class="material-symbols-outlined mt-0.5 text-xl text-indigo-400">edit_note</span>
        <div>
          <p class="text-sm font-semibold text-indigo-900">Fill in what you know</p>
          <p class="mt-0.5 text-xs text-indigo-700">
            All of these fields can be updated later. Upload your term sheet to pre-fill key fields automatically.
          </p>
        </div>
      </div>

      <div class="space-y-5">

        <!-- ── Document uploads ──────────────────────────────────────────── -->
        <div>
          <p class="mb-3 text-sm font-semibold text-gray-700">Documents <span class="font-normal text-gray-400">(optional)</span></p>
          <div class="space-y-3">
            {#each zones as zone (zone.id)}
              <div
                class="rounded-xl border transition-colors
                  {zone.state === 'done'
                    ? 'border-green-200 bg-green-50/20'
                    : zone.state === 'extracting'
                      ? 'border-indigo-200 bg-indigo-50/20'
                      : 'border-dashed border-gray-200 bg-gray-50/50'}"
              >
                <div class="p-4">
                  <div class="flex items-start gap-2">
                    <div class="flex-1">
                      <p class="text-sm font-medium text-gray-800">{zone.label}</p>
                      <p class="mt-0.5 text-xs text-gray-500">{zone.hint}</p>
                    </div>
                    {#if zone.state === 'done'}
                      <span class="material-symbols-outlined text-lg text-green-500">check_circle</span>
                    {/if}
                  </div>

                  <div class="mt-3">
                    {#if zone.state === 'idle'}
                      {#if zone.id === 'termsheet'}
                        <FileDropZone bind:file={termsheetFile} accept=".pdf,.doc,.docx" hint="PDF, DOC up to 50 MB" />
                      {:else}
                        <FileDropZone bind:file={pitchFile} accept=".pdf,.ppt,.pptx" hint="PDF, PPTX up to 50 MB" />
                      {/if}

                    {:else if zone.state === 'uploading'}
                      <div class="rounded-lg border border-gray-100 bg-white p-3">
                        <div class="flex items-center gap-2.5">
                          <span class="material-symbols-outlined text-base text-gray-400">description</span>
                          <span class="flex-1 truncate text-xs font-medium text-gray-700">{zone.filename}</span>
                          <span class="text-xs tabular-nums text-gray-400">{zone.uploadProgress}%</span>
                        </div>
                        <div class="mt-2 h-1.5 overflow-hidden rounded-full bg-gray-100">
                          <div class="h-full rounded-full bg-indigo-500 transition-all duration-150" style="width: {zone.uploadProgress}%"></div>
                        </div>
                      </div>

                    {:else if zone.state === 'extracting'}
                      <div class="rounded-lg border border-indigo-100 bg-white p-3">
                        <div class="flex items-center justify-between gap-2">
                          <div class="flex items-center gap-2">
                            <span class="material-symbols-outlined text-base text-gray-400">description</span>
                            <span class="text-xs font-medium text-gray-700">{zone.filename}</span>
                          </div>
                          <div class="flex items-center gap-1 text-xs text-indigo-600">
                            <div class="h-3 w-3 animate-spin rounded-full border-2 border-indigo-200 border-t-indigo-500"></div>
                            Extracting fields…
                          </div>
                        </div>
                        <div class="mt-2.5 flex min-h-[24px] flex-wrap gap-1.5">
                          {#each zone.fields as field, i}
                            <span
                              class="rounded-full border px-2.5 py-0.5 text-[10px] font-medium transition-all duration-300
                                {i < zone.visibleFields
                                  ? 'border-indigo-100 bg-indigo-50 text-indigo-700 opacity-100'
                                  : 'border-transparent bg-transparent text-transparent opacity-0'}"
                            >{field}</span>
                          {/each}
                        </div>
                      </div>

                    {:else if zone.state === 'done'}
                      <div class="rounded-lg border border-green-100 bg-white p-3">
                        <div class="flex items-center gap-2">
                          <span class="material-symbols-outlined text-base text-green-500">check_circle</span>
                          <span class="flex-1 text-xs font-medium text-gray-700">{zone.filename}</span>
                          <Badge semantic={BadgeColor.SUCCESS} label="Received" />
                        </div>
                      </div>
                    {/if}
                  </div>
                </div>
              </div>
            {/each}
          </div>
        </div>

        <div class="border-t border-gray-100 pt-1"></div>

        <!-- ── Security type ──────────────────────────────────────────────── -->
        <div>
          <div class="mb-1.5 flex items-center gap-1.5">
            <label class="text-sm font-medium text-gray-700">Security type</label>
            <div class="group/tip relative">
              <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
              <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-56 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                The type of investment instrument you're offering. This determines how investors participate in your company's growth and affects your Form C filings.
              </div>
            </div>
            {#if zones.find(z => z.id === 'termsheet')?.state === 'done'}
              <span class="ml-auto inline-flex items-center rounded border border-orange-200 bg-orange-50 px-1.5 py-0.5 text-[10px] font-medium text-orange-700">Term sheet (uploaded)</span>
            {/if}
          </div>
          <div class="flex flex-wrap gap-2">
            {#each securityTypes as opt}
              <button
                on:click={() => (securityType = opt)}
                class="rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors
                  {securityType === opt
                    ? 'border-indigo-300 bg-indigo-50 text-indigo-700'
                    : 'border-gray-200 text-gray-600 hover:border-gray-300'}"
              >{opt}</button>
            {/each}
          </div>
        </div>

        <!-- ── Pre-fillable text fields ───────────────────────────────────── -->
        {#each simpleFields as field}
          <div>
            <div class="mb-1.5 flex items-center gap-1.5">
              <label class="text-sm font-medium text-gray-700">{field.label}</label>
              <div class="group/tip relative">
                <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
                <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-56 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                  {field.tooltip}
                </div>
              </div>
              {#if field.source}
                <span class="ml-auto inline-flex items-center rounded border border-orange-200 bg-orange-50 px-1.5 py-0.5 text-[10px] font-medium text-orange-700">{field.source}</span>
              {/if}
            </div>
            <TextInput value={field.value} placeholder={field.label === 'Minimum investment per investor' ? 'e.g. 500' : ''} />
          </div>
        {/each}

        <!-- ── Investor IR email ───────────────────────────────────────────── -->
        <div>
          <div class="mb-1.5 flex items-center gap-1.5">
            <label class="text-sm font-medium text-gray-700">Investor IR email</label>
            <div class="group/tip relative">
              <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
              <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-56 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                A dedicated email address for investor questions during your raise. Shown publicly on your campaign page.
              </div>
            </div>
            <span class="ml-auto inline-flex items-center gap-0.5 rounded border border-orange-200 bg-orange-50 px-1.5 py-0.5 text-[10px] font-medium text-orange-700">Company website <span class="opacity-60">?</span></span>
          </div>
          <TextInput value="invest@acmecorp.com" placeholder="e.g. invest@acmecorp.com" />
        </div>

        <!-- ── Investor jurisdiction ──────────────────────────────────────── -->
        <div>
          <div class="mb-1.5 flex items-center gap-1.5">
            <label class="text-sm font-medium text-gray-700">Investor jurisdiction</label>
            <div class="group/tip relative">
              <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
              <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-56 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                Defines who can invest in your offering. Each jurisdiction has different accreditation rules and regulatory requirements. This varies by offering type (Reg CF, Reg A, Reg D).
              </div>
            </div>
          </div>
          <div class="space-y-2">
            {#each [
              {key: 'us',   label: 'US accredited & unaccredited investors',            selected: usSelected,   toggle: () => (usSelected = !usSelected)},
              {key: 'ca',   label: 'Canadian accredited investors',                     selected: caSelected,   toggle: () => (caSelected = !caSelected)},
              {key: 'intl', label: 'International accredited & unaccredited investors',  selected: intlSelected, toggle: () => (intlSelected = !intlSelected)},
            ] as opt}
              <button
                on:click={opt.toggle}
                class="flex w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors
                  {opt.selected ? 'border-indigo-200 bg-indigo-50/60' : 'border-gray-100 bg-white hover:bg-gray-50'}"
              >
                <div class="flex h-4 w-4 flex-shrink-0 items-center justify-center rounded border
                  {opt.selected ? 'border-indigo-500 bg-indigo-500' : 'border-gray-300 bg-white'}">
                  {#if opt.selected}
                    <span class="material-symbols-outlined text-[10px] font-bold text-white">check</span>
                  {/if}
                </div>
                <span class="text-sm {opt.selected ? 'text-indigo-700' : 'text-gray-700'}">{opt.label}</span>
              </button>
            {/each}
          </div>
        </div>

        <!-- ── Ancillary fee ──────────────────────────────────────────────── -->
        <div>
          <div class="mb-1.5 flex items-center gap-1.5">
            <label class="text-sm font-medium text-gray-700">
              Ancillary fee <span class="font-normal text-gray-400">(optional)</span>
            </label>
            <div class="group/tip relative">
              <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
              <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-56 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                An additional fee charged to investors on top of the standard platform fee. Leave blank if you're not charging one.
              </div>
            </div>
          </div>
          <TextInput value="" placeholder="0" />
        </div>

        <!-- ── Pre-money valuation ────────────────────────────────────────── -->
        <div>
          <div class="mb-1.5 flex items-center gap-1.5">
            <label class="text-sm font-medium text-gray-700">
              Pre-money valuation <span class="font-normal text-gray-400">(optional)</span>
            </label>
            <div class="group/tip relative">
              <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
              <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-56 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                Your company's estimated value at the time of this raise. Used to calculate investor ownership and set conversion terms.
              </div>
            </div>
          </div>
          <BaseInput type="text" placeholder="0" value={valuationFormatted} on:input={onValuationInput}>
            <span slot="prefix" class="flex items-center pl-3 text-sm text-gray-400">$</span>
          </BaseInput>
        </div>

        <!-- ── Investor perks ─────────────────────────────────────────────── -->
        <div>
          <div class="mb-1.5 flex items-center gap-1.5">
            <label class="text-sm font-medium text-gray-700">Are you considering investor perks?</label>
            <div class="group/tip relative">
              <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
              <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-56 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                Non-equity incentives offered to investors, such as product discounts or early access. Perks must comply with SEC rules — time-based perks are not permitted under Reg CF.
              </div>
            </div>
          </div>
          <div class="flex gap-3">
            <button
              on:click={() => (perksConsidered = false)}
              class="rounded-lg border px-4 py-2 text-sm font-medium transition-colors
                {!perksConsidered ? 'border-indigo-300 bg-indigo-50 text-indigo-700' : 'border-gray-200 text-gray-600 hover:border-gray-300'}"
            >No</button>
            <button
              on:click={() => (perksConsidered = true)}
              class="rounded-lg border px-4 py-2 text-sm font-medium transition-colors
                {perksConsidered ? 'border-indigo-300 bg-indigo-50 text-indigo-700' : 'border-gray-200 text-gray-600 hover:border-gray-300'}"
            >Yes</button>
          </div>
        </div>

        <div class="flex justify-between pt-2">
          <a href="/onboarding/new-customer/hub">
            <Button semantic="neutral" label="← Back" />
          </a>
          <a href="/onboarding/new-customer/hub">
            <Button semantic="brand" label="Next →" />
          </a>
        </div>

      </div>
    </div>
  </div>

  {#if $annotationsVisible}
    <AnnotationPanel
      screenNum={5}
      screenTitle="Offering Setup: Configure Your Offering"
      {annotations}
      {painPoint}
    />
  {/if}
</div>
