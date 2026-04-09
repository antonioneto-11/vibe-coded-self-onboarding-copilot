<script lang="ts">
  import {fly, fade} from 'svelte/transition';
  import {createEventDispatcher} from 'svelte';

  export let fieldKey  = '';
  export let title     = '';
  export let points: string[] = [];
  export let recommendation  = '';

  const dispatch = createEventDispatcher<{dismiss: void}>();
</script>

<!-- Panel itself flies in/out on mount/unmount -->
<div
  transition:fly={{x: 16, duration: 220}}
  class="fixed z-30 w-56 overflow-hidden rounded-xl border border-indigo-100 bg-white shadow-xl"
  style="top: 30vh; left: calc(50% + 336px + 16px)"
>
  <!-- Static header -->
  <div class="flex items-center justify-between border-b border-gray-100 px-4 py-3">
    <div class="flex items-center gap-1.5">
      <span class="material-symbols-outlined text-sm text-indigo-400">groups</span>
      <span class="text-[10px] font-semibold uppercase tracking-wider text-indigo-500">What most issuers do</span>
    </div>
    <button
      on:click={() => dispatch('dismiss')}
      class="text-gray-300 transition-colors hover:text-gray-500"
      aria-label="Dismiss"
    >
      <span class="material-symbols-outlined text-sm leading-none">close</span>
    </button>
  </div>

  <!-- Field label -->
  <div class="px-4 pt-3">
    <p class="text-xs font-semibold text-gray-700">{title}</p>
  </div>

  <!-- Points -->
  <ul class="space-y-2 px-4 py-3">
    {#each points as point}
      <li class="flex items-start gap-2">
        <span class="mt-0.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-indigo-300"></span>
        <span class="text-xs leading-relaxed text-gray-600">{point}</span>
      </li>
    {/each}
  </ul>

  <!-- Recommendation fades independently so it transitions in/out without layout collision -->
  {#if recommendation}
    <div transition:fade={{duration: 180}} class="mx-4 mb-4 rounded-lg bg-indigo-50 px-3 py-2.5">
      <p class="mb-0.5 text-[10px] font-semibold uppercase tracking-wider text-indigo-500">Recommendation</p>
      <p class="text-xs leading-relaxed text-indigo-800">{recommendation}</p>
    </div>
  {/if}
</div>
