<script lang="ts">
  import AnnotationPanel from '../../AnnotationPanel.svelte';
  import {annotationsVisible} from '../../prototypeStore';
  import type {AnnotationEntry} from '../../prototypeStore';
  import {Badge, BadgeColor} from 'Catalyst/components/Badge';
  import {Button} from 'Catalyst/components/Button';
  import {SectionNotice} from 'Catalyst/components/SectionNotice';
  import {TextInput} from 'Catalyst/components/TextInput';

  const annotations: AnnotationEntry[] = [
    {solution: 'Change detection on re-raise',           rank: 24,    theme: 3, complexity: 'Medium'},
    {solution: 'Conditional bad actor check workflow',   rank: 'N/A', theme: 3, complexity: 'Low'},
    {solution: 'Time-based document refresh reminders',  rank: 'N/A', theme: 3, complexity: 'Low'},
    {solution: 'Smart intake form (re-raise mode)',       rank: 18,    theme: 2, complexity: 'Medium'},
  ];
  const painPoint =
    'No mechanism to indicate "same docs as last time"; bad actor checks and bank statements managed by IM memory and email; full re-submission required even for unchanged data.';

  type IntakeState = 'change-detection' | 'bad-actor-check' | 'doc-expiry';
  let intakeState: IntakeState = 'change-detection';

  type StateOption = {id: IntakeState; label: string};
  const stateOptions: StateOption[] = [
    {id: 'change-detection', label: 'A — Change Detection'},
    {id: 'bad-actor-check',  label: 'B — Bad Actor Check'},
    {id: 'doc-expiry',       label: 'C — Doc Expiry'},
  ];

  // Bad actor check state
  let badActorAnswer: 'yes' | 'no' | null = null;
</script>

