<script lang="ts">
  import Form from 'Components/Common/FormManager/Form.svelte';
  import DollarInput from 'Components/Common/FormManager/DollarInput.svelte';
  import Button from 'Components/Common/Form/Button.svelte';
  import {
    updateReservation,
    reservationAmountSchema,
    ReservationStates,
  } from 'Utility/ttw/reservationUtility';
  import {reservation} from 'Store/ttwStore';
  import {createEventDispatcher} from 'svelte';

  const dispatch = createEventDispatcher();

  export let buttonName: string = '';

  let isValid = false;
  let isLoading = false;

  const handleSubmit = async () => {
    isLoading = true;
    await updateReservation(
      {
        reservationAmount: $reservation.reservationAmount,
        state: ReservationStates.RESERVATION_AMOUNT,
        incompleteAt: new Date().toISOString(),
      },
      'reservation-amount'
    );
    isLoading = false;

    dispatch('finish');
  };

  $: mask = {
    mask: '$num',
    blocks: {
      num: {
        mask: Number,
        thousandsSeparator: ',',
      },
    },
    lazy: false,
    overwrite: true,
  };
</script>

<Form
  bind:valid={isValid}
  schema={reservationAmountSchema}
  on:submit={handleSubmit}
>
  <DollarInput
    name="reservationAmount"
    placeholder="500 for example"
    required
    on:input
    on:blur
    bind:value={$reservation.reservationAmount}
    iMaskOptions={mask}
  />

  <div class="continue-button-reservation" data-testId="submit-button">
    <Button
      disabled={!isValid}
      {isLoading}
      class="continue-button"
      type="submit"
      id="continue-button"
    >
      {buttonName}
    </Button>
  </div>
</Form>

<style lang="scss">
  .continue-button-reservation {
    padding-top: 1.5rem;
    & :global(button) {
      background-color: var(--dm-primary-color, var(--key-colors-brand-color));
      color: var(--dm-text-cta-color, #fff);
      width: 100%;
      display: flex;
      padding: 0.625rem 1.125rem;
      justify-content: center;
      align-items: center;
      gap: 0.5rem;
      font-weight: 500;
      line-height: 1.5rem;
    }

    & :global(button:disabled) {
      background-color: var(--disabled-brand-color);
      color: #fff;
    }
  }
</style>
