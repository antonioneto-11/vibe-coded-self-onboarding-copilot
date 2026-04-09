<script lang="ts">
  import AnnotationPanel from '../../AnnotationPanel.svelte';
  import {annotationsVisible, bacComplete} from '../../prototypeStore';
  import type {AnnotationEntry} from '../../prototypeStore';
  import {goto} from '$app/navigation';
  import {Badge, BadgeColor} from 'Catalyst/components/Badge';
  import {Button} from 'Catalyst/components/Button';
  import {TextInput} from 'Catalyst/components/TextInput';

  const annotations: AnnotationEntry[] = [
    {solution: 'In-product Bad Actor Check', rank: 'N/A', theme: 1, complexity: 'Low'},
  ];
  const painPoint =
    'BAC previously required downloading a Word document, filling it out manually, and uploading to SharePoint — an error-prone process that frequently caused delays when incomplete or incorrectly submitted.';

  // PROTOTYPE ONLY
  type Individual = {
    id: number;
    fullName: string;
    position: string;
    homeAddress: string;
    dob: string;
    phone: string;
    ssn: string;
  };

  type Entity = {
    id: number;
    name: string;
    fein: string;
    address: string;
    phone: string;
    stateOfIncorporation: string;
  };

  let activeSection = 1;

  // Section 1 — Corporate (pre-filled from intake)
  let issuerName = 'Acme Corp';
  let issuerFein = '';
  let issuerAddress = '123 Main St, Austin TX 78701';
  let issuerPhone = '';
  let issuerState = 'Delaware';

  let showSpv = false;
  let spvName = '';
  let spvFein = '';
  let spvAddress = '';
  let spvPhone = '';
  let spvState = '';

  let showPreviousName = false;
  let prevName = '';
  let prevFein = '';
  let prevAddress = '';
  let prevPhone = '';
  let prevState = '';

  // Section 2 — Individuals (pre-seeded from intake)
  let individuals: Individual[] = [
    {id: 1, fullName: 'Jordan Lee', position: 'CEO / President', homeAddress: '', dob: '', phone: '', ssn: ''},
  ];
  let nextIndividualId = 2;

  function addIndividual() {
    individuals = [...individuals, {id: nextIndividualId++, fullName: '', position: '', homeAddress: '', dob: '', phone: '', ssn: ''}];
  }

  function removeIndividual(id: number) {
    individuals = individuals.filter(i => i.id !== id);
  }

  // Section 3 — Entities
  let entities: Entity[] = [];
  let nextEntityId = 1;

  function addEntity() {
    entities = [...entities, {id: nextEntityId++, name: '', fein: '', address: '', phone: '', stateOfIncorporation: ''}];
  }

  function removeEntity(id: number) {
    entities = entities.filter(e => e.id !== id);
  }

  const sections = [
    {id: 1, label: 'Corporate Information'},
    {id: 2, label: 'Individuals'},
    {id: 3, label: 'Entities'},
  ];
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
          <h1 class="text-xl font-semibold text-gray-900">Bad Actor Check</h1>
          <p class="mt-0.5 text-xs text-gray-500">
            Required for all Reg CF and Reg A+ offerings · Acme Corp
          </p>
        </div>
        <Badge semantic={BadgeColor.WARNING} label="Required" />
      </div>

      <!-- Intro note -->
      <div class="mt-3 rounded-lg border border-gray-100 bg-gray-50 px-4 py-3 text-xs leading-relaxed text-gray-600">
        Required by the SEC for all Reg CF and Reg A+ offerings. Complete for all <strong>officers</strong> (C-suite), <strong>directors</strong> (Board members), and <strong>beneficial owners</strong> (any individual or entity owning 20% or more of the company).
      </div>

      <!-- Section tabs -->
      <div class="mt-4 flex gap-2">
        {#each sections as s}
          <button
            on:click={() => (activeSection = s.id)}
            class="flex flex-1 items-center gap-2 rounded-lg border px-3 py-2 text-left transition-colors
              {s.id === activeSection
                ? 'border-indigo-300 bg-indigo-50'
                : 'border-gray-100 bg-white'}"
          >
            <div
              class="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold
              {s.id === activeSection ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-400'}"
            >
              {s.id}
            </div>
            <span
              class="hidden text-xs font-medium truncate xl:block
              {s.id === activeSection ? 'text-indigo-700' : 'text-gray-500'}"
            >{s.label}</span>
          </button>
        {/each}
      </div>
    </div>

    <div class="p-8">
      <div class="mx-auto max-w-xl space-y-6">

        <!-- ── Section 1: Corporate Information ─────────────────────────── -->
        {#if activeSection === 1}
          <div class="space-y-6">
            <div>
              <h2 class="text-base font-semibold text-gray-900">Issuer Information</h2>
              <p class="mt-0.5 text-xs text-gray-500">Information about the company conducting the offering.</p>
            </div>

            <div class="space-y-4">
              <div>
                <div class="mb-1 flex items-center justify-between">
                  <label class="text-sm font-medium text-gray-700">Name of issuer</label>
                  <span class="flex items-center gap-1 text-[10px] text-indigo-500">
                    <span class="material-symbols-outlined text-xs">auto_awesome</span>
                    Pre-filled from intake
                  </span>
                </div>
                <TextInput bind:value={issuerName} placeholder="Legal company name" />
              </div>
              <div>
                <label class="mb-1 block text-sm font-medium text-gray-700">Federal Employer Identification Number (FEIN)</label>
                <TextInput bind:value={issuerFein} placeholder="e.g. 12-3456789" />
              </div>
              <div>
                <div class="mb-1 flex items-center justify-between">
                  <label class="text-sm font-medium text-gray-700">Business address</label>
                  <span class="flex items-center gap-1 text-[10px] text-indigo-500">
                    <span class="material-symbols-outlined text-xs">auto_awesome</span>
                    Pre-filled from intake
                  </span>
                </div>
                <TextInput bind:value={issuerAddress} placeholder="Street, City, State, ZIP" />
              </div>
              <div>
                <label class="mb-1 block text-sm font-medium text-gray-700">Phone number</label>
                <TextInput bind:value={issuerPhone} placeholder="e.g. (512) 555-0100" />
              </div>
              <div>
                <div class="mb-1 flex items-center justify-between">
                  <label class="text-sm font-medium text-gray-700">State of incorporation</label>
                  <span class="flex items-center gap-1 text-[10px] text-indigo-500">
                    <span class="material-symbols-outlined text-xs">auto_awesome</span>
                    Pre-filled from intake
                  </span>
                </div>
                <TextInput bind:value={issuerState} placeholder="e.g. Delaware" />
              </div>
            </div>

            <!-- SPV toggle -->
            <div class="rounded-xl border border-gray-200 bg-gray-50/60 p-4">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-sm font-medium text-gray-900">Using a Special Purpose Vehicle (SPV)?</p>
                  <p class="mt-0.5 text-xs text-gray-500">If you're raising through an SPV entity, provide its details here.</p>
                </div>
                <button
                  on:click={() => (showSpv = !showSpv)}
                  class="text-xs font-medium text-indigo-600 hover:text-indigo-800"
                >{showSpv ? '− Remove' : '+ Add SPV'}</button>
              </div>
              {#if showSpv}
                <div class="mt-4 space-y-3 border-t border-gray-200 pt-4">
                  <div>
                    <label class="mb-1 block text-sm font-medium text-gray-700">Name of SPV</label>
                    <TextInput bind:value={spvName} placeholder="Legal SPV name" />
                  </div>
                  <div>
                    <label class="mb-1 block text-sm font-medium text-gray-700">FEIN</label>
                    <TextInput bind:value={spvFein} placeholder="e.g. 12-3456789" />
                  </div>
                  <div>
                    <label class="mb-1 block text-sm font-medium text-gray-700">Address</label>
                    <TextInput bind:value={spvAddress} placeholder="Street, City, State, ZIP" />
                  </div>
                  <div>
                    <label class="mb-1 block text-sm font-medium text-gray-700">Phone number</label>
                    <TextInput bind:value={spvPhone} placeholder="e.g. (512) 555-0100" />
                  </div>
                  <div>
                    <label class="mb-1 block text-sm font-medium text-gray-700">State of incorporation</label>
                    <TextInput bind:value={spvState} placeholder="e.g. Delaware" />
                  </div>
                </div>
              {/if}
            </div>

            <!-- Previous names toggle -->
            <div class="rounded-xl border border-gray-200 bg-gray-50/60 p-4">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-sm font-medium text-gray-900">Any previous company names?</p>
                  <p class="mt-0.5 text-xs text-gray-500">If the company has operated under a different legal name.</p>
                </div>
                <button
                  on:click={() => (showPreviousName = !showPreviousName)}
                  class="text-xs font-medium text-indigo-600 hover:text-indigo-800"
                >{showPreviousName ? '− Remove' : '+ Add previous name'}</button>
              </div>
              {#if showPreviousName}
                <div class="mt-4 space-y-3 border-t border-gray-200 pt-4">
                  <div>
                    <label class="mb-1 block text-sm font-medium text-gray-700">Previous name</label>
                    <TextInput bind:value={prevName} placeholder="Previous legal name" />
                  </div>
                  <div>
                    <label class="mb-1 block text-sm font-medium text-gray-700">FEIN</label>
                    <TextInput bind:value={prevFein} placeholder="e.g. 12-3456789" />
                  </div>
                  <div>
                    <label class="mb-1 block text-sm font-medium text-gray-700">Address</label>
                    <TextInput bind:value={prevAddress} placeholder="Street, City, State, ZIP" />
                  </div>
                  <div>
                    <label class="mb-1 block text-sm font-medium text-gray-700">Phone number</label>
                    <TextInput bind:value={prevPhone} placeholder="e.g. (512) 555-0100" />
                  </div>
                  <div>
                    <label class="mb-1 block text-sm font-medium text-gray-700">State of incorporation</label>
                    <TextInput bind:value={prevState} placeholder="e.g. Delaware" />
                  </div>
                </div>
              {/if}
            </div>

            <div class="flex justify-end pt-2">
              <Button semantic="brand" label="Save & continue →" on:click={() => (activeSection = 2)} />
            </div>
          </div>

        <!-- ── Section 2: Individuals ────────────────────────────────────── -->
        {:else if activeSection === 2}
          <div class="space-y-6">
            <div>
              <h2 class="text-base font-semibold text-gray-900">Individuals</h2>
              <p class="mt-0.5 text-xs text-gray-500">
                Complete for all officers (C-suite), directors (Board members), and anyone who directly or indirectly owns 20% or more of the company.
              </p>
            </div>

            {#each individuals as person, i (person.id)}
              <div class="rounded-xl border border-gray-200 bg-white">
                <div class="flex items-center justify-between border-b border-gray-100 px-5 py-3">
                  <p class="text-sm font-semibold text-gray-900">
                    {person.fullName || `Individual ${i + 1}`}
                    {#if person.position}
                      <span class="ml-1.5 text-xs font-normal text-gray-400">· {person.position}</span>
                    {/if}
                  </p>
                  {#if i === 0}
                    <span class="flex items-center gap-1 text-[10px] text-indigo-500">
                      <span class="material-symbols-outlined text-xs">auto_awesome</span>
                      Pre-filled from intake
                    </span>
                  {:else}
                    <button
                      on:click={() => removeIndividual(person.id)}
                      class="text-xs text-red-400 hover:text-red-600"
                    >Remove</button>
                  {/if}
                </div>
                <div class="space-y-4 p-5">
                  <div class="grid grid-cols-2 gap-4">
                    <div>
                      <label class="mb-1 block text-sm font-medium text-gray-700">Full legal name</label>
                      <TextInput bind:value={person.fullName} placeholder="As it appears on government ID" />
                    </div>
                    <div>
                      <label class="mb-1 block text-sm font-medium text-gray-700">Position / role</label>
                      <TextInput bind:value={person.position} placeholder="e.g. CEO, Director, 25% Owner" />
                    </div>
                  </div>
                  <div>
                    <label class="mb-1 block text-sm font-medium text-gray-700">Home address</label>
                    <TextInput bind:value={person.homeAddress} placeholder="Street, City, State, ZIP" />
                  </div>
                  <div class="grid grid-cols-2 gap-4">
                    <div>
                      <label class="mb-1 block text-sm font-medium text-gray-700">Date of birth</label>
                      <TextInput bind:value={person.dob} placeholder="MM/DD/YYYY" />
                    </div>
                    <div>
                      <label class="mb-1 block text-sm font-medium text-gray-700">Phone number</label>
                      <TextInput bind:value={person.phone} placeholder="e.g. (512) 555-0100" />
                    </div>
                  </div>
                  <div>
                    <label class="mb-1 block text-sm font-medium text-gray-700">Social Security Number</label>
                    <TextInput bind:value={person.ssn} placeholder="XXX-XX-XXXX" />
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
              <Button semantic="neutral" label="← Previous" on:click={() => (activeSection = 1)} />
              <Button semantic="brand" label="Save & continue →" on:click={() => (activeSection = 3)} />
            </div>
          </div>

        <!-- ── Section 3: Entities ────────────────────────────────────────── -->
        {:else if activeSection === 3}
          <div class="space-y-6">
            <div>
              <h2 class="text-base font-semibold text-gray-900">Entities</h2>
              <p class="mt-0.5 text-xs text-gray-500">
                Required for any company or trust that owns 20% or more of the issuer. For each such entity, DealMaker will also require BAC information for its own control persons and beneficial owners.
              </p>
            </div>

            {#if entities.length === 0}
              <div class="flex flex-col items-center justify-center gap-2 rounded-xl border border-gray-200 bg-gray-50/60 py-12 text-center">
                <span class="material-symbols-outlined text-3xl text-gray-300">domain</span>
                <p class="text-sm font-medium text-gray-500">No entities added</p>
                <p class="text-xs text-gray-400">Only required if a company or trust owns 20% or more of {issuerName || 'your company'}.</p>
              </div>
            {/if}

            {#each entities as entity, i (entity.id)}
              <div class="rounded-xl border border-gray-200 bg-white">
                <div class="flex items-center justify-between border-b border-gray-100 px-5 py-3">
                  <p class="text-sm font-semibold text-gray-900">{entity.name || `Entity ${i + 1}`}</p>
                  <button
                    on:click={() => removeEntity(entity.id)}
                    class="text-xs text-red-400 hover:text-red-600"
                  >Remove</button>
                </div>
                <div class="space-y-4 p-5">
                  <div>
                    <label class="mb-1 block text-sm font-medium text-gray-700">Company / trust name</label>
                    <TextInput bind:value={entity.name} placeholder="Legal entity name" />
                  </div>
                  <div>
                    <label class="mb-1 block text-sm font-medium text-gray-700">FEIN</label>
                    <TextInput bind:value={entity.fein} placeholder="e.g. 12-3456789" />
                  </div>
                  <div>
                    <label class="mb-1 block text-sm font-medium text-gray-700">Address</label>
                    <TextInput bind:value={entity.address} placeholder="Street, City, State, ZIP" />
                  </div>
                  <div class="grid grid-cols-2 gap-4">
                    <div>
                      <label class="mb-1 block text-sm font-medium text-gray-700">Phone number</label>
                      <TextInput bind:value={entity.phone} placeholder="e.g. (512) 555-0100" />
                    </div>
                    <div>
                      <label class="mb-1 block text-sm font-medium text-gray-700">State of incorporation</label>
                      <TextInput bind:value={entity.stateOfIncorporation} placeholder="e.g. Delaware" />
                    </div>
                  </div>
                </div>
              </div>
            {/each}

            <button
              on:click={addEntity}
              class="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-gray-300 py-3 text-sm font-medium text-gray-500 transition-colors hover:border-indigo-300 hover:text-indigo-600"
            >
              <span class="material-symbols-outlined text-base">add</span>
              Add entity
            </button>

            <div class="flex justify-between pt-2">
              <Button semantic="neutral" label="← Previous" on:click={() => (activeSection = 2)} />
              <Button semantic="brand" label="Submit Bad Actor Check" on:click={() => { bacComplete.set(true); goto('/onboarding/new-customer/due-diligence'); }} />
            </div>
          </div>
        {/if}

      </div>
    </div>
  </div>

  {#if $annotationsVisible}
    <AnnotationPanel
      screenNum={9}
      screenTitle="Bad Actor Check"
      {annotations}
      {painPoint}
    />
  {/if}
</div>
