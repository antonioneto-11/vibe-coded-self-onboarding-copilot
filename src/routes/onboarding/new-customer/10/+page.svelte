<script lang="ts">
  import AnnotationPanel from '../../AnnotationPanel.svelte';
  import {annotationsVisible} from '../../prototypeStore';
  import type {AnnotationEntry} from '../../prototypeStore';
  import {Badge, BadgeColor} from 'Catalyst/components/Badge';
  import {Button} from 'Catalyst/components/Button';
  import {TextInput} from 'Catalyst/components/TextInput';
  import {TextArea} from 'Catalyst/components/TextArea';

  const annotations: AnnotationEntry[] = [
    {solution: 'In-product Business Information Packet (BIP)', rank: 'N/A', theme: 2, complexity: 'Medium'},
  ];
  const painPoint =
    '~60% of the original BIP is irrelevant to crowdfunding issuers; busy executives routinely postpone or abandon the PDF form, directly delaying launch.';

  // PROTOTYPE ONLY
  type Section = {id: number; label: string; complete: boolean; fields: Field[]};
  type Field = {label: string; value?: string; placeholder?: string; type?: 'textarea' | 'text'; helpText?: string; prefilled?: boolean};

  const sections: Section[] = [
    {
      id: 1,
      label: 'Company Information',
      complete: true,
      fields: [
        {label: 'Legal company name', value: 'Acme Corp', prefilled: true},
        {label: 'Business address', value: '123 Main St, Austin TX 78701', prefilled: true},
        {label: 'Date incorporated', value: 'March 14, 2021', prefilled: true},
        {label: 'State of incorporation', value: 'Delaware', prefilled: true},
      ],
    },
    {
      id: 2,
      label: 'Financial Information',
      complete: false,
      fields: [
        {label: 'Total assets (most recent fiscal year)', value: '$2,400,000', prefilled: true},
        {label: 'Total liabilities', value: '$380,000', prefilled: true},
        {label: 'Annual revenue (most recent)', placeholder: 'e.g. $1,800,000'},
        {label: 'Net income / (loss)', placeholder: 'e.g. ($250,000)'},
        {label: 'Cash and cash equivalents', placeholder: 'e.g. $320,000'},
      ].map(f => ({...f, value: f.value ?? '', helpText: undefined, type: 'text' as const})),
    },
    {
      id: 3,
      label: 'Officers & Directors',
      complete: false,
      fields: [
        {label: 'CEO / President name', value: 'Jordan Lee', prefilled: true},
        {label: 'CFO name', placeholder: 'If applicable'},
        {label: 'Board directors', type: 'textarea', placeholder: 'List names and titles'},
      ],
    },
    {
      id: 4,
      label: 'Business Description',
      complete: false,
      fields: [
        {
          label: 'Describe your business in plain language',
          type: 'textarea',
          placeholder: 'What does your company do, who are your customers, and what problem do you solve?',
          helpText: 'Keep this to 2–3 sentences. The escrow bank needs to understand the nature of your business.',
        },
        {
          label: 'How will you use the funds raised?',
          type: 'textarea',
          placeholder: 'e.g. 40% product development, 30% marketing, 20% working capital, 10% operational reserves',
        },
      ],
    },
  ];

  let activeSection = 2;
  let showHelp: string | null = null;
</script>

