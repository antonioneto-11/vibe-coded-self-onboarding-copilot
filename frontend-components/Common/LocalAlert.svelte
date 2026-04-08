<script lang="ts">
  import {alertStore} from 'Store/LocalAlertStore';
  import CloseIcon from 'Components/Common/icons/Close.svelte';

  const clearNotice = () => {
    alertStore.clear();
  };
  export let maxWidth: string = 'auto';
  export let marginBottom: string = '0rem';
  export let marginTop: string = '0rem';
</script>

{#if $alertStore}
  <div
    class="alert {$alertStore.type}"
    data-testid="local-alert"
    style="max-width: {maxWidth}; margin-bottom: {marginBottom} !important; margin-top: {marginTop} !important;"
  >
    <span class="alert__text">{@html $alertStore.message}</span>
    <button
      on:click={clearNotice}
      class="alert__button close text-primary"
      aria-label="Dismiss Alert"
      data-dismiss="alert"
    >
      <div class="px-2">
        <CloseIcon />
      </div>
    </button>
  </div>
{/if}

<style lang="postcss">
  .alert {
    display: flex;
    color: #000;
    align-items: center;
    justify-content: space-between;
    box-sizing: border-box;
    border-radius: 4px;
    transition: 0.3s ease all;
    margin-bottom: 0 !important;

    &.success {
      background: #eaf5f4;
      border: 1px solid #2e9990;
    }

    &.danger {
      background: #fcefee;
      border: 1px solid #de5a54;
    }

    &.warning {
      background: #fdf8ed;
      border: 1px solid #e8b548;
    }
  }

  .alert__text {
    font-weight: 500;
    font-size: 14px;
    line-height: 22px;
  }

  .alert__button {
    color: #8c8c8c !important;
  }
</style>
