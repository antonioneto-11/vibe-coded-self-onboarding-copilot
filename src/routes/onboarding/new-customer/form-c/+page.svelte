<script lang="ts">
  import AnnotationPanel from '../../AnnotationPanel.svelte';
  import {annotationsVisible} from '../../prototypeStore';
  import type {AnnotationEntry} from '../../prototypeStore';
  import {Badge, BadgeColor} from 'Catalyst/components/Badge';
  import {Button} from 'Catalyst/components/Button';
  import {TextArea} from 'Catalyst/components/TextArea';

  const annotations: AnnotationEntry[] = [
    {solution: 'Form C builder as universal default', rank: 'N/A', theme: 2, complexity: 'Low'},
    {solution: 'AI-assisted Form C draft',            rank: 11,    theme: 2, complexity: 'High'},
  ];
  const painPoint =
    'Form C builder previously required per-customer DMS activation; manual compilation from multiple sources is time-intensive; counsel unfamiliar with Reg CF submits 100+ page documents.';

  // PROTOTYPE ONLY
  type Confidence = 'high' | 'medium' | 'review';
  type FieldMode = 'accepted' | 'editing' | 'default';

  type FormCField = {
    id: string;
    section: string;
    label: string;
    aiDraft: string;
    confidence: Confidence;
    source: string;
    mode: FieldMode;
    editValue: string;
  };

  const confidenceConfig: Record<Confidence, {color: BadgeColor; label: string; icon: string}> = {
    high:   {color: BadgeColor.SUCCESS, label: 'High confidence',   icon: 'verified'},
    medium: {color: BadgeColor.WARNING, label: 'Medium confidence', icon: 'pending'},
    review: {color: BadgeColor.ERROR,   label: 'Review needed',     icon: 'warning'},
  };

  let fields: FormCField[] = [
    {
      id: 'f1',
      section: 'Issuer information',
      label: 'Name of issuer',
      aiDraft: 'Acme Corp',
      confidence: 'high',
      source: 'From CRM record',
      mode: 'accepted',
      editValue: 'Acme Corp',
    },
    {
      id: 'f2',
      section: 'Issuer information',
      label: 'Legal status',
      aiDraft: 'Delaware C-Corporation, formed March 14, 2021',
      confidence: 'high',
      source: 'From Articles of Incorporation',
      mode: 'accepted',
      editValue: 'Delaware C-Corporation, formed March 14, 2021',
    },
    {
      id: 'f3',
      section: 'Description of business',
      label: 'Description of business',
      aiDraft:
        'Acme Corp is an Austin-based technology company developing AI-powered logistics software for mid-market manufacturers. Our platform reduces fulfillment costs by an average of 23% by automating inventory forecasting and carrier selection. We serve 40+ customers across the US and Canada, with annual recurring revenue of $1.8M.',
      confidence: 'high',
      source: 'From Articles of Incorporation + intake form',
      mode: 'default',
      editValue: '',
    },
    {
      id: 'f4',
      section: 'Description of business',
      label: 'Use of proceeds',
      aiDraft:
        'The net proceeds from this offering will be used as follows: 40% product development and engineering, 30% sales and marketing, 20% working capital and operations, 10% general corporate purposes.',
      confidence: 'medium',
      source: 'Inferred from intake form answers',
      mode: 'default',
      editValue: '',
    },
    {
      id: 'f5',
      section: 'Offering information',
      label: 'Target offering amount',
      aiDraft: '$1,200,000',
      confidence: 'high',
      source: 'From CRM record',
      mode: 'default',
      editValue: '',
    },
    {
      id: 'f6',
      section: 'Offering information',
      label: 'Minimum investment amount',
      aiDraft: '$500',
      confidence: 'high',
      source: 'From CRM record',
      mode: 'default',
      editValue: '',
    },
    {
      id: 'f7',
      section: 'Risk factors',
      label: 'Risk factors',
      aiDraft: '',
      confidence: 'review',
      source: 'Not available — requires legal review',
      mode: 'default',
      editValue: '',
    },
  ];

  const accept = (id: string) => {
    fields = fields.map((f) => (f.id === id ? {...f, mode: 'accepted'} : f));
  };
  const edit = (id: string) => {
    fields = fields.map((f) =>
      f.id === id ? {...f, mode: 'editing', editValue: f.aiDraft} : f,
    );
  };
  const saveEdit = (id: string) => {
    fields = fields.map((f) =>
      f.id === id ? {...f, mode: 'accepted', aiDraft: f.editValue} : f,
    );
  };
  const regenerate = (id: string) => {
    fields = fields.map((f) => (f.id === id ? {...f, mode: 'default'} : f));
  };

  $: acceptedCount = fields.filter((f) => f.mode === 'accepted').length;
  $: sections = [...new Set(fields.map((f) => f.section))];
</script>

