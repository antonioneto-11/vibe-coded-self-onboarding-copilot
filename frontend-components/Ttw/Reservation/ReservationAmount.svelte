<script lang="ts">
  import ReservationWrapper from 'Components/Ttw/Reservation/Common/ReservationWrapper.svelte';
  import ReservationAmountInput from 'Components/Ttw/Reservation/Common/ReservationAmountInput.svelte';
  import {reservationSteps} from 'Store/ttwStore';
  import {ReservationSteps} from 'Utility/ttw/reservationUtility';

  const handleFinish = () => {
    reservationSteps.set(ReservationSteps.RESERVATION_PROFILE);
  };
</script>

<ReservationWrapper name="reservation-amount">
  <div slot="form" class="reservation-form-container">
    <span class="form-title">Reservation Amount</span>

    <ReservationAmountInput buttonName="Continue" on:finish={handleFinish} />
  </div>
</ReservationWrapper>

<style lang="scss">
  .form-title {
    color: #101828;
    font-size: 1.125rem;
    font-style: normal;
    font-weight: 400;
    line-height: 1.75rem;
  }

  .reservation-form-container {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }
</style>
