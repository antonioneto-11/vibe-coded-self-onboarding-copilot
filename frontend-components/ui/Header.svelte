<script lang="ts">
  import type {Target} from 'Store/NotificationStore';

  export let heading: string;
  export let target: Target = null;
</script>

<div class="row px-3">
  {#if target && target.hasUnopened}
    <h3>{heading} <span class="unopened-bubble">{target.unopened}</span></h3>
  {:else}
    <h3>{heading}</h3>
  {/if}
</div>

<style>
  .unopened-bubble {
    position: absolute;
    height: 1.75rem;
    min-width: 1.15rem;
    background-color: #508a84;
    border-radius: 0.8rem;
    font-size: 1rem;
    color: white;
    padding: 0 0.5rem;
    display: inline-flex;
    justify-content: center;
    align-items: center;
    margin-left: 0.25rem;
  }
</style>
