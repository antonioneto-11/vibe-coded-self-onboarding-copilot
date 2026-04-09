<script lang="ts">
  import AnnotationPanel from '../../AnnotationPanel.svelte';
  import {annotationsVisible, bipComplete} from '../../prototypeStore';
  import type {AnnotationEntry} from '../../prototypeStore';
  import {goto} from '$app/navigation';
  import {Badge, BadgeColor} from 'Catalyst/components/Badge';
  import {Button} from 'Catalyst/components/Button';
  import {TextInput} from 'Catalyst/components/TextInput';

  const annotations: AnnotationEntry[] = [
    {solution: 'In-product Business Information Packet (BIP)', rank: 'N/A', theme: 2, complexity: 'Medium'},
  ];
  const painPoint =
    '~60% of the original BIP is irrelevant to crowdfunding issuers; busy executives routinely postpone or abandon the PDF form, directly delaying launch.';

  let activeSection = 1;

  const sectionMeta = [
    {id: 1, label: 'Business Information'},
    {id: 2, label: 'High Risk Screening'},
    {id: 3, label: 'Beneficial Ownership'},
    {id: 4, label: 'Individual Details'},
  ];

  // ── Section 1: Business Information ──────────────────────────────────────
  let orgName       = 'Acme Corp';
  let showDba       = false;
  let dbaName       = '';
  let address       = '123 Main St';
  let cityStateZip  = 'Austin, TX 78701';
  let phone         = '';
  let primaryEmail  = '';
  let website       = 'acmecorp.com';
  let ein           = '';
  let entityType    = 'Corporation';
  let corpType      = 'c-corp'; // 'c-corp' | 's-corp'
  let dateEstablished      = 'March 14, 2021';
  let stateOfIncorporation = 'Delaware';
  let statesRegistered     = '';
  let naicsCode            = '';
  let corpSecName          = '';
  let corpSecCell          = '';
  let corpSecEmail         = '';

  const entityTypeOptions = ['Corporation', 'LLC', 'Partnership', 'Sole Proprietorship', 'Non-Profit', 'Other'];

  $: sec1Complete = !!orgName && !!ein && !!phone && !!primaryEmail;

  // ── Section 2: High Risk Screening ───────────────────────────────────────
  // PROTOTYPE ONLY — pre-answered "no" for a typical tech startup
  type HRAnswer = 'yes' | 'no';
  type HRItem = {id: string; label: string; description: string; answer: HRAnswer};

  let highRiskItems: HRItem[] = [
    {id: 'cannabis',      label: 'Cannabis-related business',                description: 'Marijuana, CBD, or hemp',                                                  answer: 'no'},
    {id: 'nonprofit',     label: 'Charity or Non-Profit',                    description: '',                                                                         answer: 'no'},
    {id: 'foreign',       label: 'Foreign entity',                           description: 'Organized outside the US',                                                 answer: 'no'},
    {id: 'pep',           label: 'Politically Exposed Person (PEP)',          description: 'Any director, officer, or owner who currently or previously held a political, government, or diplomatic office', answer: 'no'},
    {id: 'import',        label: 'Import / Export or Trade Financing',        description: '',                                                                         answer: 'no'},
    {id: 'professional',  label: 'Professional Service Provider',             description: 'Accounting, funds management, legal, or real estate firm',                 answer: 'no'},
    {id: 'crypto',        label: 'Convertible Virtual Currency / Fintech',    description: 'Crypto exchange, broker, ATM, or fintech platform',                       answer: 'no'},
    {id: 'nbfi',          label: 'Non-Banking Financial Institution',         description: 'Issuer of securities, loan or finance firm, insurance firm, precious metals dealer', answer: 'no'},
    {id: 'gambling',      label: 'Gambling / Casino',                         description: 'Gambling machines, internet gambling, card club, or lottery',              answer: 'no'},
    {id: 'msb',           label: 'Money Services Business (MSB)',             description: 'Check casher, money transmitter, or issuer of money orders',              answer: 'no'},
  ];

  function setHR(id: string, val: HRAnswer) {
    highRiskItems = highRiskItems.map(i => i.id === id ? {...i, answer: val} : i);
  }

  $: anyHighRisk = highRiskItems.some(i => i.answer === 'yes');
  $: sec2Complete = true; // all pre-answered; user may change

  // ── Section 3: Beneficial Ownership ──────────────────────────────────────
  let certifierName  = 'Jordan Lee';
  let certifierTitle = 'CEO';
  let certifierCell  = '';
  let certifierEmail = '';

  let controlName  = 'Jordan Lee';
  let controlTitle = 'CEO';

  type Owner = {id: number; name: string; pct: string; isSigner: 'yes' | 'no'};
  let owners: Owner[] = [{id: 1, name: '', pct: '', isSigner: 'yes'}];
  let nextOwnerId = 2;
  let noNaturalOwner = false;
  let hasNRA: 'yes' | 'no' = 'no';

  function addOwner() {
    owners = [...owners, {id: nextOwnerId++, name: '', pct: '', isSigner: 'yes'}];
  }
  function removeOwner(id: number) {
    owners = owners.filter(o => o.id !== id);
  }

  $: sec3Complete = !!certifierName && !!certifierTitle && !!certifierCell && !!certifierEmail;

  // ── Section 4: Individual Details ────────────────────────────────────────
  type TaxIdType = 'ssn' | 'itin' | 'none';
  type YesNo = 'yes' | 'no';

  type Individual = {
    id: number;
    role: string;
    name: string;
    homeAddress: string;
    cityStateZip: string;
    cell: string;
    dob: string;
    taxIdType: TaxIdType;
    taxId: string;
    usCitizen: YesNo;
    countryOfCitizenship: string;
    idType: string;
    idNumber: string;
    idIssuingLocation: string;
    idIssueDate: string;
    idExpiryDate: string;
    email: string;
    cannabis: YesNo;
    pep: YesNo;
  };

  let individuals: Individual[] = [
    {
      id: 1,
      role: 'Certifier / CEO',
      name: 'Jordan Lee',
      homeAddress: '',
      cityStateZip: '',
      cell: '',
      dob: '',
      taxIdType: 'ssn',
      taxId: '',
      usCitizen: 'yes',
      countryOfCitizenship: 'United States',
      idType: '',
      idNumber: '',
      idIssuingLocation: '',
      idIssueDate: '',
      idExpiryDate: '',
      email: '',
      cannabis: 'no',
      pep: 'no',
    },
  ];
  let nextIndividualId = 2;

  function addIndividual() {
    individuals = [...individuals, {
      id: nextIndividualId++,
      role: '',
      name: '',
      homeAddress: '',
      cityStateZip: '',
      cell: '',
      dob: '',
      taxIdType: 'ssn',
      taxId: '',
      usCitizen: 'yes',
      countryOfCitizenship: 'United States',
      idType: '',
      idNumber: '',
      idIssuingLocation: '',
      idIssueDate: '',
      idExpiryDate: '',
      email: '',
      cannabis: 'no',
      pep: 'no',
    }];
  }
  function removeIndividual(id: number) {
    individuals = individuals.filter(i => i.id !== id);
  }

  $: sec4Complete = individuals.every(i => !!i.name && !!i.dob && !!i.taxId);

  // Derived section completion array (1-indexed)
  $: completionMap: Record<number, boolean> = {1: sec1Complete, 2: sec2Complete, 3: sec3Complete, 4: sec4Complete};
