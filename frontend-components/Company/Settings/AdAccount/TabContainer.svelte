<script lang="ts">
  import {createEventDispatcher} from 'svelte';

  const dispatch = createEventDispatcher();

  export let tabs: Array<{key: string; label: string}> = [];
  export let activeTab: string = '';

  const handleTabClick = (tabKey: string) => {
    dispatch('tabChange', {tabKey});
  };
</script>

<div class="border-b border-gray-200 mb-6">
  <nav class="-mb-px flex space-x-8">
    {#each tabs as tab}
      <button
        class="py-2 px-1 border-b-2 font-medium text-sm transition-colors duration-200 {activeTab ===
        tab.key
          ? 'border-[#29a197] text-[#29a197]'
          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}"
        on:click={() => handleTabClick(tab.key)}
      >
        {tab.label}
      </button>
    {/each}
  </nav>
</div>
