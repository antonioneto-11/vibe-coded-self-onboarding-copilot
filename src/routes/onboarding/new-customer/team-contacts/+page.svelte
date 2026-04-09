<script lang="ts">
  import AnnotationPanel from '../../AnnotationPanel.svelte';
  import {annotationsVisible} from '../../prototypeStore';
  import type {AnnotationEntry} from '../../prototypeStore';
  import {Button} from 'Catalyst/components/Button';
  import {TextInput} from 'Catalyst/components/TextInput';
  import {SelectInput} from 'Catalyst/components/SelectInput';
  import type {Option} from 'Catalyst/components/SelectInput';

  const annotations: AnnotationEntry[] = [
    {solution: 'Smart intake form (deal-type adaptive)', rank: 18, theme: 2, complexity: 'Medium'},
    {solution: 'Brand asset intake routing + format guidance', rank: 'N/A', theme: 2, complexity: 'Low'},
  ];
  const painPoint =
    'Team contacts collected sequentially — one question at a time — when a directory-style view would let the issuer (or a PA) fill everything at once; marketing assets routinely collected from the CEO instead of the marketing team.';

  const coreContacts = [
    {
      role: 'Point person',
      desc: 'Primary DealMaker contact — receives all onboarding communications',
      name: 'Jordan Lee',
      email: 'jordan@acmecorp.com',
    },
    {
      role: 'Marketing contact',
      desc: 'Manages creative deliverables, brand assets, and campaign strategy',
      name: 'Taylor Kim',
      email: 'taylor@acmecorp.com',
    },
  ];

  const roleOptions: Option[] = [
    {value: 'governance',  label: 'Governance / Compliance'},
    {value: 'ir',          label: 'Investor Relations'},
    {value: 'billing',     label: 'Billing'},
    {value: 'operations',  label: 'Operations'},
    {value: 'legal',       label: 'Legal'},
    {value: 'other',       label: 'Other'},
  ];

  let hasGovernance = false;
  let hasIR = false;
  let hasBilling = false;

  type AdditionalContact = {name: string; email: string; role: Option | null};
  let additionalContacts: AdditionalContact[] = [];

  function addContact() {
    additionalContacts = [...additionalContacts, {name: '', email: '', role: null}];
  }

  function removeContact(i: number) {
    additionalContacts = additionalContacts.filter((_, idx) => idx !== i);
  }
</script>

