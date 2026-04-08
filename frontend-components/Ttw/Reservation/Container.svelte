<script lang="ts">
  import {onMount} from 'svelte';
  import {reservationSteps as step} from 'Store/ttwStore';
  import LocalAlert from 'Components/Common/LocalAlert.svelte';
  import Spinner from 'Components/Common/Spinner.svelte';
  import {
    setReservation,
    getRedirectionData,
  } from 'Utility/ttw/reservationUtility';
  import {reservationKind, isSurvey} from 'Store/ttwStore';
  import {
    ReservationComponents,
    SurveyComponents,
  } from 'Utility/ttw/reservationComponents';
  import {reservationUuid, campaignId} from 'Store/ttwStore';
  import {dispatchTtwTraffic} from 'Utility/ttw/gtmEvents';

  const setRedirection = async () => {
    const {redirectLink} = await getRedirectionData();

    if (redirectLink) {
      window.location.href = redirectLink;
    }
  };

  $: $isSurvey = $reservationKind === 'survey';
  $: selectedComponents = $isSurvey ? SurveyComponents : ReservationComponents;

  onMount(async () => {
    if ($campaignId) {
      dispatchTtwTraffic($campaignId);

      if ($reservationUuid) {
        await setReservation();
      }
    }
  });
</script>

<div class="reserves-container" data-testid="reserves-container">
  {#await setRedirection()}
    <Spinner size="sm" />
  {:then}
    <svelte:component this={selectedComponents[$step]} />
    <LocalAlert />
  {:catch error}
    <div>
      An error occurred while loading this component, please contact support
      {error.message}
    </div>
  {/await}
</div>

<style lang="scss">
  .reserves-container {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 1.5rem;
  }
</style>
