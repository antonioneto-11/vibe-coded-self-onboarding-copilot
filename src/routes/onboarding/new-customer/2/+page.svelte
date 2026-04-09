<script lang="ts">
  import {goto} from '$app/navigation';
  import AnnotationPanel from '../../AnnotationPanel.svelte';
  import {annotationsVisible} from '../../prototypeStore';
  import type {AnnotationEntry} from '../../prototypeStore';
  import {Button} from 'Catalyst/components/Button';
  import {Modal} from 'Catalyst/components/Modal';
  import {TextInput} from 'Catalyst/components/TextInput';
  import {SelectInput} from 'Catalyst/components/SelectInput';
  import type {Option} from 'Catalyst/components/SelectInput';

  const annotations: AnnotationEntry[] = [
    {solution: 'CRM-to-intake pre-population',                                                     rank: 'N/A', theme: 2, complexity: 'Low'},
    {solution: 'AI document intelligence pipeline (ingestion → pre-population → Form C draft)',    rank: 3,     theme: 2, complexity: 'High'},
  ];
  const painPoint =
    'Intake opens with a blank form — data already in CRM re-entered manually; WHOIS, state registrations, and EDGAR lookups done by hand (if at all) during compliance review weeks later.';

  // Prior raise selection
  let priorRaiseValue = 'no';
  $: priorRaise = priorRaiseValue === 'yes';

  // Country / state selects
  const countryOptions: Option[] = [
    {value: 'US',    label: 'United States'},
    {value: 'CA',    label: 'Canada'},
    {value: 'OTHER', label: 'Other'},
  ];

  const usStateOptions: Option[] = [
    'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut',
    'Delaware', 'District of Columbia', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois',
    'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts',
    'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada',
    'New Hampshire', 'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota',
    'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina',
    'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington',
    'West Virginia', 'Wisconsin', 'Wyoming',
  ].map((s) => ({value: s, label: s}));

  const canadianProvinceOptions: Option[] = [
    'Alberta', 'British Columbia', 'Manitoba', 'New Brunswick',
    'Newfoundland and Labrador', 'Northwest Territories', 'Nova Scotia', 'Nunavut',
    'Ontario', 'Prince Edward Island', 'Quebec', 'Saskatchewan', 'Yukon',
  ].map((p) => ({value: p, label: p}));

  // PROTOTYPE ONLY — pre-populated from HubSpot CRM
  let incorporationCountry: Option | null = {value: 'US', label: 'United States'};
  let incorporationState:   Option | null = {value: 'Delaware', label: 'Delaware'};

  $: regionOptions = incorporationCountry?.value === 'CA' ? canadianProvinceOptions : usStateOptions;
  $: regionLabel   = incorporationCountry?.value === 'CA' ? 'Province / territory' : 'State';
  $: showRegion    = incorporationCountry?.value === 'US' || incorporationCountry?.value === 'CA';

  function onCountrySelect() {
    incorporationState = null;
  }

  // AI kickoff jobs
  let modalOpen = false;
  let allDone   = false;

  type Job = {label: string; result: string; done: boolean; ms: number};
  let jobs: Job[] = [
    {label: 'Resolving domain registrar…',             result: 'Registrar: Cloudflare',                              done: false, ms: 700},
    {label: 'Checking state business records…',        result: 'Entity history: incorporated 2021, no name changes', done: false, ms: 1400},
    {label: 'Scanning public filings for prior raises…', result: 'Fiscal year end: December 31 · Prior raise on file', done: false, ms: 2100},
    {label: 'Checking LinkedIn and company website…',  result: 'Signing officer: Jordan Lee',                        done: false, ms: 2800},
  ];

  let hiddenJobs: Job[] = [
    {label: 'Running anti-money laundering screening…', result: 'No matches found against financial crime, fraud, or politically exposed person databases', done: false, ms: 1100},
    {label: 'Checking sanctions lists…',                result: 'Clear across all watched lists',                    done: false, ms: 1900},
    {label: 'Verifying beneficial ownership…',          result: 'Ultimate beneficial owner: Jordan Lee (51%)',       done: false, ms: 2600},
  ];

  function start() {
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
    goto('/onboarding/new-customer/3');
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

          <!-- Legal entity name -->
          <div>
            <label class="mb-1.5 block text-sm font-medium text-gray-700">Legal entity name</label>
            <TextInput value="Acme Corp" placeholder="As registered" />
            <span class="mt-1 inline-flex items-center rounded border border-orange-200 bg-orange-50 px-1.5 py-0.5 text-[10px] font-medium text-orange-700">HubSpot CRM</span>
          </div>

          <!-- Country + state selects -->
          <div class="grid grid-cols-2 gap-3">
            <div>
              <SelectInput
                labelText="Country of incorporation"
                options={countryOptions}
                bind:value={incorporationCountry}
                placeholder="Select country…"
                on:select={onCountrySelect}
              />
              <span class="mt-1 inline-flex items-center rounded border border-orange-200 bg-orange-50 px-1.5 py-0.5 text-[10px] font-medium text-orange-700">HubSpot CRM</span>
            </div>
            {#if showRegion}
              <div>
                <SelectInput
                  labelText="{regionLabel} of incorporation"
                  options={regionOptions}
                  bind:value={incorporationState}
                  placeholder="Select {regionLabel.toLowerCase()}…"
                />
                <span class="mt-1 inline-flex items-center rounded border border-orange-200 bg-orange-50 px-1.5 py-0.5 text-[10px] font-medium text-orange-700">HubSpot CRM</span>
              </div>
            {/if}
          </div>

          <!-- Prior raise selection -->
          <div>
            <label class="mb-2 block text-sm font-medium text-gray-700">
              Have you raised capital publicly before?
            </label>
            <div class="flex gap-3">
              <button
                on:click={() => (priorRaiseValue = 'no')}
                class="rounded-lg border px-4 py-2 text-sm font-medium transition-colors
                  {priorRaiseValue === 'no' ? 'border-indigo-300 bg-indigo-50 text-indigo-700' : 'border-gray-200 text-gray-600 hover:border-gray-300'}"
              >No</button>
              <button
                on:click={() => (priorRaiseValue = 'yes')}
                class="rounded-lg border px-4 py-2 text-sm font-medium transition-colors
                  {priorRaiseValue === 'yes' ? 'border-indigo-300 bg-indigo-50 text-indigo-700' : 'border-gray-200 text-gray-600 hover:border-gray-300'}"
              >Yes</button>
            </div>
            {#if priorRaise}
              <div class="mt-3 space-y-3">
                <div>
                  <label class="mb-1.5 block text-sm font-medium text-gray-700">
                    SEC CIK number
                    <span class="font-normal text-gray-400">(optional)</span>
                  </label>
                  <TextInput value="" placeholder="e.g. 0001234567" />
                  <div class="mt-1 flex items-center gap-1.5">
                    <span class="inline-flex items-center gap-0.5 rounded border border-orange-200 bg-orange-50 px-1.5 py-0.5 text-[10px] font-medium text-orange-700">HubSpot CRM <span class="opacity-60">?</span></span>
                    <span class="text-[10px] text-gray-400">Your SEC issuer ID — lets us pull your filing history and fiscal year end</span>
                  </div>
                </div>
                <div>
                  <label class="mb-1.5 block text-sm font-medium text-gray-700">
                    Prior Form C URL
                    <span class="font-normal text-gray-400">(optional)</span>
                  </label>
                  <TextInput value="" placeholder="e.g. https://www.sec.gov/cgi-bin/browse-edgar?…" />
                  <div class="mt-1 flex items-center gap-1.5">
                    <span class="inline-flex items-center gap-0.5 rounded border border-orange-200 bg-orange-50 px-1.5 py-0.5 text-[10px] font-medium text-orange-700">HubSpot CRM <span class="opacity-60">?</span></span>
                    <span class="text-[10px] text-gray-400">Lets us pre-load your prior offering terms and counsel details</span>
                  </div>
                </div>
              </div>
            {/if}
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
              <div
                class="flex items-center gap-3 rounded-lg border px-3 py-2.5
                  {job.done ? 'border-green-100 bg-green-50/40' : 'border-gray-100 bg-gray-50'}"
              >
                {#if job.done}
                  <span class="material-symbols-outlined text-base text-green-500">check_circle</span>
                  <span class="text-sm text-gray-700">{job.result}</span>
                {:else}
                  <div class="h-4 w-4 flex-shrink-0 animate-spin rounded-full border-2 border-gray-200 border-t-indigo-500"></div>
                  <span class="text-sm text-gray-500">{job.label}</span>
                {/if}
              </div>
            {/each}
          </div>

          <div class="space-y-2">
            <p class="text-xs text-gray-500">
              These checks are required for regulatory compliance. Results feed into the issuer's risk profile and are reviewed internally before the raise is approved to go live.
            </p>
              {#each hiddenJobs as job}
                <div
                  class="flex items-center gap-3 rounded-lg border px-3 py-2.5
                    {job.done ? 'border-green-100 bg-green-50/40' : 'border-gray-100 bg-gray-50'}"
                >
                  {#if job.done}
                    <span class="material-symbols-outlined text-base text-green-500">check_circle</span>
                    <span class="text-sm text-gray-700">{job.result}</span>
                  {:else}
                    <div class="h-4 w-4 flex-shrink-0 animate-spin rounded-full border-2 border-gray-200 border-t-indigo-500"></div>
                    <span class="text-sm text-gray-500">{job.label}</span>
                  {/if}
                </div>
              {/each}
          </div>
        </div>
      </svelte:fragment>
      <svelte:fragment slot="footer">
        <div class="flex w-full justify-end">
          <Button
            semantic="brand"
            label="Close"
            on:click={dismiss}
          />
        </div>
      </svelte:fragment>
    </Modal>
  </div>

  {#if $annotationsVisible}
    <AnnotationPanel
      screenNum={2}
      screenTitle="Intake: Seed Inputs + AI Kickoff"
      {annotations}
      {painPoint}
    />
  {/if}
</div>
