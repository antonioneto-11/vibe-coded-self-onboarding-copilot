<script lang="ts">
  import AnnotationPanel from '../../AnnotationPanel.svelte';
  import {annotationsVisible} from '../../prototypeStore';
  import type {AnnotationEntry} from '../../prototypeStore';
  import {Button} from 'Catalyst/components/Button';
  import {BaseInput} from 'Catalyst/components/BaseInput';
  import {TextInput} from 'Catalyst/components/TextInput';
  import {SelectInput} from 'Catalyst/components/SelectInput';
  import type {Option} from 'Catalyst/components/SelectInput';

  const annotations: AnnotationEntry[] = [
    {solution: 'Smart intake form (deal-type adaptive)',                                         rank: 18,    theme: 2, complexity: 'Medium'},
    {solution: 'AI document intelligence pipeline (ingestion → pre-population → Form C draft)', rank: 3,     theme: 2, complexity: 'High'},
    {solution: 'Billing contact validation at intake',                                           rank: 'N/A', theme: 2, complexity: 'Low'},
  ];
  const painPoint =
    'Offering structure fields entered manually, often with errors caught at week 10; no standard prep — issuers arrive underprepared and sessions run long or are skipped entirely.';

  // Entity name changed
  let entityChanged = 'no';

  // Fiscal year end
  const fyeOptions: Option[] = [
    {value: 'December 31',  label: 'December 31'},
    {value: 'March 31',     label: 'March 31'},
    {value: 'June 30',      label: 'June 30'},
    {value: 'September 30', label: 'September 30'},
    {value: 'Other',        label: 'Other'},
  ];
  let fyeValue: Option | null = {value: 'December 31', label: 'December 31'};

  // Security type (merged pre-filled + preference)
  const securityTypes = ['SAFE', 'Convertible Note', 'Common Equity', 'Preferred Equity', 'Not sure yet'];
  let securityType = 'Common Equity';

  // Pre-populated text fields
  type SimpleField = {label: string; value: string; source: string; tooltip: string};
  const simpleFields: SimpleField[] = [
    {
      label:   'Minimum investment per investor',
      value:   '$500',
      source:  'Term sheet (TermSheet_v2.pdf)',
      tooltip: 'The smallest amount a single investor can contribute to your raise. Reg CF issuers typically set this between $500 and $1,000 for equity offerings.',
    },
    {
      label:   'Signing officer',
      value:   'Jordan Lee',
      source:  'LinkedIn · company website',
      tooltip: 'The person authorized to sign offering documents on behalf of your company — usually the CEO or a director.',
    },
    {
      label:   'Domain provider',
      value:   'Cloudflare',
      source:  'WHOIS lookup',
      tooltip: 'Your domain registrar. Used to verify your web presence and confirm domain ownership for investor-facing communications.',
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

  // Manual fields
  let perksConsidered = false;
</script>

<div class="flex h-full overflow-hidden">
  <div class="flex-1 overflow-auto">
    <div class="sticky top-0 z-10 border-b border-gray-200 bg-white px-8 py-4">
      <div class="flex items-center gap-3">
        <div>
          <h1 class="text-xl font-semibold text-gray-900">Offering structure</h1>
          <p class="mt-0.5 text-xs text-gray-500">Acme Corp · Step 4 of 4</p>
        </div>
        <div class="ml-auto flex items-center gap-1.5">
          {#each [1, 2, 3, 4] as step}
            <div class="h-1.5 w-8 rounded-full bg-indigo-600"></div>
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
            All of these fields can be updated later if you're not sure yet.
          </p>
        </div>
      </div>
      <div class="space-y-5">

        <!-- Entity name changed -->
        <div>
          <div class="mb-1.5 flex items-center gap-1.5">
            <label class="text-sm font-medium text-gray-700">Entity name changed in the last 3 years?</label>
            <div class="group/tip relative">
              <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
              <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-56 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                Required for SEC compliance. Any name change in the last 3 years must be disclosed in your offering documents.
              </div>
            </div>
            <span class="ml-auto inline-flex items-center rounded border border-orange-200 bg-orange-50 px-1.5 py-0.5 text-[10px] font-medium text-orange-700">Secretary of State (Delaware)</span>
          </div>
          <div class="flex gap-3">
            <button
              on:click={() => (entityChanged = 'no')}
              class="rounded-lg border px-4 py-2 text-sm font-medium transition-colors
                {entityChanged === 'no' ? 'border-indigo-300 bg-indigo-50 text-indigo-700' : 'border-gray-200 text-gray-600 hover:border-gray-300'}"
            >No</button>
            <button
              on:click={() => (entityChanged = 'yes')}
              class="rounded-lg border px-4 py-2 text-sm font-medium transition-colors
                {entityChanged === 'yes' ? 'border-indigo-300 bg-indigo-50 text-indigo-700' : 'border-gray-200 text-gray-600 hover:border-gray-300'}"
            >Yes</button>
          </div>
        </div>

        <!-- Fiscal year end -->
        <div>
          <div class="mb-1.5 flex items-center gap-1.5">
            <label class="text-sm font-medium text-gray-700">Fiscal year end</label>
            <div class="group/tip relative">
              <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
              <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-56 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                The last day of your company's financial year. Used on your Form C and in financial disclosures. Most companies end on December 31.
              </div>
            </div>
            <span class="ml-auto inline-flex items-center rounded border border-orange-200 bg-orange-50 px-1.5 py-0.5 text-[10px] font-medium text-orange-700">SEC EDGAR — prior Form C</span>
          </div>
          <SelectInput options={fyeOptions} bind:value={fyeValue} placeholder="Select date…" />
        </div>

        <!-- Security type (merged) -->
        <div>
          <div class="mb-1.5 flex items-center gap-1.5">
            <label class="text-sm font-medium text-gray-700">Security type</label>
            <div class="group/tip relative">
              <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
              <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-56 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                The type of investment instrument you're offering. This determines how investors participate in your company's growth and affects your Form C filings.
              </div>
            </div>
            <span class="ml-auto inline-flex items-center rounded border border-orange-200 bg-orange-50 px-1.5 py-0.5 text-[10px] font-medium text-orange-700">Term sheet (TermSheet_v2.pdf)</span>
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

        <!-- Editable pre-filled text fields -->
        {#each simpleFields as field, i}
          <div>
            <div class="mb-1.5 flex items-center gap-1.5">
              <label class="text-sm font-medium text-gray-700">{field.label}</label>
              <div class="group/tip relative">
                <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
                <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-56 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                  {field.tooltip}
                </div>
              </div>
              <span class="ml-auto inline-flex items-center rounded border border-orange-200 bg-orange-50 px-1.5 py-0.5 text-[10px] font-medium text-orange-700">{field.source}</span>
            </div>
            <TextInput value={field.value} placeholder="" />
          </div>
        {/each}

        <!-- Investor IR email -->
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

        <!-- Investor jurisdiction -->
        <div>
          <div class="mb-1.5 flex items-center gap-1.5">
            <label class="text-sm font-medium text-gray-700">Investor jurisdiction</label>
            <div class="group/tip relative">
              <span class="material-symbols-outlined cursor-default text-sm text-gray-300 hover:text-gray-400">info</span>
              <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-56 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                Defines who can invest in your offering. Each jurisdiction has different accreditation rules and regulatory requirements.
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

        <!-- Ancillary fee -->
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

        <!-- Target valuation -->
        <div>
          <div class="mb-1.5 flex items-center gap-1.5">
            <label class="text-sm font-medium text-gray-700">
              Pre-money valuation <span class="font-normal text-gray-400">(optional)</span>
            </label>
            <span class="inline-flex items-center rounded border border-orange-200 bg-orange-50 px-1.5 py-0.5 text-[10px] font-medium text-orange-700">Term sheet (TermSheet_v2.pdf)</span>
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

        <!-- Investor perks -->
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
          <a href="/onboarding/new-customer/4">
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
      screenTitle="Intake: Offering Structure (AI pre-populated)"
      {annotations}
      {painPoint}
    />
  {/if}
</div>
