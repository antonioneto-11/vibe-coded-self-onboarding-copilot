<script lang="ts">
  import {getContext} from 'svelte';
  import type {GetContextModal} from 'Types/event';
  export let modalTitle = '';
  const {close} = getContext('simple-modal') as GetContextModal;

  const _close = () => {
    close();
  };
</script>

<div>
  <div class="title">
    <div class="message">{modalTitle}</div>
  </div>
  <div class="body" data-testid="body-content">
    This option is only available to companies with the Engage service active.
    Contact your customer success representative for more information.
  </div>
</div>
<div class="text-right">
  <div class="buttons button">
    <button on:click={_close} class="btn btn-primary footer-btn"> Ok </button>
  </div>
</div>

<style lang="postcss">
  .title {
    font-size: calc(1.3rem + 0.6vw);
    font-weight: 600;
    font-size: 1rem;
    margin-bottom: 1rem;
    line-height: 1.5rem;

    & .message {
      color: #262626;
    }
  }

  .body {
    font-weight: 500;
    font-size: calc(0.475rem + 0.4vw);
    line-height: 1.375rem;
  }
  .footer-btn {
    font-size: calc(0.475rem + 0.4vw);
    margin: 0.5rem;
  }
</style>
