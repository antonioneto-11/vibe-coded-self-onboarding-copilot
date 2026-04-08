<script lang="ts">
  import BookIcon from './locals/BookIcon.svelte';
  import ChevronIcon from './locals/ChevronIcon.svelte';
  import EmailIcon from './locals/EmailIcon.svelte';
  import HelpIcon from './locals/HelpIcon.svelte';

  let isOpen = false;
</script>

<div class="outer-container">
  <div class="inner-container">
    <div class="accordion-container">
      <div class="icon-container">
        <HelpIcon />
      </div>
      <div class="w-100">
        <div class="main-text">Help center</div>
        <div class="description-text">Learn and get support</div>
      </div>
      <div
        class="chevron-container"
        class:rotate-chevron={isOpen}
        on:click={() => (isOpen = !isOpen)}
        data-testid="chevron"
      >
        <ChevronIcon />
      </div>
    </div>
    {#if isOpen}
      <div class="divider" />
      <div class="option-container">
        <div class="d-flex align-items-center">
          <EmailIcon />
          <div class="option-text">Email us</div>
        </div>
        <a class="option-link" href="mailto:info@dealmaker.tech">
          info@dealmaker.tech
        </a>
      </div>
      <div class="option-container">
        <div class="d-flex align-items-center">
          <BookIcon />
          <div class="option-text">Check our knowledge base</div>
        </div>
        <a class="option-link" href="https://help.dealmaker.tech">Know more</a>
      </div>
    {/if}
  </div>
</div>

<style lang="scss">
  .outer-container {
    margin-left: 1.5rem;
    padding-right: 1rem;
  }

  .inner-container {
    background-color: #fcfcfd;
    border-radius: 8px;
    border: 1px solid #eaecf0;
    padding: 1rem;
  }

  .accordion-container {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .icon-container {
    background-color: #abd6d3;
    border-radius: 8px;
    padding: 0.25rem;
    width: 2.5rem;
    height: 2.5rem;
  }

  .main-text {
    color: #1d2939;
    font-family: 'Avenir Next', sans-serif;
    font-size: 0.875rem;
    font-weight: 600;
    line-height: 1.4285714;
  }

  .description-text {
    color: #475467;
    font-family: 'Avenir Next', sans-serif;
    font-size: 0.75rem;
    font-weight: 500;
    line-height: 1.5;
  }

  .chevron-container {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .rotate-chevron {
    transform: rotate(180deg);
  }

  .divider {
    border-bottom: 1px solid #eaecf0;
    margin-top: 1rem;
  }

  .option-container {
    color: #475467;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 0.75rem;
    line-height: 1.5;
    margin-top: 1rem;
  }

  .option-text {
    font-family: 'Avenir Next', sans-serif;
    font-weight: 500;
    margin-left: 0.5rem;
  }

  .option-link {
    font-family: 'Avenir Next', sans-serif;
    font-weight: 500;
    color: #2e9990;
  }
</style>
