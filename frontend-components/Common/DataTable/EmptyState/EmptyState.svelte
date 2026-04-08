<script lang="ts">
  import UpdatesIcon from './icons/UpdatesIcon.svelte';

  type Icon = '' | 'updates';

  export let icon: Icon = '';
  export let textLine1 = '';
  export let textLine2 = '';

  const icons = {
    updates: UpdatesIcon,
  };
</script>

<div class="outer-container">
  {#if icon}
    <svelte:component this={icons[icon]} />
  {/if}
  <div class="text-container">
    <h2 class="text-line-1" data-testid="text-line-1">{textLine1}</h2>
    <p class="text-line-2" data-testid="text-line-2">{textLine2}</p>
  </div>
  <slot name="footer" />
</div>

<style>
  .outer-container {
    left: 50%;
    position: absolute;
    text-align: center;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 27.1875rem;
  }

  .text-container {
    font-family: Inter, sans-serif;
    margin-bottom: 1rem;
  }

  .text-line-1 {
    color: #354764;
    font-size: 1.5rem;
    font-weight: 500;
    line-height: 1.3333333;
    margin: 0;
    margin-bottom: 0.25rem;
  }

  .text-line-2 {
    color: #677893;
    font-size: 1rem;
    line-height: 1.5;
    margin: 0;
  }
</style>