<div class="flex h-full overflow-hidden">
  <div class="flex-1 overflow-auto">
    <!-- Header -->
    <div class="sticky top-0 z-10 border-b border-gray-200 bg-white px-8 py-4">
      <div class="flex items-center justify-between gap-4">
        <div>
          <div class="flex items-center gap-2">
            <h1 class="text-xl font-semibold text-gray-900">Form C Builder</h1>
            <span
              class="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-semibold text-gray-500"
            >
              Available to all issuers — no activation required
            </span>
          </div>
          <p class="mt-0.5 text-xs text-gray-500">
            Acme Corp · Reg CF · {acceptedCount}/{fields.length} fields accepted
          </p>
        </div>
        <div class="flex items-center gap-2">
          <div class="h-2 w-32 overflow-hidden rounded-full bg-gray-100">
            <div
              class="h-full rounded-full bg-indigo-600 transition-all"
              style="width: {Math.round((acceptedCount / fields.length) * 100)}%"
            ></div>
          </div>
          <Button semantic="brand" label="Submit to SEC" />
        </div>
      </div>
    </div>

    <div class="p-8 space-y-8">
      <!-- AI draft notice -->
      <div
        class="flex items-center gap-3 rounded-xl border border-indigo-200 bg-indigo-50/60 px-4 py-3"
      >
        <span class="material-symbols-outlined text-xl text-indigo-400">auto_awesome</span>
        <p class="text-sm text-indigo-800">
          <strong>AI has drafted {fields.filter((f) => f.aiDraft).length} of {fields.length} fields</strong>
          — sourced from your intake form and uploaded documents. Review each field and accept, edit,
          or regenerate.
        </p>
      </div>

      {#each sections as section}
        <div class="space-y-4">
          <h2 class="text-sm font-semibold uppercase tracking-wider text-gray-400">{section}</h2>

          {#each fields.filter((f) => f.section === section) as field}
            <div
              class="rounded-xl border {field.mode === 'accepted'
                ? 'border-green-200 bg-green-50/30'
                : field.confidence === 'review'
                  ? 'border-amber-200 bg-amber-50/30'
                  : 'border-gray-100 bg-white'} p-4"
            >
              <div class="mb-2 flex items-center justify-between gap-2">
                <label class="text-sm font-semibold text-gray-800">{field.label}</label>
                <div class="flex items-center gap-2 flex-shrink-0">
                  <span
                    class="material-symbols-outlined text-sm {field.confidence === 'high'
                      ? 'text-green-500'
                      : field.confidence === 'medium'
                        ? 'text-amber-500'
                        : 'text-red-400'}"
                  >
                    {confidenceConfig[field.confidence].icon}
                  </span>
                  <Badge
                    semantic={confidenceConfig[field.confidence].color}
                    label={confidenceConfig[field.confidence].label}
                  />
                  <span class="text-[10px] text-gray-400">— {field.source}</span>
                </div>
              </div>

              {#if field.mode === 'editing'}
                <!-- Edit mode -->
                <TextArea
                  value={field.editValue}
                  on:input={(e) => {
                    const target = e.target;
                    if (target instanceof HTMLTextAreaElement) {
                      field.editValue = target.value;
                    }
                  }}
                />
                <div class="mt-2 flex gap-2">
                  <Button semantic="brand" label="Save" on:click={() => saveEdit(field.id)} />
                  <Button semantic="neutral" label="Cancel" on:click={() => regenerate(field.id)} />
                </div>
              {:else if field.aiDraft}
                <!-- AI draft shown -->
                <p
                  class="text-sm leading-relaxed {field.mode === 'accepted'
                    ? 'text-gray-600'
                    : 'text-gray-800'}"
                >
                  {field.aiDraft}
                </p>
                {#if field.mode !== 'accepted'}
                  <div class="mt-3 flex gap-2">
                    <Button semantic="brand" label="Accept" on:click={() => accept(field.id)} />
                    <Button semantic="neutral" label="Edit" on:click={() => edit(field.id)} />
                    <Button semantic="neutral" label="Regenerate" on:click={() => regenerate(field.id)} />
                  </div>
                {:else}
                  <div class="mt-2 flex items-center gap-1 text-xs text-green-600">
                    <span class="material-symbols-outlined text-sm">check_circle</span>
                    Accepted
                    <button class="ml-1 text-gray-400 hover:text-gray-600" on:click={() => edit(field.id)}>
                      Edit
                    </button>
                  </div>
                {/if}
              {:else}
                <!-- No draft available -->
                <div
                  class="rounded-lg border border-dashed border-amber-300 bg-amber-50/40 px-3 py-2 text-xs text-amber-700"
                >
                  No AI draft available for this field — requires legal review. Complete manually
                  with your counsel.
                </div>
                <div class="mt-2">
                  <Button semantic="neutral" label="Enter manually" on:click={() => edit(field.id)} />
                </div>
              {/if}
            </div>
          {/each}
        </div>
      {/each}
    </div>
  </div>

  {#if $annotationsVisible}
    <AnnotationPanel
      screenNum={11}
      screenTitle="Form C Builder with AI Draft"
      {annotations}
      {painPoint}
    />
  {/if}
</div>
