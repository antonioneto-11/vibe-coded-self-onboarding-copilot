<script lang="ts">
  export let currentTab: string = '';
  export let menuObject: {
    [key: string]: {
      title?: string;
    };
  };
</script>

<div class="button-list-menu" data-testid="button-list-menu">
  {#if menuObject}
    {#each Object.entries(menuObject) as [key, value]}
      <button
        class="btn nav-link nav-item ml-3 mt-1 my-3"
        class:btn-primary={currentTab === key}
        on:click={() => (currentTab = key)}
      >
        {value.title}
      </button>
    {/each}
  {/if}
</div>
