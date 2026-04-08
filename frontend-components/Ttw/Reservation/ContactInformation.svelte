<script lang="ts">
  import ReservationWrapper from 'Components/Ttw/Reservation/Common/ReservationWrapper.svelte';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import Input from 'Components/Common/FormManager/Input.svelte';
  import Button from 'Components/Common/Form/Button.svelte';
  import PhoneNumber from 'Components/Common/FormManager/PhoneNumber.svelte';
  import {
    validationSchema,
    createReservation,
    requiredPhoneValidationSchema,
    requiredNameValidationSchema,
  } from 'Utility/ttw/reservationUtility';
  import RecaptchaWrapper from 'Components/Ttw/Reservation/RecaptchaWrapper.svelte';
  import {recaptcha, recaptchaToken} from 'Store/InvestorFlowStore';
  import type RecaptchaV3 from 'Components/Common/RecaptchaV3.svelte';
  import {onMount} from 'svelte';
  import type {
    RequiredFields,
    TtwReservationContactInformation,
  } from 'Types/Ttw/TtwTypes';
  import {getRequiredFields} from 'Utility/ttw/reservationUtility';
  import Spinner from 'Components/Common/Spinner.svelte';
  import type {Writable} from 'svelte/store';

  const optionalLabel: string = ' (optional)';
  let isValid: boolean = false;
  let isLoading: boolean = false;
  let disableSubmit: boolean = true;
  let recaptchaBox: HTMLElement;
  let recaptchaInstance: RecaptchaV3;
  let formContainer: HTMLElement;
  let requiredFields: RequiredFields;
  let currentValidationSchema = validationSchema;
  const requiredFieldOptions = {
    name: {
      label: 'Name',
      schema: requiredNameValidationSchema,
    },
    phone: {
      label: 'Phone number',
      schema: requiredPhoneValidationSchema,
    },
  };
  let dataStore: Writable<TtwReservationContactInformation>;

  $: showRecaptchaV3 =
    $recaptcha?.sitekey && $recaptcha?.sitekey_v3 && $recaptcha?.render;

  const handlePhoneInput = (e: CustomEvent) => {
    if (dataStore) {
      // Sync phone value to dataStore on input. The PhoneNumber component does not update its value until blur,
      // which affects form validation timing.
      $dataStore.phone = e.detail.value;
    }
  };

  const dispatchOnSubmit = async (event: CustomEvent) => {
    isLoading = true;
    if (showRecaptchaV3) {
      await recaptchaInstance.refreshV3();
    }
    await createReservation(
      event.detail.data,
      $recaptchaToken,
      showRecaptchaV3
    );
    isLoading = false;
  };

  const scaleRecaptcha = new ResizeObserver(() => {
    if (recaptchaBox) {
      recaptchaBox.style.position = 'relative';
      recaptchaBox.style.right = '0.625rem';
    }
  });

  onMount(() => {
    if (scaleRecaptcha && formContainer) {
      scaleRecaptcha.observe(formContainer);
    }
  });

  const getRequiredField = async (): Promise<void> => {
    requiredFields = await getRequiredFields();
    Object.keys(requiredFields).forEach(field => {
      if (requiredFields[field]) {
        currentValidationSchema = currentValidationSchema.shape({
          [field]: requiredFieldOptions[field].schema,
        });
      } else {
        requiredFieldOptions[field].label =
          requiredFieldOptions[field].label + optionalLabel;
      }
    });
  };

  $: isRecaptchaEmpty = Boolean($recaptchaToken) || !showRecaptchaV3;
  $: disableSubmit = !isValid || !isRecaptchaEmpty;
</script>

{#await getRequiredField()}
  <Spinner size="sm" />
{:then}
  <ReservationWrapper name="contact-information">
    <div slot="form" bind:this={formContainer}>
      <Form
        bind:valid={isValid}
        schema={currentValidationSchema}
        on:submit={dispatchOnSubmit}
        bind:dataStore
        id="contact-information"
      >
        <Input name="email" placeholder="Email" required autocomplete="email" />
        <Input
          name="name"
          placeholder={requiredFieldOptions.name.label}
          autocomplete="name"
        />
        <PhoneNumber
          name="phone"
          placeholder={requiredFieldOptions.phone.label}
          on:input={handlePhoneInput}
        />
        <RecaptchaWrapper bind:recaptchaInstance bind:recaptchaBox />
        <div class="next-button-reservation">
          <Button
            disabled={disableSubmit}
            {isLoading}
            class="continue-button"
            type="submit"
            id="next"
          >
            Next
          </Button>
        </div>
      </Form>
    </div>
  </ReservationWrapper>
{/await}

<style lang="scss">
  .next-button-reservation {
    & :global(button.btn) {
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

    & :global(button.btn:disabled) {
      background-color: var(--disabled-brand-color);
      color: #fff;
    }
  }
</style>
