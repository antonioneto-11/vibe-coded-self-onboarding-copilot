<script lang="ts">
  import {setContext} from 'svelte';
  import SlideWrapper from 'Components/Common/Transitions/SlideWrapper.svelte';
  import Payment from 'Components/ibex/checkouts/sections/Payment.svelte';
  import CloseState from 'Components/ibex/checkouts/sections/Payment/CloseState.svelte';

  export let opened: boolean;
  export let openSection: Function;
  export let scrollToSection: Function;
  export let onFinish: Function;

  setContext<Function>('onFinishCheckout', onFinish);
</script>

{#if opened}
  <SlideWrapper on:introend={() => scrollToSection()}>
    <Payment />
  </SlideWrapper>
{:else}
  <CloseState {openSection} />
{/if}
