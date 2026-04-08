<script lang="ts">
  import {onMount} from 'svelte';
  import ReservationWrapper from 'Components/Ttw/Reservation/Common/ReservationWrapper.svelte';
  import ProfileSection from 'Components/Ttw/Reservation/ReservationProfileStep/ProfileSection.svelte';
  import {openedSection} from 'Store/ttwStore';
  import {reservation, isSurvey} from 'Store/ttwStore';
  import {
    getReservation,
    contactInformation,
    amountAndContactInformation,
  } from 'Utility/ttw/reservationUtility';
  import {entity} from 'Store/ibex/checkouts/profileStore';

  $: profileSectionsMap = $isSurvey
    ? contactInformation
    : amountAndContactInformation;

  const handleOpenedSection = (event: CustomEvent) => {
    if ($openedSection === event.detail) {
      openedSection.set(null);
    } else {
      openedSection.set(event.detail);
    }
  };

  onMount(async () => {
    if (!$reservation.reservationAmount) {
      await getReservation();
    }
    if ($reservation.investorProfileId) {
      await entity.getProfile($reservation.investorProfileId);
    }
  });
</script>

<ReservationWrapper name="investor-profile">
  <div slot="form" class="sections-container">
    {#each Object.entries(profileSectionsMap) as [key, value], idx}
      <ProfileSection
        id={idx}
        name={key}
        title={value.title}
        isCompleted={value.isCompleted}
        on:open={handleOpenedSection}
      />
    {/each}
  </div>
</ReservationWrapper>

<style lang="scss">
  .sections-container {
    width: 100%;
  }
</style>
