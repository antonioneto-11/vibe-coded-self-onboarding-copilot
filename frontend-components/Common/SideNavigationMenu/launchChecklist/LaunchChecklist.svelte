<script lang="ts">
  import RocketButton from './localComponents/RocketButton.svelte';
  import Section from './localComponents/Section.svelte';
  import {launchChecklistStore} from './launchChecklistStore';

  $: menu = $launchChecklistStore;
</script>

<div class="outer-container" data-testid="launch-checklist-container">
  {#each menu as props}
    <Section {...props} />
  {/each}
  <RocketButton />
</div>

<style lang="scss">
  .outer-container {
    margin-bottom: 1.5rem;

    & > :global(*) + :global(*) {
      margin-top: 0.5rem;
    }

    & > :global {
      &:not(:first-child)::before,
      &:not(:last-child)[data-is-active='false']::after {
        border: 1px solid #d9d9d9;
        content: '';
        left: 1.675rem;
        position: absolute;
        width: 2px;
        height: 1.5rem;
      }
    }

    & > :global(:not(:first-child))::before {
      top: -0.625rem;
    }

    & > :global(:not(:last-child))::after {
      top: 2rem;
    }
  }
</style>
