<script lang="ts">
  import CustomForm from 'Components/Common/FormManager/CustomForm.svelte';
  import {
    completeReservation,
    ReservationSteps,
  } from 'Utility/ttw/reservationUtility';
  import {reservationSteps} from 'Store/ttwStore';
  import type {CustomFormResponse} from 'Types/Ttw/TtwTypes';

  let surveyJSON = {};

  const handleSubmit = async (event: CustomEvent) => {
    const {data} = event.detail as {data: CustomFormResponse};
    const response = await completeReservation(data);
    const nextStep = response
      ? ReservationSteps.RESERVATION_COMPLETE
      : ReservationSteps.RESERVATION_PROFILE;

    reservationSteps.set(nextStep);
  };
</script>

<CustomForm on:submit={handleSubmit} bind:surveyJSON />
