<script lang="ts">
  import type {SvelteComponent} from 'svelte';
  import ProfileList from 'Components/Ttw/Reservation/Common/ProfileList.svelte';
  import ContactInformationForm from 'Components/ibex/checkouts/sections/ContactInformation/Form.svelte';
  import {entity} from 'Store/ibex/checkouts/profileStore';
  import {reservationSchema} from 'Utility/investorCheckout/contactInformation';
  import Button from 'Components/Common/Form/Button.svelte';
  import errors from 'Store/FormValidationStore';
  import {slide} from 'svelte/transition';
  import {sineInOut} from 'svelte/easing';
  import {checkValidation} from 'Utility/investorCheckout/contactInformation';
  import {
    completeReservation,
    setInitialProfileData,
    ReservationSteps,
  } from 'Utility/ttw/reservationUtility';
  import {reservationSteps, isSurvey} from 'Store/ttwStore';
  import {EntityTypes} from 'Store/investorProfile/profilesStore';

  export let isOpened: boolean = false;

  let formEl: SvelteComponent;
  let disableSubmit: boolean = true;
  let isLoading: boolean = false;
  let loadingProfile: boolean = false;

  $: validationSchema = reservationSchema($entity.countryCode || 'US');

  const callback = async (): Promise<boolean> => {
    isLoading = true;
    const completeResponse = await completeReservation();
    if (completeResponse) {
      if ($isSurvey) {
        reservationSteps.set(ReservationSteps.SURVEY);
      } else {
        reservationSteps.set(ReservationSteps.RESERVATION_COMPLETE);
      }
    }
    isLoading = false;

    return completeResponse;
  };

  $: disableSubmit =
    Object.values($errors).some(err => err.error) ||
    !checkValidation(validationSchema, $entity);

  $: if (!$entity.email) {
    setInitialProfileData(EntityTypes.INDIVIDUAL);
  }

  $: reservationActionButtonLabel = $isSurvey ? 'Next' : 'Complete Reservation';
</script>

{#if isOpened}
  <div
    transition:slide={{duration: 300, easing: sineInOut}}
    data-testid="contact-information-container"
    class="reservation-contact-information-section"
  >
    <ProfileList show bind:loadingProfile>
      <div slot="top-label" class="pt-4" />
      <div slot="extra-item-container" />
    </ProfileList>
    <div data-testid="individual-profile-form-container" class="pt-2">
      {#if !loadingProfile}
        <div>
          <ContactInformationForm
            store={entity}
            formId="individual-profile-form"
            {validationSchema}
            submitButtonLabel="Continue"
            {callback}
            showTinInput={false}
            bind:this={formEl}
            showBadge={false}
          >
            <slot name="localAlert" slot="localAlert" />
            <div slot="submit-button">
              <div class="next-button-reservation">
                <Button
                  class="continue-button"
                  type="submit"
                  id="complete-reservation"
                  {isLoading}
                  disabled={disableSubmit || loadingProfile}
                >
                  {reservationActionButtonLabel}
                </Button>
              </div>
            </div>
          </ContactInformationForm>
        </div>
      {/if}
    </div>
  </div>
{/if}

<style lang="scss">
  .next-button-reservation {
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

  .reservation-contact-information-section {
    & :global(.append) {
      align-items: center;
      display: flex;
    }

    & :global(#profile) {
      background-color: #fff;
    }

    & :global(.select-wrapper .select-options .select-item.selected) {
      background-color: var(--dm-primary-color, var(--key-colors-brand-color));
    }

    & :global(.select-wrapper .select-options .select-item.selected:hover) {
      background-color: var(--dm-primary-color, var(--key-colors-brand-color));
    }
  }
</style>