<div class="flex h-full overflow-hidden">
  <div class="flex-1 overflow-auto">
    <!-- Header -->
    <div class="sticky top-0 z-10 border-b border-gray-200 bg-white px-8 py-4">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-xl font-semibold text-gray-900">Business Information Packet</h1>
          <p class="mt-0.5 text-xs text-gray-500">
            Required by your escrow bank · Reg CF only · Section {activeSection} of {sections.length}
          </p>
        </div>
        <Badge semantic={BadgeColor.INFO} label="Simplified for Reg CF" />
      </div>

      <!-- Section progress -->
      <div class="mt-4 flex gap-2">
        {#each sections as s}
          <button
            on:click={() => (activeSection = s.id)}
            class="flex flex-1 items-center gap-2 rounded-lg border px-3 py-2 text-left transition-colors
              {s.id === activeSection
              ? 'border-indigo-300 bg-indigo-50'
              : s.complete
                ? 'border-green-200 bg-green-50/40'
                : 'border-gray-100 bg-white'}"
          >
            <div
              class="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold
              {s.complete
                ? 'bg-green-500 text-white'
                : s.id === activeSection
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-400'}"
            >
              {#if s.complete}
                <span class="material-symbols-outlined text-xs">check</span>
              {:else}
                {s.id}
              {/if}
            </div>
            <span
              class="hidden text-xs font-medium truncate xl:block {s.id === activeSection
                ? 'text-indigo-700'
                : s.complete
                  ? 'text-green-700'
                  : 'text-gray-500'}">{s.label}</span
            >
          </button>
        {/each}
      </div>
    </div>

    <div class="p-8">
      <div class="max-w-xl space-y-6">
        <!-- CIK prerequisite -->
        <div class="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/60 p-4">
          <span class="material-symbols-outlined mt-0.5 text-xl text-amber-500">policy</span>
          <div class="flex-1">
            <p class="text-sm font-semibold text-amber-900">Get your SEC CIK code before filing</p>
            <p class="mt-0.5 text-xs text-amber-700">
              You'll need a CIK code to submit your Form C with the SEC. It takes 2–3 business days
              to obtain — start now so it's ready when you're ready to file.
            </p>
            <div class="mt-2 flex items-center gap-2">
              <Button semantic="brand" label="Get my CIK code →" />
              <Button semantic="neutral" label="Mark complete" />
            </div>
          </div>
        </div>

      <div class="">
        {#each sections.filter((s) => s.id === activeSection) as section}
          <div class="space-y-5">
            <div class="flex items-center justify-between">
              <h2 class="text-base font-semibold text-gray-900">
                Section {section.id}: {section.label}
              </h2>
              {#if section.complete}
                <Badge semantic={BadgeColor.SUCCESS} label="Complete" />
              {/if}
            </div>

            <div class="space-y-4">
              {#each section.fields as field}
                <div class="relative">
                  <div class="mb-1 flex items-center justify-between">
                    <label class="text-sm font-medium text-gray-700">{field.label}</label>
                    {#if field.prefilled}
                      <span class="flex items-center gap-1 text-[10px] text-indigo-500">
                        <span class="material-symbols-outlined text-xs">auto_awesome</span>
                        Pre-filled from intake
                      </span>
                    {/if}
                    {#if field.helpText}
                      <button
                        on:mouseenter={() => (showHelp = field.label)}
                        on:mouseleave={() => (showHelp = null)}
                        class="text-gray-300 hover:text-gray-500"
                        aria-label="Help"
                      >
                        <span class="material-symbols-outlined text-base">help_outline</span>
                      </button>
                    {/if}
                  </div>
                  {#if field.type === 'textarea'}
                    <TextArea
                      value={field.value ?? ''}
                      placeholder={field.placeholder ?? ''}
                    />
                  {:else}
                    <TextInput
                      value={field.value ?? ''}
                      placeholder={field.placeholder ?? ''}
                    />
                  {/if}
                  {#if showHelp === field.label && field.helpText}
                    <div
                      class="absolute right-0 top-full z-10 mt-1 w-60 rounded-lg border border-gray-200 bg-white p-3 text-xs leading-relaxed text-gray-600 shadow-lg"
                    >
                      {field.helpText}
                    </div>
                  {/if}
                </div>
              {/each}
            </div>

            <div class="flex justify-between pt-2">
              <Button
                semantic="neutral"
                label="← Previous section"
                disabled={activeSection === 1}
              />
              {#if activeSection < sections.length}
                <Button
                  semantic="brand"
                  label="Save & continue →"
                  on:click={() => (activeSection = activeSection + 1)}
                />
              {:else}
                <Button semantic="brand" label="Submit BIP" />
              {/if}
            </div>
          </div>
        {/each}
      </div>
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