</script>

<div class="flex h-full overflow-hidden">
  <div class="flex-1 overflow-auto">

    <!-- Header -->
    <div class="sticky top-0 z-10 border-b border-gray-200 bg-white px-8 py-4">
      <div class="flex items-center justify-between">
        <div>
          <div class="mb-1">
            <a href="/onboarding/new-customer/due-diligence" class="text-xs text-gray-400 hover:text-gray-600">← Due Diligence</a>
          </div>
          <h1 class="text-xl font-semibold text-gray-900">Business Information Packet</h1>
          <p class="mt-0.5 text-xs text-gray-500">
            Required by Enterprise Bank &amp; Trust · Reg CF · Section {activeSection} of {sectionMeta.length}
          </p>
        </div>
        <Badge semantic={BadgeColor.INFO} label="Simplified for Reg CF" />
      </div>

      <!-- Section tabs -->
      <div class="mt-4 flex gap-2">
        {#each sectionMeta as s}
          {@const isComplete = completionMap[s.id] ?? false}
          <button
            on:click={() => (activeSection = s.id)}
            class="flex flex-1 items-center gap-2 rounded-lg border px-3 py-2 text-left transition-colors
              {s.id === activeSection
                ? 'border-indigo-300 bg-indigo-50'
                : isComplete
                  ? 'border-green-200 bg-green-50/40'
                  : 'border-gray-100 bg-white'}"
          >
            <div class="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold
              {isComplete
                ? 'bg-green-500 text-white'
                : s.id === activeSection
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-400'}">
              {#if isComplete}
                <span class="material-symbols-outlined text-xs">check</span>
              {:else}
                {s.id}
              {/if}
            </div>
            <span class="hidden truncate text-xs font-medium xl:block
              {s.id === activeSection ? 'text-indigo-700' : isComplete ? 'text-green-700' : 'text-gray-500'}">
              {s.label}
            </span>
          </button>
        {/each}
      </div>
    </div>

    <div class="p-8">
      <div class="mx-auto max-w-xl space-y-6">

        <!-- ── Section 1: Business Information ─────────────────────────── -->
        {#if activeSection === 1}
          <div class="space-y-6">
            <div>
              <h2 class="text-base font-semibold text-gray-900">Business Information</h2>
              <p class="mt-0.5 text-xs text-gray-500">Collected for your escrow account application with Enterprise Bank &amp; Trust.</p>
            </div>

            <!-- Organization -->
            <div class="space-y-4">
              <div>
                <div class="mb-1 flex items-center justify-between">
                  <label class="text-sm font-medium text-gray-700">Organization name</label>
                  <span class="flex items-center gap-1 text-[10px] text-indigo-500">
                    <span class="material-symbols-outlined text-xs">auto_awesome</span>
                    Pre-filled from intake
                  </span>
                </div>
                <TextInput bind:value={orgName} placeholder="Legal organization name" />
              </div>

              <!-- DBA toggle -->
              <div class="rounded-lg border border-gray-100 bg-gray-50/60 px-4 py-3">
                <div class="flex items-center justify-between">
                  <p class="text-sm text-gray-700">Operating under a different name (DBA)?</p>
                  <button on:click={() => (showDba = !showDba)} class="text-xs font-medium text-indigo-600 hover:text-indigo-800">
                    {showDba ? '− Remove' : '+ Add DBA'}
                  </button>
                </div>
                {#if showDba}
                  <div class="mt-3">
                    <TextInput bind:value={dbaName} placeholder="DBA / trade name" />
                  </div>
                {/if}
              </div>

              <div>
                <div class="mb-1 flex items-center justify-between">
                  <label class="text-sm font-medium text-gray-700">Physical street address</label>
                  <span class="flex items-center gap-1 text-[10px] text-indigo-500">
                    <span class="material-symbols-outlined text-xs">auto_awesome</span>
                    Pre-filled from intake
                  </span>
                </div>
                <TextInput bind:value={address} placeholder="Street address (no P.O. Boxes)" />
              </div>

              <div>
                <div class="mb-1 flex items-center justify-between">
                  <label class="text-sm font-medium text-gray-700">City, state, ZIP</label>
                  <span class="flex items-center gap-1 text-[10px] text-indigo-500">
                    <span class="material-symbols-outlined text-xs">auto_awesome</span>
                    Pre-filled from intake
                  </span>
                </div>
                <TextInput bind:value={cityStateZip} placeholder="City, State ZIP" />
              </div>

              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="mb-1 block text-sm font-medium text-gray-700">Phone number</label>
                  <TextInput bind:value={phone} placeholder="(512) 555-0100" />
                </div>
                <div>
                  <label class="mb-1 block text-sm font-medium text-gray-700">Primary email</label>
                  <TextInput bind:value={primaryEmail} placeholder="hello@acmecorp.com" />
                </div>
              </div>

              <div>
                <div class="mb-1 flex items-center justify-between">
                  <label class="text-sm font-medium text-gray-700">Organization website</label>
                  <span class="flex items-center gap-1 text-[10px] text-indigo-500">
                    <span class="material-symbols-outlined text-xs">auto_awesome</span>
                    Pre-filled from intake
                  </span>
                </div>
                <TextInput bind:value={website} placeholder="acmecorp.com" />
              </div>

              <div>
                <label class="mb-1 block text-sm font-medium text-gray-700">
                  Employer Identification Number (EIN / TIN)
                </label>
                <TextInput bind:value={ein} placeholder="e.g. 12-3456789" />
              </div>
            </div>

            <!-- Entity type -->
            <div class="space-y-3">
              <p class="text-sm font-medium text-gray-700">Entity type</p>
              <div class="flex flex-wrap gap-2">
                {#each entityTypeOptions as opt}
                  <button
                    on:click={() => (entityType = opt)}
                    class="rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors
                      {entityType === opt
                        ? 'border-indigo-300 bg-indigo-50 text-indigo-700'
                        : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'}"
                  >{opt}</button>
                {/each}
              </div>

              {#if entityType === 'Corporation' || entityType === 'LLC'}
                <div class="flex items-center gap-3 pt-1">
                  <p class="text-xs text-gray-500">Corporation type:</p>
                  {#each [{v: 'c-corp', l: 'C-Corporation'}, {v: 's-corp', l: 'S-Corporation'}] as opt}
                    <button
                      on:click={() => (corpType = opt.v)}
                      class="rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors
                        {corpType === opt.v
                          ? 'border-indigo-300 bg-indigo-50 text-indigo-700'
                          : 'border-gray-200 bg-white text-gray-500 hover:border-gray-300'}"
                    >{opt.l}</button>
                  {/each}
                </div>
              {/if}
            </div>

            <!-- Dates & registration -->
            <div class="space-y-4">
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <div class="mb-1 flex items-center justify-between">
                    <label class="text-sm font-medium text-gray-700">Date established</label>
                    <span class="flex items-center gap-1 text-[10px] text-indigo-500">
                      <span class="material-symbols-outlined text-xs">auto_awesome</span>
                      Pre-filled
                    </span>
                  </div>
                  <TextInput bind:value={dateEstablished} placeholder="MM/DD/YYYY" />
                </div>
                <div>
                  <div class="mb-1 flex items-center justify-between">
                    <label class="text-sm font-medium text-gray-700">State of incorporation</label>
                    <span class="flex items-center gap-1 text-[10px] text-indigo-500">
                      <span class="material-symbols-outlined text-xs">auto_awesome</span>
                      Pre-filled
                    </span>
                  </div>
                  <TextInput bind:value={stateOfIncorporation} placeholder="e.g. Delaware" />
                </div>
              </div>

              <div>
                <label class="mb-1 block text-sm font-medium text-gray-700">
                  State(s) where the business is registered to operate
                </label>
                <TextInput bind:value={statesRegistered} placeholder="e.g. Delaware, Texas" />
              </div>

              <div>
                <label class="mb-1 block text-sm font-medium text-gray-700">NAICS code / line of business</label>
                <TextInput bind:value={naicsCode} placeholder="e.g. 511210 — Software Publishers" />
              </div>
            </div>

            <!-- Corporate Secretary (Corp only) -->
            {#if entityType === 'Corporation'}
              <div class="space-y-4 rounded-xl border border-gray-200 bg-gray-50/60 p-4">
                <p class="text-sm font-semibold text-gray-900">Corporate Secretary</p>
                <div>
                  <label class="mb-1 block text-sm font-medium text-gray-700">Name</label>
                  <TextInput bind:value={corpSecName} placeholder="Full name" />
                </div>
                <div class="grid grid-cols-2 gap-4">
                  <div>
                    <label class="mb-1 block text-sm font-medium text-gray-700">Cell</label>
                    <TextInput bind:value={corpSecCell} placeholder="(512) 555-0100" />
                  </div>
                  <div>
                    <label class="mb-1 block text-sm font-medium text-gray-700">Email</label>
                    <TextInput bind:value={corpSecEmail} placeholder="secretary@acmecorp.com" />
                  </div>
                </div>
              </div>
            {/if}

            <div class="flex justify-end pt-2">
              <Button semantic="brand" label="Save & continue →" on:click={() => (activeSection = 2)} />
            </div>
          </div>

        <!-- ── Section 2: High Risk Screening ───────────────────────────── -->
        {:else if activeSection === 2}
          <div class="space-y-6">
            <div>
              <h2 class="text-base font-semibold text-gray-900">High Risk Screening</h2>
              <p class="mt-0.5 text-xs text-gray-500">
                Required by Enterprise Bank &amp; Trust. Answer for the company and all its directors, officers, and 25%+ owners.
              </p>
            </div>

            {#if anyHighRisk}
              <div class="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/60 p-4">
                <span class="material-symbols-outlined mt-0.5 text-base text-amber-500">warning</span>
                <p class="text-xs leading-relaxed text-amber-800">
                  You've indicated involvement in one or more high-risk industries. Enterprise Bank &amp; Trust may require additional documentation. Your DealMaker IM will follow up.
                </p>
              </div>
            {/if}

            <div class="divide-y divide-gray-100 rounded-xl border border-gray-200 bg-white">
              {#each highRiskItems as item}
                <div class="flex items-center gap-4 px-4 py-3">
                  <div class="min-w-0 flex-1">
                    <p class="text-sm font-medium text-gray-900">{item.label}</p>
                    {#if item.description}
                      <p class="mt-0.5 text-xs text-gray-400">{item.description}</p>
                    {/if}
                  </div>
                  <div class="flex flex-shrink-0 gap-1">
                    <button
                      on:click={() => setHR(item.id, 'yes')}
                      class="rounded-md border px-3 py-1 text-xs font-medium transition-colors
                        {item.answer === 'yes'
                          ? 'border-red-300 bg-red-50 text-red-700'
                          : 'border-gray-200 bg-white text-gray-500 hover:border-gray-300'}"
                    >Yes</button>
                    <button
                      on:click={() => setHR(item.id, 'no')}
                      class="rounded-md border px-3 py-1 text-xs font-medium transition-colors
                        {item.answer === 'no'
                          ? 'border-green-300 bg-green-50 text-green-700'
                          : 'border-gray-200 bg-white text-gray-500 hover:border-gray-300'}"
                    >No</button>
                  </div>
                </div>
              {/each}
            </div>

            <div class="flex justify-between pt-2">
              <Button semantic="neutral" label="← Previous" on:click={() => (activeSection = 1)} />
              <Button semantic="brand" label="Save & continue →" on:click={() => (activeSection = 3)} />
            </div>
          </div>

        <!-- ── Section 3: Beneficial Ownership ──────────────────────────── -->
        {:else if activeSection === 3}
          <div class="space-y-6">
            <div>
              <h2 class="text-base font-semibold text-gray-900">Beneficial Ownership</h2>
              <p class="mt-0.5 text-xs text-gray-500">
                Federal law requires financial institutions to identify all beneficial owners and persons with significant control.
              </p>
            </div>

            <!-- Certifier -->
            <div class="space-y-4 rounded-xl border border-gray-200 bg-white p-5">
              <div>
                <p class="text-sm font-semibold text-gray-900">Certifying person</p>
                <p class="mt-0.5 text-xs text-gray-500">The individual opening or managing the escrow account on behalf of the company.</p>
              </div>
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <div class="mb-1 flex items-center justify-between">
                    <label class="text-sm font-medium text-gray-700">Full name</label>
                    <span class="flex items-center gap-1 text-[10px] text-indigo-500">
                      <span class="material-symbols-outlined text-xs">auto_awesome</span>
                      Pre-filled
                    </span>
                  </div>
                  <TextInput bind:value={certifierName} placeholder="Full legal name" />
                </div>
                <div>
                  <div class="mb-1 flex items-center justify-between">
                    <label class="text-sm font-medium text-gray-700">Title</label>
                    <span class="flex items-center gap-1 text-[10px] text-indigo-500">
                      <span class="material-symbols-outlined text-xs">auto_awesome</span>
                      Pre-filled
                    </span>
                  </div>
                  <TextInput bind:value={certifierTitle} placeholder="e.g. CEO" />
                </div>
              </div>
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="mb-1 block text-sm font-medium text-gray-700">Cell</label>
                  <TextInput bind:value={certifierCell} placeholder="(512) 555-0100" />
                </div>
                <div>
                  <label class="mb-1 block text-sm font-medium text-gray-700">Email</label>
                  <TextInput bind:value={certifierEmail} placeholder="jordan@acmecorp.com" />
                </div>
              </div>
            </div>

            <!-- Control person -->
            <div class="space-y-4 rounded-xl border border-gray-200 bg-white p-5">
              <div>
                <p class="text-sm font-semibold text-gray-900">Control person</p>
                <p class="mt-0.5 text-xs text-gray-500">One individual with significant responsibility for managing the company (e.g. CEO, CFO, COO, or Managing Member).</p>
              </div>
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <div class="mb-1 flex items-center justify-between">
                    <label class="text-sm font-medium text-gray-700">Full name</label>
                    <span class="flex items-center gap-1 text-[10px] text-indigo-500">
                      <span class="material-symbols-outlined text-xs">auto_awesome</span>
                      Pre-filled
                    </span>
                  </div>
                  <TextInput bind:value={controlName} placeholder="Full legal name" />
                </div>
                <div>
                  <div class="mb-1 flex items-center justify-between">
                    <label class="text-sm font-medium text-gray-700">Title</label>
                    <span class="flex items-center gap-1 text-[10px] text-indigo-500">
                      <span class="material-symbols-outlined text-xs">auto_awesome</span>
                      Pre-filled
                    </span>
                  </div>
                  <TextInput bind:value={controlTitle} placeholder="e.g. CEO" />
                </div>
              </div>
            </div>

            <!-- 25%+ Owners -->
            <div class="space-y-4 rounded-xl border border-gray-200 bg-white p-5">
              <div>
                <p class="text-sm font-semibold text-gray-900">Owners with 25% or more equity</p>
                <p class="mt-0.5 text-xs text-gray-500">List all natural persons who directly or indirectly own 25% or more of the company.</p>
              </div>

              <label class="flex items-center gap-2 text-xs text-gray-600">
                <input type="checkbox" bind:checked={noNaturalOwner} class="rounded border-gray-300" />
                No natural person owns 25% or more of this entity
              </label>

              {#if !noNaturalOwner}
                <div class="space-y-3">
                  <!-- Table header -->
                  <div class="grid grid-cols-[1fr_80px_88px_24px] gap-3 px-1">
                    <p class="text-xs font-medium text-gray-400">Owner name</p>
                    <p class="text-xs font-medium text-gray-400">% Ownership</p>
                    <p class="text-xs font-medium text-gray-400">Account signer?</p>
                    <span></span>
                  </div>
                  {#each owners as owner (owner.id)}
                    <div class="grid grid-cols-[1fr_80px_88px_24px] items-center gap-3">
                      <TextInput bind:value={owner.name} placeholder="Full legal name" />
                      <TextInput bind:value={owner.pct} placeholder="e.g. 40%" />
                      <div class="flex gap-1">
                        {#each [{v: 'yes', l: 'Yes'}, {v: 'no', l: 'No'}] as opt}
                          <button
                            on:click={() => { owner.isSigner = opt.v as 'yes' | 'no'; owners = [...owners]; }}
                            class="flex-1 rounded-md border px-2 py-1 text-xs font-medium transition-colors
                              {owner.isSigner === opt.v
                                ? 'border-indigo-300 bg-indigo-50 text-indigo-700'
                                : 'border-gray-200 bg-white text-gray-500 hover:border-gray-300'}"
                          >{opt.l}</button>
                        {/each}
                      </div>
                      {#if owners.length > 1}
                        <button on:click={() => removeOwner(owner.id)} class="text-gray-300 hover:text-red-400">
                          <span class="material-symbols-outlined text-base">close</span>
                        </button>
                      {:else}
                        <span></span>
                      {/if}
                    </div>
                  {/each}

                  {#if owners.length < 4}
                    <button
                      on:click={addOwner}
                      class="flex items-center gap-1.5 text-xs font-medium text-indigo-600 hover:text-indigo-800"
                    >
                      <span class="material-symbols-outlined text-sm">add</span>
                      Add another owner
                    </button>
                  {/if}
                </div>
              {/if}

              <!-- NRA question -->
              <div class="flex items-center justify-between border-t border-gray-100 pt-4">
                <p class="text-xs text-gray-700">Are any owners or signers a non-resident alien, foreign national, or foreign business entity?</p>
                <div class="ml-4 flex flex-shrink-0 gap-1">
                  {#each [{v: 'yes', l: 'Yes'}, {v: 'no', l: 'No'}] as opt}
                    <button
                      on:click={() => (hasNRA = opt.v as 'yes' | 'no')}
                      class="rounded-md border px-3 py-1 text-xs font-medium transition-colors
                        {hasNRA === opt.v
                          ? opt.v === 'yes' ? 'border-red-300 bg-red-50 text-red-700' : 'border-green-300 bg-green-50 text-green-700'
                          : 'border-gray-200 bg-white text-gray-500 hover:border-gray-300'}"
                    >{opt.l}</button>
                  {/each}
                </div>
              </div>
            </div>

            <div class="flex justify-between pt-2">
              <Button semantic="neutral" label="← Previous" on:click={() => (activeSection = 2)} />
              <Button semantic="brand" label="Save & continue →" on:click={() => (activeSection = 4)} />
            </div>
          </div>

        <!-- ── Section 4: Individual Details ─────────────────────────────── -->
        {:else if activeSection === 4}
          <div class="space-y-6">
            <div>
              <h2 class="text-base font-semibold text-gray-900">Individual Details</h2>
              <p class="mt-0.5 text-xs text-gray-500">
                Required for each certifier, control person, and 25%+ owner identified in the previous section.
              </p>
            </div>

            {#each individuals as person, idx (person.id)}
              <div class="rounded-xl border border-gray-200 bg-white">
                <div class="flex items-center justify-between border-b border-gray-100 px-5 py-3">
                  <div>
                    <p class="text-sm font-semibold text-gray-900">{person.name || `Individual ${idx + 1}`}</p>
                    {#if person.role}
                      <p class="text-xs text-gray-400">{person.role}</p>
                    {/if}
                  </div>
                  <div class="flex items-center gap-3">
                    {#if idx === 0}
                      <span class="flex items-center gap-1 text-[10px] text-indigo-500">
                        <span class="material-symbols-outlined text-xs">auto_awesome</span>
                        Pre-filled from intake
                      </span>
                    {:else}
                      <button on:click={() => removeIndividual(person.id)} class="text-xs text-red-400 hover:text-red-600">Remove</button>
                    {/if}
                  </div>
                </div>

                <div class="space-y-4 p-5">
                  <!-- Role (for added individuals) -->
                  {#if idx > 0}
                    <div>
                      <label class="mb-1 block text-sm font-medium text-gray-700">Role / relationship to company</label>
                      <TextInput bind:value={person.role} placeholder="e.g. CFO, 30% Owner" />
                    </div>
                  {/if}

                  <div class="grid grid-cols-2 gap-4">
                    <div>
                      <label class="mb-1 block text-sm font-medium text-gray-700">Full legal name</label>
                      <TextInput bind:value={person.name} placeholder="As it appears on government ID" />
                    </div>
                    <div>
                      <label class="mb-1 block text-sm font-medium text-gray-700">Date of birth</label>
                      <TextInput bind:value={person.dob} placeholder="MM/DD/YYYY" />
                    </div>
                  </div>

                  <div>
                    <label class="mb-1 block text-sm font-medium text-gray-700">Home address</label>
                    <TextInput bind:value={person.homeAddress} placeholder="Street address" />
                  </div>
                  <div>
                    <label class="mb-1 block text-sm font-medium text-gray-700">City, state, ZIP</label>
                    <TextInput bind:value={person.cityStateZip} placeholder="City, State ZIP" />
                  </div>

                  <div class="grid grid-cols-2 gap-4">
                    <div>
                      <label class="mb-1 block text-sm font-medium text-gray-700">Cell phone</label>
                      <TextInput bind:value={person.cell} placeholder="(512) 555-0100" />
                    </div>
                    <div>
                      <label class="mb-1 block text-sm font-medium text-gray-700">Email</label>
                      <TextInput bind:value={person.email} placeholder="jordan@acmecorp.com" />
                    </div>
                  </div>

                  <!-- Tax ID -->
                  <div class="space-y-2">
                    <p class="text-sm font-medium text-gray-700">Tax ID type</p>
                    <div class="flex gap-2">
                      {#each [{v: 'ssn', l: 'Social Security (SSN)'}, {v: 'itin', l: 'ITIN'}, {v: 'none', l: 'None'}] as opt}
                        <button
                          on:click={() => { person.taxIdType = opt.v as TaxIdType; individuals = [...individuals]; }}
                          class="rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors
                            {person.taxIdType === opt.v
                              ? 'border-indigo-300 bg-indigo-50 text-indigo-700'
                              : 'border-gray-200 bg-white text-gray-500 hover:border-gray-300'}"
                        >{opt.l}</button>
                      {/each}
                    </div>
                    {#if person.taxIdType !== 'none'}
                      <TextInput bind:value={person.taxId} placeholder={person.taxIdType === 'ssn' ? 'XXX-XX-XXXX' : 'ITIN number'} />
                    {/if}
                  </div>

                  <!-- Citizenship -->
                  <div class="space-y-2">
                    <div class="flex items-center justify-between">
                      <p class="text-sm font-medium text-gray-700">US citizen?</p>
                      <div class="flex gap-1">
                        {#each [{v: 'yes', l: 'Yes'}, {v: 'no', l: 'No'}] as opt}
                          <button
                            on:click={() => { person.usCitizen = opt.v as YesNo; individuals = [...individuals]; }}
                            class="rounded-md border px-3 py-1 text-xs font-medium transition-colors
                              {person.usCitizen === opt.v
                                ? 'border-indigo-300 bg-indigo-50 text-indigo-700'
                                : 'border-gray-200 bg-white text-gray-500 hover:border-gray-300'}"
                          >{opt.l}</button>
                        {/each}
                      </div>
                    </div>
                    {#if person.usCitizen === 'no'}
                      <div>
                        <label class="mb-1 block text-sm font-medium text-gray-700">Country of citizenship</label>
                        <TextInput bind:value={person.countryOfCitizenship} placeholder="Country" />
                      </div>
                    {/if}
                  </div>

                  <!-- Government ID -->
                  <div class="space-y-3 rounded-lg border border-gray-100 bg-gray-50/60 p-4">
                    <p class="text-xs font-semibold uppercase tracking-wider text-gray-400">Government-issued ID</p>
                    <div class="grid grid-cols-2 gap-4">
                      <div>
                        <label class="mb-1 block text-sm font-medium text-gray-700">ID type</label>
                        <TextInput bind:value={person.idType} placeholder="e.g. Driver's License, Passport" />
                      </div>
                      <div>
                        <label class="mb-1 block text-sm font-medium text-gray-700">ID number</label>
                        <TextInput bind:value={person.idNumber} placeholder="Document number" />
                      </div>
                    </div>
                    <div>
                      <label class="mb-1 block text-sm font-medium text-gray-700">Issuing state / country</label>
                      <TextInput bind:value={person.idIssuingLocation} placeholder="e.g. Texas, USA" />
                    </div>
                    <div class="grid grid-cols-2 gap-4">
                      <div>
                        <label class="mb-1 block text-sm font-medium text-gray-700">Issue date</label>
                        <TextInput bind:value={person.idIssueDate} placeholder="MM/DD/YYYY" />
                      </div>
                      <div>
                        <label class="mb-1 block text-sm font-medium text-gray-700">Expiry date</label>
                        <TextInput bind:value={person.idExpiryDate} placeholder="MM/DD/YYYY" />
                      </div>
                    </div>
                  </div>

                  <!-- Compliance questions -->
                  <div class="space-y-3 border-t border-gray-100 pt-4">
                    <div class="flex items-start justify-between gap-4">
                      <p class="text-xs leading-relaxed text-gray-700">
                        Do you or any immediate family members derive income from a cannabis-related business?
                      </p>
                      <div class="flex flex-shrink-0 gap-1">
                        {#each [{v: 'yes', l: 'Yes'}, {v: 'no', l: 'No'}] as opt}
                          <button
                            on:click={() => { person.cannabis = opt.v as YesNo; individuals = [...individuals]; }}
                            class="rounded-md border px-3 py-1 text-xs font-medium transition-colors
                              {person.cannabis === opt.v
                                ? opt.v === 'yes' ? 'border-red-300 bg-red-50 text-red-700' : 'border-green-300 bg-green-50 text-green-700'
                                : 'border-gray-200 bg-white text-gray-500 hover:border-gray-300'}"
                          >{opt.l}</button>
                        {/each}
                      </div>
                    </div>
                    <div class="flex items-start justify-between gap-4">
                      <p class="text-xs leading-relaxed text-gray-700">
                        Do you or any family members currently hold or have previously held a political office, government office, or diplomatic appointment?
                      </p>
                      <div class="flex flex-shrink-0 gap-1">
                        {#each [{v: 'yes', l: 'Yes'}, {v: 'no', l: 'No'}] as opt}
                          <button
                            on:click={() => { person.pep = opt.v as YesNo; individuals = [...individuals]; }}
                            class="rounded-md border px-3 py-1 text-xs font-medium transition-colors
                              {person.pep === opt.v
                                ? opt.v === 'yes' ? 'border-red-300 bg-red-50 text-red-700' : 'border-green-300 bg-green-50 text-green-700'
                                : 'border-gray-200 bg-white text-gray-500 hover:border-gray-300'}"
                          >{opt.l}</button>
                        {/each}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            {/each}

            <button
              on:click={addIndividual}
              class="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-gray-300 py-3 text-sm font-medium text-gray-500 transition-colors hover:border-indigo-300 hover:text-indigo-600"
            >
              <span class="material-symbols-outlined text-base">add</span>
              Add another individual
            </button>

            <div class="flex justify-between pt-2">
              <Button semantic="neutral" label="← Previous" on:click={() => (activeSection = 3)} />
              <Button
                semantic="brand"
                label="Submit BIP"
                on:click={() => { bipComplete.set(true); goto('/onboarding/new-customer/due-diligence'); }}
              />
            </div>
          </div>
        {/if}

      </div>
    </div>
  </div>

  {#if $annotationsVisible}
    <AnnotationPanel
      screenNum={10}
      screenTitle="Simplified BIP Form (Reg CF)"
      {annotations}
      {painPoint}
    />
  {/if}
</div>
