<script lang="ts">
  import AnnotationPanel from '../../AnnotationPanel.svelte';
  import {annotationsVisible} from '../../prototypeStore';
  import type {AnnotationEntry} from '../../prototypeStore';
  import {Badge, BadgeColor} from 'Catalyst/components/Badge';
  import {Button} from 'Catalyst/components/Button';
  import {SectionNotice} from 'Catalyst/components/SectionNotice';
  import {TextInput} from 'Catalyst/components/TextInput';

  const annotations: AnnotationEntry[] = [
    {solution: 'Smart intake form (deal-type adaptive)',           rank: 18,    theme: 2, complexity: 'Medium'},
    {solution: 'Document ingestion + field pre-population',       rank: 3,     theme: 2, complexity: 'High'},
    {solution: 'CRM-to-intake pre-population',                    rank: 'N/A', theme: 2, complexity: 'Low'},
    {solution: 'Compliance pre-check + offering term validation', rank: 1,     theme: 2, complexity: 'High'},
  ];
  const painPoint =
    'Manual re-entry of data already in CRM; Form C discrepancies discovered at week 10; perk/term misalignments caught late.';

  type FormState = 'pre-population' | 'compliance-check';
  let formState: FormState = 'pre-population';

  // PROTOTYPE ONLY — mock form field data
  type FieldSource = 'crm' | 'document' | 'manual';
  type Field = {label: string; value: string; source?: FieldSource};

  const fields: Field[] = [
    {label: 'Company name', value: 'Acme Corp', source: 'crm'},
    {label: 'Offering type', value: 'Regulation Crowdfunding (Reg CF)', source: 'crm'},
    {label: 'Primary contact', value: 'Jordan Lee, CEO', source: 'crm'},
    {label: 'Target raise amount', value: '$1,200,000', source: 'crm'},
    {label: 'Minimum investment', value: '$500', source: 'crm'},
    {label: 'Legal structure', value: 'Delaware C-Corp', source: 'document'},
    {label: 'Date of incorporation', value: 'March 14, 2021', source: 'document'},
    {label: 'Registered agent', value: 'Corporation Service Company', source: 'document'},
    {label: 'Offering perks', value: '10% bonus shares within 30 days', source: 'manual'},
    {label: 'SPV structure', value: '', source: 'manual'},
  ];

  const sourceLabel: Record<FieldSource, string> = {
    crm: 'From CRM',
    document: 'From document',
    manual: 'Enter manually',
  };

  const sourceBadgeColor: Record<FieldSource, BadgeColor> = {
    crm: BadgeColor.INFO,
    document: BadgeColor.SUCCESS,
    manual: BadgeColor.NEUTRAL,
  };

  let dealType: 'reg-cf' | 'reg-a' = 'reg-cf';

  // Tooltip
  let showSpvTooltip = false;
</script>