<div class="flex h-full overflow-hidden">
  <div class="flex-1 overflow-auto">
    <div class="sticky top-0 z-10 border-b border-gray-200 bg-white px-8 py-4">
      <div class="flex items-center gap-3">
        <div>
          <h1 class="text-xl font-semibold text-gray-900">Who should we work with?</h1>
          <p class="mt-0.5 text-xs text-gray-500">Acme Corp · Company setup · Step 3 of 3</p>
        </div>
        <div class="ml-auto flex items-center gap-1.5">
          {#each [1, 2, 3] as step}
            <div class="h-1.5 w-8 rounded-full bg-indigo-600"></div>
          {/each}
        </div>
      </div>
    </div>

    <div class="mx-auto max-w-2xl px-8 py-8">
      <div class="space-y-4">
        <p class="text-sm text-gray-500">
          Add the team members we'll work with during your onboarding. These can be updated at any
          time from your Company Profile.
        </p>

        <!-- Core contacts -->
        {#each coreContacts as contact}
          <div class="rounded-xl border border-gray-200 bg-white p-5">
            <p class="mb-0.5 text-sm font-semibold text-gray-900">{contact.role}</p>
            <p class="mb-4 text-xs text-gray-500">{contact.desc}</p>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="mb-1 block text-xs font-medium text-gray-600">Name</label>
                <TextInput value={contact.name} placeholder="Full name" />
              </div>
              <div>
                <label class="mb-1 block text-xs font-medium text-gray-600">Email</label>
                <TextInput value={contact.email} placeholder="Email address" />
              </div>
            </div>
          </div>
        {/each}

        <!-- Additional contacts -->
        <div class="rounded-xl border border-dashed border-gray-200 bg-gray-50/50 p-5">
          <p class="mb-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Additional contacts (optional)
          </p>

          <!-- Suggested contacts -->
          <div class="space-y-5">
            <div>
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-sm font-medium text-gray-700">Governance contact</p>
                  <p class="text-xs text-gray-500">Separate contact for due diligence and compliance items</p>
                </div>
                <button
                  on:click={() => (hasGovernance = !hasGovernance)}
                  class="rounded-md border px-3 py-1.5 text-xs font-medium transition-colors
                    {hasGovernance ? 'border-indigo-300 bg-indigo-50 text-indigo-700' : 'border-gray-200 text-gray-600 hover:border-gray-300'}"
                >{hasGovernance ? '− Remove' : '+ Add'}</button>
              </div>
              {#if hasGovernance}
                <div class="mt-3 grid grid-cols-2 gap-3">
                  <div>
                    <label class="mb-1 block text-xs font-medium text-gray-600">Name</label>
                    <TextInput value="" placeholder="Full name" />
                  </div>
                  <div>
                    <label class="mb-1 block text-xs font-medium text-gray-600">Email</label>
                    <TextInput value="" placeholder="Email address" />
                  </div>
                </div>
              {/if}
            </div>

            <div class="border-t border-gray-200 pt-4">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-sm font-medium text-gray-700">Investor relations contact</p>
                  <p class="text-xs text-gray-500">Handles investor questions and communications during the raise</p>
                </div>
                <button
                  on:click={() => (hasIR = !hasIR)}
                  class="rounded-md border px-3 py-1.5 text-xs font-medium transition-colors
                    {hasIR ? 'border-indigo-300 bg-indigo-50 text-indigo-700' : 'border-gray-200 text-gray-600 hover:border-gray-300'}"
                >{hasIR ? '− Remove' : '+ Add'}</button>
              </div>
              {#if hasIR}
                <div class="mt-3 grid grid-cols-2 gap-3">
                  <div>
                    <label class="mb-1 block text-xs font-medium text-gray-600">Name</label>
                    <TextInput value="" placeholder="Full name" />
                  </div>
                  <div>
                    <label class="mb-1 block text-xs font-medium text-gray-600">Email</label>
                    <TextInput value="" placeholder="Email address" />
                  </div>
                </div>
              {/if}
            </div>

            <div class="border-t border-gray-200 pt-4">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-sm font-medium text-gray-700">Billing contact</p>
                  <p class="text-xs text-gray-500">Receives invoices and payment notifications from DealMaker</p>
                </div>
                <button
                  on:click={() => (hasBilling = !hasBilling)}
                  class="rounded-md border px-3 py-1.5 text-xs font-medium transition-colors
                    {hasBilling ? 'border-indigo-300 bg-indigo-50 text-indigo-700' : 'border-gray-200 text-gray-600 hover:border-gray-300'}"
                >{hasBilling ? '− Remove' : '+ Add'}</button>
              </div>
              {#if hasBilling}
                <div class="mt-3 grid grid-cols-2 gap-3">
                  <div>
                    <label class="mb-1 block text-xs font-medium text-gray-600">Name</label>
                    <TextInput value="" placeholder="Full name" />
                  </div>
                  <div>
                    <label class="mb-1 block text-xs font-medium text-gray-600">Email</label>
                    <TextInput value="" placeholder="Email address" />
                  </div>
                </div>
              {/if}
            </div>
          </div>

          <!-- Freeform additional contacts + add button -->
          <div class="mt-5 border-t border-gray-200 pt-4">
            {#if additionalContacts.length > 0}
              <div class="mb-4 space-y-3">
                {#each additionalContacts as contact, i}
                  <div class="rounded-lg border border-gray-200 bg-white p-4">
                    <div class="mb-3 flex items-center justify-between">
                      <p class="text-xs font-medium text-gray-500">Additional contact</p>
                      <button
                        on:click={() => removeContact(i)}
                        class="text-xs text-gray-400 transition-colors hover:text-red-500"
                      >Remove</button>
                    </div>
                    <div class="grid grid-cols-3 gap-3">
                      <div>
                        <label class="mb-1 block text-xs font-medium text-gray-600">Name</label>
                        <TextInput value={contact.name} placeholder="Full name" />
                      </div>
                      <div>
                        <label class="mb-1 block text-xs font-medium text-gray-600">Email</label>
                        <TextInput value={contact.email} placeholder="Email address" />
                      </div>
                      <div>
                        <div class="mb-1 flex items-center gap-1">
                          <label class="text-xs font-medium text-gray-600">Role</label>
                          <div class="group/tip relative">
                            <span class="material-symbols-outlined cursor-default text-xs text-gray-300 hover:text-gray-400">info</span>
                            <div class="invisible group-hover/tip:visible pointer-events-none absolute bottom-full right-0 z-10 mb-2 w-64 rounded-lg bg-gray-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg">
                              <p class="mb-1 font-medium">Role determines what they receive:</p>
                              <p><span class="text-gray-300">Governance / Compliance</span> — due diligence docs and regulatory sign-offs</p>
                              <p><span class="text-gray-300">Investor Relations</span> — investor questions and raise communications</p>
                              <p><span class="text-gray-300">Billing</span> — invoices and payment notifications</p>
                              <p><span class="text-gray-300">Operations</span> — day-to-day onboarding coordination</p>
                              <p><span class="text-gray-300">Legal</span> — counsel coordination and legal review items</p>
                            </div>
                          </div>
                        </div>
                        <SelectInput options={roleOptions} bind:value={contact.role} placeholder="Select role…" />
                      </div>
                    </div>
                  </div>
                {/each}
              </div>
            {/if}
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm font-medium text-gray-700">Additional contact</p>
                <p class="text-xs text-gray-500">Add any other team member with a custom role</p>
              </div>
              <button
                on:click={addContact}
                class="rounded-md border px-3 py-1.5 text-xs font-medium transition-colors border-gray-200 text-gray-600 hover:border-gray-300"
              >+ Add</button>
            </div>
          </div>
        </div>

        <div class="flex justify-between pt-2">
          <a href="/onboarding/new-customer/company-details">
            <Button semantic="neutral" label="← Back" />
          </a>
          <a href="/onboarding/new-customer/hub">
            <Button semantic="brand" label="Complete company setup →" />
          </a>
        </div>
      </div>
    </div>
  </div>

  {#if $annotationsVisible}
    <AnnotationPanel
      screenNum={3}
      screenTitle="Intake: Team Contacts"
      {annotations}
      {painPoint}
    />
  {/if}
</div>
