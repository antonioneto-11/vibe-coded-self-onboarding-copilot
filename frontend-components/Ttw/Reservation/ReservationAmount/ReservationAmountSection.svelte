<script lang="ts">
  import {slide} from 'svelte/transition';
  import {sineInOut} from 'svelte/easing';
  import ReservationAmountInput from 'Components/Ttw/Reservation/Common/ReservationAmountInput.svelte';
  import {reservation, openedSection} from 'Store/ttwStore';
  import {dollarMask} from 'Utility/formatters/mask';
  import {ReservationSteps} from 'Utility/ttw/reservationUtility';

  export let isOpened: boolean = false;

  const handleFinish = () => {
    isOpened = false;
    openedSection.set(ReservationSteps.CONTACT_INFORMATION);
  };
</script>

<div
  class="reservation-amount-container"
  data-testid="reservation-amount-container"
>
  {#if !isOpened}
    <div
      class="reservation-info"
      data-testid="reservation-amount-info"
      transition:slide={{duration: 300, easing: sineInOut}}
    >
      <span class="label reservation-label">Amount</span>
      <span class="label reservation-amount" data-testid="reservation-amount"
        >{`${dollarMask($reservation?.reservationAmount)} USD`}</span
      >
    </div>
  {:else}
    <div data-testid="reservation-amount-form">
      <ReservationAmountInput buttonName="Continue" on:finish={handleFinish} />
    </div>
  {/if}
</div>

<style lang="scss">
  .reservation-info {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .label {
    font-size: 14px;
    line-height: 20px;
  }

  .reservation-label {
    color: #667085;
    font-weight: 500;
  }

  .reservation-amount {
    color: #344054;
    font-weight: 600;
  }

  .reservation-amount-container {
    padding: 1.5rem 0;
    width: 100%;
  }
</style>
