<script lang="ts">
  import {steps} from 'Store/investorProfile/currentStepStore';
  import {errors} from 'Store/investorProfile/errorsStore';

  export let sendTo: string = '';
  export let backward: boolean = false;
  export let isWhiteLabeled: boolean = false;

  const onClick = () => {
    if (backward) {
      steps.back();
      return errors.set({});
    }
    steps.push(sendTo);
  };

  $: showButton = (backward && $steps.length > 1) || !backward;
</script>

{#if showButton}
  <div data-testid="nav-button-container">
    <button
      on:click={onClick}
      class="btn btn-lg btn-block"
      data-testid="nav-button"
      class:btn-primary={isWhiteLabeled}
      class:custom-button={isWhiteLabeled}
      class:generic-button={!isWhiteLabeled}
    >
      <slot />
    </button>
  </div>
{/if}

<style lang="css">
  .btn {
    border: 1px solid #d0d5dd;
    box-shadow: 0px 1px 2px rgba(16, 24, 40, 0.05);
  }

  .generic-button {
    color: #344054;
  }
</style>
