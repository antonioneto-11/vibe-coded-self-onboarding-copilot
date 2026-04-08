<script lang="ts">
  import ArrowDown from 'Components/Common/icons/ArrowDown.svelte';
  import HelpCircle from 'Components/Common/icons/HelpCircle.svelte';
  import SlideLocalWrapper from 'Components/Common/Transitions/SlideLocalWrapper.svelte';

  export let title: string;
  export let id: string = '';

  let testId: string;
  $: testId = id ? `helpBox-${id}` : 'helpBox';

  let opened = false;
</script>

<div class="container" data-testid={testId}>
  <div class="help-button">
    <a
      {id}
      class="expendable-link row d-flex justify-content-between"
      href={`#helpContent-${id}`}
      aria-controls="helpContent"
      on:click={() => (opened = !opened)}
    >
      <div class="p-2 d-flex align-items-center" style="gap: 8px;">
        <HelpCircle />
        {title}
      </div>

      <div class="p-2 block m-auto" class:open={opened}>
        <ArrowDown />
      </div>
    </a>
  </div>

  <div class="row help-content">
    {#if opened}
      <SlideLocalWrapper>
        <div id={`helpContent-${id}`}>
          <div class="card-body p-0 px-2 pb-2">
            <slot />
          </div>
        </div>
      </SlideLocalWrapper>
    {/if}
  </div>
</div>

<style lang="postcss">
  .container {
    background: #f5f8ff;
    border: 1px solid #84adff;
    box-shadow: 0px 1px 2px rgba(16, 24, 40, 0.05);
    border-radius: 4px;
    font-size: 12px;
    line-height: 1.5;

    & .help-button {
      & .expendable-link {
        color: var(--palettes-info-700, #00359e);
        font-weight: 500;
        flex-wrap: nowrap;
      }
    }
    & .help-content {
      color: var(--palettes-info-700, #00359e);
      font-weight: 400;
    }
    & :global(svg path) {
      stroke: #2970ff;
    }

    & :global(svg) {
      transition-duration: 0.25s;
      transition-property: transform;
    }

    & .open :global(svg) {
      transform: rotate(180deg);
    }
  }
</style>
