<script lang="ts">
  import AnnotationPanel from '../../AnnotationPanel.svelte';
  import {annotationsVisible, aoiUploaded, aoiExtractedData} from '../../prototypeStore';
  import type {AnnotationEntry} from '../../prototypeStore';
  import {Button} from 'Catalyst/components/Button';
  import {TextInput} from 'Catalyst/components/TextInput';
  import {SelectInput} from 'Catalyst/components/SelectInput';
  import type {Option} from 'Catalyst/components/SelectInput';

  const annotations: AnnotationEntry[] = [
    {solution: 'CRM-to-intake pre-population',                                                     rank: 'N/A', theme: 2, complexity: 'Low'},
    {solution: 'AI document intelligence pipeline (ingestion → pre-population → Form C draft)',    rank: 3,     theme: 2, complexity: 'High'},
  ];
  const painPoint =
    'Company details entered manually on every raise even though most are static — entity name, type, state, and registered agent rarely change and should be confirmed once and reused.';

  const entityTypeOptions: Option[] = [
    {value: 'C-Corp', label: 'C-Corporation'},
    {value: 'S-Corp', label: 'S-Corporation'},
    {value: 'LLC',    label: 'Limited Liability Company (LLC)'},
    {value: 'LP',     label: 'Limited Partnership (LP)'},
    {value: 'LLP',    label: 'Limited Liability Partnership (LLP)'},
    {value: 'Other',  label: 'Other'},
  ];

  let entityTypeValue: Option | null = null;
  $: if ($aoiUploaded) {
    entityTypeValue = entityTypeOptions.find((o) => o.value === $aoiExtractedData.entityType) ?? null;
  }

  const usStateOptions: Option[] = [
    'Alabama','Alaska','Arizona','Arkansas','California','Colorado','Connecticut',
    'Delaware','District of Columbia','Florida','Georgia','Hawaii','Idaho','Illinois',
    'Indiana','Iowa','Kansas','Kentucky','Louisiana','Maine','Maryland','Massachusetts',
    'Michigan','Minnesota','Mississippi','Missouri','Montana','Nebraska','Nevada',
    'New Hampshire','New Jersey','New Mexico','New York','North Carolina','North Dakota',
    'Ohio','Oklahoma','Oregon','Pennsylvania','Rhode Island','South Carolina',
    'South Dakota','Tennessee','Texas','Utah','Vermont','Virginia','Washington',
    'West Virginia','Wisconsin','Wyoming',
  ].map((s) => ({value: s, label: s}));

  let stateValue: Option | null = {value: 'Delaware', label: 'Delaware'};
  $: if ($aoiUploaded) {
    stateValue = usStateOptions.find((o) => o.value === $aoiExtractedData.state) ?? null;
  }
</script>