<div class="flex h-full overflow-hidden">
  <div class="flex-1 overflow-auto">
    <!-- State toggle header -->
    <div class="sticky top-0 z-10 border-b border-gray-200 bg-white px-8 py-4">
      <div class="flex items-center gap-4">
        <div>
          <h1 class="text-xl font-semibold text-gray-900">Intake Form</h1>
          <p class="mt-0.5 text-xs text-gray-500">Acme Corp · Step 1 of 4</p>
        </div>
        <div class="ml-auto flex rounded-md border border-gray-200 p-0.5 text-xs font-medium">
          <button
            on:click={() => (formState = 'pre-population')}
            class="rounded px-3 py-1 transition-colors {formState === 'pre-population'
              ? 'bg-gray-900 text-white'
              : 'text-gray-500 hover:text-gray-900'}"
          >
            A — AI Pre-population
          </button>
          <button
            on:click={() => (formState = 'compliance-check')}
            class="rounded px-3 py-1 transition-colors {formState === 'compliance-check'
              ? 'bg-gray-900 text-white'
              : 'text-gray-500 hover:text-gray-900'}"
          >
            B — Compliance Pre-check
          </button>
        </div>
      </div>
    </div>

    <div class="p-8">
      {#if formState === 'pre-population'}
        <!-- ── STATE A: AI Pre-population ── -->
        <div class="max-w-2xl space-y-6">
          <!-- Document upload card -->
          <div class="rounded-xl border-2 border-dashed border-indigo-200 bg-indigo-50/40 p-5">
            <div class="flex items-start gap-3">
              <span class="material-symbols-outlined text-2xl text-indigo-400">upload_file</span>
              <div class="flex-1">
                <p class="text-sm font-semibold text-gray-800">
                  Upload your Articles of Incorporation
                </p>
                <p class="mt-0.5 text-xs text-gray-500">
                  We'll extract key details and pre-fill your form — legal structure, directors,
                  registered agent, date of incorporation.
                </p>
              </div>
            </div>
            <div
              class="mt-3 flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-3 py-2"
            >
              <span class="material-symbols-outlined text-base text-green-500">check_circle</span>
              <span class="text-xs font-medium text-green-700"
                >Acme_Corp_AOI_2021.pdf — Fields updated</span
              >
              <Badge semantic={BadgeColor.SUCCESS} label="3 fields extracted" />
            </div>
          </div>

          <!-- Deal type selector -->
          <div>
            <p class="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
              Offering type
            </p>
            <div class="flex gap-2">
              <button
                on:click={() => (dealType = 'reg-cf')}
                class="rounded-lg border px-4 py-2 text-sm font-medium transition-colors {dealType ===
                'reg-cf'
                  ? 'border-indigo-300 bg-indigo-50 text-indigo-700'
                  : 'border-gray-200 text-gray-600 hover:border-gray-300'}"
              >
                Regulation CF
              </button>
              <button
                on:click={() => (dealType = 'reg-a')}
                class="rounded-lg border px-4 py-2 text-sm font-medium transition-colors {dealType ===
                'reg-a'
                  ? 'border-indigo-300 bg-indigo-50 text-indigo-700'
                  : 'border-gray-200 text-gray-600 hover:border-gray-300'}"
              >
                Regulation A+
              </button>
            </div>
            {#if dealType === 'reg-a'}
              <div class="mt-2 rounded-lg bg-blue-50 p-3 text-xs text-blue-700">
                <strong>Deal type changed.</strong> Reg A+ fields updated — minimum raise amount and
                offering circular sections now shown.
              </div>
            {/if}
          </div>

          <!-- Pre-filled fields -->
          <div class="space-y-3">
            {#each fields as field}
              <div class="relative">
                <div class="flex items-center justify-between">
                  <label class="mb-1 block text-xs font-medium text-gray-600"
                    >{field.label}</label
                  >
                  {#if field.source && field.source !== 'manual'}
                    <div class="mb-1 flex items-center gap-1">
                      <span class="material-symbols-outlined text-sm text-indigo-400"
                        >auto_awesome</span
                      >
                      <Badge
                        semantic={sourceBadgeColor[field.source]}
                        label={sourceLabel[field.source]}
                      />
                    </div>
                  {/if}
                </div>

                {#if field.label === 'SPV structure'}
                  <div class="relative">
                    <TextInput
                      placeholder="e.g. Series LLC, pass-through entity"
                      value=""
                    />
                    <!-- Contextual guidance tooltip -->
                    <button
                      class="absolute right-2 top-2 text-gray-400 hover:text-gray-600"
                      on:mouseenter={() => (showSpvTooltip = true)}
                      on:mouseleave={() => (showSpvTooltip = false)}
                      aria-label="Help"
                    >
                      <span class="material-symbols-outlined text-base">help_outline</span>
                    </button>
                    {#if showSpvTooltip}
                      <div
                        class="absolute right-0 top-full z-10 mt-1 w-64 rounded-lg border border-gray-200 bg-white p-3 text-xs leading-relaxed text-gray-600 shadow-lg"
                      >
                        <strong>SPV (Special Purpose Vehicle)</strong> — a separate legal entity used
                        to pool investors. Common for Reg CF offerings where you want to consolidate
                        your cap table. Leave blank if not using an SPV structure.
                      </div>
                    {/if}
                  </div>
                {:else}
                  <TextInput
                    value={field.value}
                    placeholder={field.value ? undefined : `Enter ${field.label.toLowerCase()}`}
                  />
                {/if}
              </div>
            {/each}
          </div>

          <div class="flex justify-end gap-3 pt-2">
            <Button semantic="neutral" label="Save draft" />
            <Button semantic="brand" label="Submit for compliance check →" />
          </div>
        </div>
      {:else}
        <!-- ── STATE B: Compliance Pre-check ── -->
        <div class="max-w-2xl space-y-5">
          <SectionNotice
            semantic="warning"
            title="1 compliance issue found before submission"
            message="Your intake form was checked against SEC rules before submitting. Review the issue below and resubmit — catching this now avoids a week-10 rework."
          />

          <!-- Flagged field -->
          <div class="rounded-xl border border-red-200 bg-red-50/40 p-5">
            <div class="flex items-start gap-3">
              <span class="material-symbols-outlined text-xl text-red-500 mt-0.5">error</span>
              <div class="space-y-2">
                <div>
                  <p class="text-sm font-semibold text-red-900">
                    Offering perks — conflicts with Reg CF rule (17 CFR § 227.204)
                  </p>
                  <Badge semantic={BadgeColor.ERROR} label="SEC Rule conflict" />
                </div>
                <div class="rounded-lg border border-red-200 bg-white p-3 text-sm text-gray-700">
                  <p><strong>What you entered:</strong> 10% bonus shares within 30 days</p>
                  <p class="mt-2">
                    <strong>Why it conflicts:</strong> Bonus share perks based on investment timing
                    are considered discriminatory pricing under Reg CF — all investors in the same
                    round must receive the same terms.
                  </p>
                  <p class="mt-2">
                    <strong>What to change:</strong> Remove the time-based component. You may offer
                    bonus shares as a perk to all investors equally, or replace with a non-equity perk
                    (e.g. product discount, early access).
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Passing fields summary -->
          <div
            class="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-4 py-3"
          >
            <span class="material-symbols-outlined text-base text-green-500">check_circle</span>
            <span class="text-sm text-green-700 font-medium">9 of 10 fields passed compliance check</span>
          </div>

          <div class="flex justify-end gap-3">
            <Button semantic="neutral" label="← Back to form" />
            <Button semantic="brand" label="Fix and resubmit" />
          </div>
        </div>
      {/if}
    </div>
  </div>

  {#if $annotationsVisible}
    <AnnotationPanel
      screenNum={2}
      screenTitle="Smart Intake Form + AI Pre-population"
      {annotations}
      {painPoint}
    />
  {/if}
</div>
