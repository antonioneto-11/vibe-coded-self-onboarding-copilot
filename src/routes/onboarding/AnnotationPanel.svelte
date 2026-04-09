<script lang="ts">
  import {Badge, BadgeColor} from 'Catalyst/components/Badge';
  import type {AnnotationEntry, ThemeNumber} from './prototypeStore';

  export let screenNum: number;
  export let screenTitle: string;
  export let annotations: AnnotationEntry[];

  const themeLabels: Record<ThemeNumber, string> = {
    1: 'Onboarding in the Product',
    2: 'Intelligent Intake',
    3: 'Data Model for Repeat Business',
    4: 'Operational Leverage',
  };

  const themeClasses: Record<ThemeNumber, string> = {
    1: 'bg-blue-50 text-blue-700 ring-1 ring-blue-200',
    2: 'bg-violet-50 text-violet-700 ring-1 ring-violet-200',
    3: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
    4: 'bg-orange-50 text-orange-700 ring-1 ring-orange-200',
  };

  const complexityColor = (c: string): BadgeColor => {
    if (c === 'Low') return BadgeColor.SUCCESS;
    if (c === 'High') return BadgeColor.ERROR;
    return BadgeColor.WARNING;
  };
</script>

<aside class="w-80 flex-shrink-0 border-l border-gray-200 bg-white overflow-y-auto">
  <!-- Header -->
  <div class="sticky top-0 z-10 border-b border-gray-100 bg-amber-50 px-4 py-3">
    <div class="flex items-center gap-2">
      <span class="material-symbols-outlined text-base text-amber-600">sticky_note_2</span>
      <span class="text-sm font-semibold text-amber-900">Annotations</span>
      <span class="ml-auto rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-700">
        Screen {screenNum}
      </span>
    </div>
    <p class="mt-0.5 text-xs text-amber-700 leading-snug">{screenTitle}</p>
  </div>

  <!-- Annotation entries -->
  <div class="p-4 space-y-4">
    {#each annotations as ann}
      <div class="rounded-lg border border-gray-100 bg-gray-50 p-3 space-y-2.5">
        <!-- Solution name -->
        <p class="text-xs font-semibold text-gray-900 leading-snug">
          {#if ann.beta}
            <span class="mr-1" title="Currently in beta">🧪</span>
          {/if}
          {ann.solution}
        </p>

        <!-- Theme badge -->
        <div class="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium {themeClasses[ann.theme]}">
          Theme {ann.theme} · {themeLabels[ann.theme]}
        </div>

        <!-- Rank + Complexity row -->
        <div class="grid grid-cols-2 gap-2">
          <div class="rounded-md border border-gray-200 bg-white px-2 py-1.5">
            <p class="text-[9px] font-semibold uppercase tracking-wider text-gray-400">Matrix rank</p>
            <p class="mt-0.5 text-sm font-bold text-gray-700">
              {ann.rank === 'N/A' ? '—' : `#${ann.rank}`}
            </p>
          </div>
          <div class="rounded-md border border-gray-200 bg-white px-2 py-1.5">
            <p class="text-[9px] font-semibold uppercase tracking-wider text-gray-400">Complexity</p>
            <div class="mt-0.5">
              <Badge semantic={complexityColor(ann.complexity)} label={ann.complexity} />
            </div>
          </div>
        </div>

        <!-- Pain points -->
        {#if ann.painPoints}
          <div class="rounded-md border border-dashed border-red-100 bg-red-50/50 px-2.5 py-2 space-y-1">
            <p class="text-[9px] font-semibold uppercase tracking-wider text-red-400">Pain points addressed</p>
            <p class="text-xs text-gray-600 leading-relaxed">{ann.painPoints}</p>
          </div>
        {/if}

        <!-- Rationale -->
        {#if ann.rationale}
          <div class="rounded-md border border-dashed border-indigo-100 bg-indigo-50/50 px-2.5 py-2 space-y-1">
            <p class="text-[9px] font-semibold uppercase tracking-wider text-indigo-400">Why here, why now</p>
            <p class="text-xs text-gray-600 leading-relaxed">{ann.rationale}</p>
          </div>
        {/if}
      </div>
    {/each}
  </div>
</aside>