<div class="flex h-full overflow-hidden">
  <div class="flex-1 overflow-auto">
    <div class="sticky top-0 z-10 border-b border-gray-200 bg-white px-8 py-4">
      <div class="flex items-center gap-3">
        <div>
          <h1 class="text-xl font-semibold text-gray-900">Company details</h1>
          <p class="mt-0.5 text-xs text-gray-500">Acme Corp · Company setup · Step 2 of 3</p>
        </div>
        <div class="ml-auto flex items-center gap-1.5">
          {#each [1, 2, 3] as step}
            <div class="h-1.5 w-8 rounded-full {step <= 2 ? 'bg-indigo-600' : 'bg-gray-200'}"></div>
          {/each}
        </div>
      </div>
    </div>

    <div class="mx-auto max-w-2xl px-8 py-8">
      <div class="space-y-4">

        <div class="rounded-xl border border-gray-200 bg-white p-5">
          <div class="mb-4 flex items-start justify-between gap-4">
            <div>
              {#if $aoiUploaded}
                <p class="text-xs text-gray-500">Extracted from your Articles of Incorporation — review and edit if needed.</p>
              {:else}
                <p class="text-xs text-gray-500">Please confirm the following details.</p>
              {/if}
            </div>
            {#if $aoiUploaded}
              <span class="inline-flex shrink-0 items-center gap-1 rounded border border-orange-200 bg-orange-50 px-2 py-0.5 text-[10px] font-medium text-orange-700">
                <span class="material-symbols-outlined text-[10px] leading-none">description</span>
                Articles of Incorporation
              </span>
            {/if}
          </div>

          <div class="space-y-3">
            <div class="grid grid-cols-2 gap-3">
              <div>
                <div class="mb-1 flex items-center gap-1">
                  <label class="text-xs font-medium text-gray-600">Legal entity name</label>
                  <div class="group/tip relative">
                    <span class="material-symbols-outlined cursor-default text-xs text-gray-300 hover:text-gray-400">info</span>
                    <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-60 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                      The exact name your company is registered under with the state. Must match your Articles of Incorporation — this appears on all SEC filings and legal documents.
                    </div>
                  </div>
                </div>
                <TextInput value={$aoiUploaded ? $aoiExtractedData.entityName : 'Acme Corp'} placeholder="As registered" />
              </div>
              <div>
                <div class="mb-1 flex items-center gap-1">
                  <label class="text-xs font-medium text-gray-600">Entity type</label>
                  <div class="group/tip relative">
                    <span class="material-symbols-outlined cursor-default text-xs text-gray-300 hover:text-gray-400">info</span>
                    <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-60 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                      Your company's legal structure. Determines which security types are available and which regulatory requirements apply to your raise.
                    </div>
                  </div>
                </div>
                <SelectInput options={entityTypeOptions} bind:value={entityTypeValue} placeholder="Select type…" />
              </div>
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <div class="mb-1 flex items-center gap-1">
                  <label class="text-xs font-medium text-gray-600">State of incorporation</label>
                  <div class="group/tip relative">
                    <span class="material-symbols-outlined cursor-default text-xs text-gray-300 hover:text-gray-400">info</span>
                    <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-60 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                      The US state where your company was legally formed. Required for Secretary of State verification.
                    </div>
                  </div>
                </div>
                <SelectInput options={usStateOptions} bind:value={stateValue} placeholder="Select state…" />
              </div>
              <div>
                <div class="mb-1 flex items-center gap-1">
                  <label class="text-xs font-medium text-gray-600">Date of incorporation</label>
                  <div class="group/tip relative">
                    <span class="material-symbols-outlined cursor-default text-xs text-gray-300 hover:text-gray-400">info</span>
                    <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-60 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                      The date your company was officially formed with the state. Required for due diligence review.
                    </div>
                  </div>
                </div>
                <TextInput value={$aoiUploaded ? $aoiExtractedData.dateIncorporated : ''} placeholder="e.g. March 14, 2021" />
              </div>
            </div>
            <div>
              <div class="mb-1 flex items-center gap-1">
                <label class="text-xs font-medium text-gray-600">Registered agent</label>
                <div class="group/tip relative">
                  <span class="material-symbols-outlined cursor-default text-xs text-gray-300 hover:text-gray-400">info</span>
                  <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-60 -translate-x-1/2 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                    A person or company designated to receive official legal and government correspondence on your behalf.
                  </div>
                </div>
              </div>
              <TextInput value={$aoiUploaded ? $aoiExtractedData.registeredAgent : ''} placeholder="e.g. Corporation Service Co." />
            </div>
          </div>
        </div>

        <div class="flex justify-between pt-2">
          <a href="/onboarding/new-customer/get-started">
            <Button semantic="neutral" label="← Back" />
          </a>
          <a href="/onboarding/new-customer/team-contacts">
            <Button semantic="brand" label="Continue →" />
          </a>
        </div>
      </div>
    </div>
  </div>

  {#if $annotationsVisible}
    <AnnotationPanel
      screenNum={3}
      screenTitle="Intake: Company Details"
      {annotations}
      {painPoint}
    />
  {/if}
</div>