<div class="flex h-full overflow-hidden">
  <div class="flex-1 overflow-auto">
    <!-- Header + state toggle -->
    <div class="sticky top-0 z-10 border-b border-gray-200 bg-white px-8 py-4">
      <div class="flex items-center gap-4">
        <div>
          <h1 class="text-xl font-semibold text-gray-900">Re-raise Intake</h1>
          <p class="mt-0.5 text-xs text-gray-500">Volta Energy · Reg CF</p>
        </div>
        <div class="ml-auto flex rounded-md border border-gray-200 p-0.5 text-xs font-medium">
          {#each stateOptions as s}
            <button
              on:click={() => {
                intakeState = s.id;
                badActorAnswer = null;
              }}
              class="rounded px-3 py-1 transition-colors {intakeState === s.id
                ? 'bg-gray-900 text-white'
                : 'text-gray-500 hover:text-gray-900'}"
            >
              {s.label}
            </button>
          {/each}
        </div>
      </div>
    </div>

    <div class="p-8">
      <div class="max-w-2xl space-y-6">

        {#if intakeState === 'change-detection'}
          <!-- ── STATE A: Change detection ── -->
          <div class="rounded-xl border border-indigo-200 bg-indigo-50/40 p-5">
            <h3 class="mb-3 text-sm font-semibold text-indigo-900">
              What's changed since your last raise?
            </h3>
            <div class="grid grid-cols-2 gap-3">
              <div class="rounded-lg border border-green-200 bg-white p-3">
                <p class="mb-2 text-[10px] font-semibold uppercase tracking-wider text-green-600">
                  Carried forward — no action
                </p>
                {#each ['Company name', 'Legal structure', 'Officers & directors', 'Legal counsel', 'Corporate documents', 'Bank details'] as item}
                  <div class="flex items-center gap-1.5 py-0.5 text-xs text-gray-600">
                    <span class="material-symbols-outlined text-sm text-green-500">check</span>
                    {item}
                  </div>
                {/each}
              </div>
              <div class="rounded-lg border border-amber-200 bg-white p-3">
                <p class="mb-2 text-[10px] font-semibold uppercase tracking-wider text-amber-600">
                  Needs your confirmation
                </p>
                {#each [
                  {item: 'Offering terms', note: 'New perk structure detected'},
                  {item: 'Raise target amount', note: 'Review required'},
                  {item: 'Bank statements', note: 'Refresh required — Q3 2025'},
                ] as row}
                  <div class="flex items-start gap-1.5 py-0.5">
                    <span class="material-symbols-outlined text-sm text-amber-500 mt-0.5">warning</span>
                    <div>
                      <p class="text-xs font-medium text-gray-800">{row.item}</p>
                      <p class="text-[10px] text-amber-600">{row.note}</p>
                    </div>
                  </div>
                {/each}
              </div>
            </div>
          </div>

          <!-- Flagged field -->
          <div class="rounded-xl border border-amber-200 p-4">
            <div class="flex items-center gap-2 mb-3">
              <span class="material-symbols-outlined text-base text-amber-500">flag</span>
              <span class="text-sm font-semibold text-amber-900">Offering terms — review required</span>
            </div>
            <div class="space-y-3">
              <div>
                <label class="mb-1 block text-xs font-medium text-gray-600">Previous perk structure</label>
                <div class="rounded-lg bg-gray-50 px-3 py-2 text-sm text-gray-500">
                  5% bonus shares for first 100 investors
                </div>
              </div>
              <div>
                <label class="mb-1 block text-xs font-medium text-gray-600">New perk structure (detected from CRM)</label>
                <TextInput value="10% bonus shares within 30 days" />
                <p class="mt-1 text-[10px] text-amber-600">This change detected from CRM record — please confirm or update.</p>
              </div>
            </div>
          </div>

          <div class="flex justify-end gap-3">
            <Button semantic="brand" label="Confirm changes →" on:click={() => (intakeState = 'bad-actor-check')} />
          </div>

        {:else if intakeState === 'bad-actor-check'}
          <!-- ── STATE B: Conditional bad actor check ── -->
          <div class="space-y-5">
            <SectionNotice
              semantic="info"
              title="Bad actor check"
              message="SEC regulations require a bad actor check for all directors, officers, and shareholders holding 20%+ of your company. If nothing has changed since your last offering, we can skip this for the individuals already on file."
            />

            <div class="rounded-xl border border-gray-100 bg-white p-6">
              <p class="text-base font-semibold text-gray-900">
                Have any directors, officers, or 20%+ shareholders changed since your last
                offering?
              </p>
              <p class="mt-1 text-sm text-gray-500">
                Last checked: Volta Energy Reg CF 2024 (14 months ago)
              </p>

              <div class="mt-5 flex gap-4">
                <button
                  on:click={() => (badActorAnswer = 'no')}
                  class="flex-1 rounded-xl border-2 px-4 py-4 text-center transition-colors {badActorAnswer ===
                  'no'
                    ? 'border-green-400 bg-green-50'
                    : 'border-gray-200 hover:border-gray-300'}"
                >
                  <span class="material-symbols-outlined text-3xl {badActorAnswer === 'no' ? 'text-green-500' : 'text-gray-300'}">check_circle</span>
                  <p class="mt-1 text-sm font-semibold {badActorAnswer === 'no' ? 'text-green-700' : 'text-gray-700'}">No changes</p>
                  <p class="mt-0.5 text-xs text-gray-400">Same people as last offering</p>
                </button>
                <button
                  on:click={() => (badActorAnswer = 'yes')}
                  class="flex-1 rounded-xl border-2 px-4 py-4 text-center transition-colors {badActorAnswer ===
                  'yes'
                    ? 'border-amber-400 bg-amber-50'
                    : 'border-gray-200 hover:border-gray-300'}"
                >
                  <span class="material-symbols-outlined text-3xl {badActorAnswer === 'yes' ? 'text-amber-500' : 'text-gray-300'}">person_add</span>
                  <p class="mt-1 text-sm font-semibold {badActorAnswer === 'yes' ? 'text-amber-700' : 'text-gray-700'}">Yes, changes</p>
                  <p class="mt-0.5 text-xs text-gray-400">New individuals to check</p>
                </button>
              </div>

              {#if badActorAnswer === 'no'}
                <div class="mt-5 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                  <strong>Bad actor check: waived</strong> — No changes detected. Previously verified individuals remain on file.
                </div>
                <div class="mt-4 flex justify-end">
                  <Button semantic="brand" label="Continue →" on:click={() => (intakeState = 'doc-expiry')} />
                </div>
              {:else if badActorAnswer === 'yes'}
                <div class="mt-5 space-y-3">
                  <p class="text-sm font-medium text-gray-700">Please provide information for new individuals only:</p>
                  {#each [1] as _}
                    <div class="rounded-lg border border-gray-100 p-4 space-y-3">
                      <div class="grid grid-cols-2 gap-3">
                        <TextInput label="Full name" placeholder="e.g. Alex Johnson" />
                        <TextInput label="Role / title" placeholder="e.g. New CFO" />
                      </div>
                      <div>
                        <label class="mb-1 block text-xs font-medium text-gray-600">Government ID upload</label>
                        <div class="flex items-center gap-2 rounded-lg border border-dashed border-gray-200 bg-gray-50 px-3 py-2 text-xs text-gray-400">
                          <span class="material-symbols-outlined text-base">upload_file</span>
                          Passport or driver's licence
                        </div>
                      </div>
                    </div>
                  {/each}
                  <Button semantic="neutral" label="+ Add another person" />
                  <div class="flex justify-end">
                    <Button semantic="brand" label="Submit for review →" />
                  </div>
                </div>
              {/if}
            </div>
          </div>

        {:else}
          <!-- ── STATE C: Document expiry ── -->
          <div class="space-y-5">
            <SectionNotice
              semantic="warning"
              title="2 documents require refresh before your raise can proceed"
              message="These documents are either expired or outside the required date window. Upload updated versions to continue."
            />

            {#each [
              {
                icon: 'account_balance',
                title: 'Bank statements',
                detail: 'Last submitted October 2025 — must be within 3 months of raise launch.',
                action: 'Upload statements from January–March 2026',
                urgent: true,
              },
              {
                icon: 'policy',
                title: 'Bad actor check',
                detail: 'Last completed 14 months ago — refresh required for offerings more than 12 months after last check.',
                action: 'Complete updated bad actor check',
                urgent: false,
              },
            ] as item}
              <div
                class="rounded-xl border {item.urgent
                  ? 'border-red-200 bg-red-50/30'
                  : 'border-amber-200 bg-amber-50/30'} p-5"
              >
                <div class="flex items-start gap-3">
                  <span
                    class="material-symbols-outlined text-2xl {item.urgent
                      ? 'text-red-400'
                      : 'text-amber-400'}">{item.icon}</span
                  >
                  <div class="flex-1 space-y-2">
                    <p class="text-sm font-semibold text-gray-900">{item.title}</p>
                    <p class="text-xs text-gray-600">{item.detail}</p>
                    <div
                      class="flex items-center gap-2 rounded-lg border border-dashed border-gray-300 bg-white px-3 py-2 text-xs text-gray-500"
                    >
                      <span class="material-symbols-outlined text-base">upload_file</span>
                      {item.action}
                    </div>
                    <Button semantic="brand" label="Upload now" />
                  </div>
                </div>
              </div>
            {/each}
          </div>
        {/if}
      </div>
    </div>
  </div>

  {#if $annotationsVisible}
    <AnnotationPanel
      screenNum={10}
      screenTitle="Re-raise Intake — Change Detection + Bad Actor Check"
      {annotations}
      {painPoint}
    />
  {/if}
</div>
