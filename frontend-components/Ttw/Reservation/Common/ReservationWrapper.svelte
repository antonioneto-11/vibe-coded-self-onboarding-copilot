<script lang="ts">
  import {fly} from 'svelte/transition';

  export let name: string;
</script>

<div class="reserves-container" data-testid={name}>
  <div
    class="box-container"
    in:fly={{x: 300, duration: 150}}
    data-testid="form-container"
  >
    <slot name="form" />
  </div>
  <div
    class="form-section-subtitle box-container"
    data-testid="form-section-post-subtitle"
  >
    By beginning the reservation process, you consent to receive communications
    via email or SMS regarding this and future updates, and may unsubscribe at
    any time.
  </div>
</div>

<style lang="scss">
  .reserves-container {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 1.5rem;
  }

  .box-container {
    max-width: 30rem;
    width: 100%;
  }

  .form-section-subtitle {
    color: #475467;
    font-size: 0.875rem;
    font-weight: 400;
    line-height: 1.25rem;
  }
</style>
