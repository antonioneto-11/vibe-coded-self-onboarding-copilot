<script lang="ts">
  import type {SvelteComponentTyped} from 'svelte';
  import {onMount} from 'svelte';

  import Form from 'Components/Common/Form/Form.svelte';
  import Input from 'Components/Common/Form/Input.svelte';
  import PhoneInput from 'Components/Common/Form/PhoneInput.svelte';
  import Select from 'Components/Common/Form/Select.svelte';
  import Button from 'Components/Common/Form/Button.svelte';
  import AddressInputs from 'Components/Common/Form/AddressInputs.svelte';
  import TinWrapper from 'Components/ibex/checkouts/sections/ContactInformation/Common/TinWrapper.svelte';
  import type {ValidationSchema} from 'Utility/validations/types';
  import errors from 'Store/FormValidationStore';

  import {loading} from 'Store/loadingStore';
  import type {BaseEntity} from 'Store/investorProfile/entityStore';
  import RightArrow from 'Components/Common/icons/RightArrow.svelte';
  import JointTypeHelp from './HelpBoxes/JointTypeHelp.svelte';
  import {holdingTypes} from 'Utility/investorProfile/investorProfileForm';
  import {getElementById} from 'Utility/document';

  export let formId: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let store: any;
  export let formGroupName: string;
  export let formGroupDescription: string;
  export let validationSchema: ValidationSchema;
  export let submitButtonLabel: string = 'Submit';
  export let callback: Function = undefined;
  export let continueArrow: boolean = false;
  export let contactInformation: boolean = true;
  export let holdingType: boolean = false;

  let formEl: SvelteComponentTyped;
  let targetStore: BaseEntity;
  let disableSubmit: boolean = false;
  let formInputs: {[key: string]: number} = {};

  $: targetStore = $store as BaseEntity;
  $: countryCode = targetStore.countryCode;
  $: disableSubmit = Object.values($errors).some(err => err.error);

  export const scrollToTop = (): void => {
    formEl.scrollToTop();
  };

  onMount(() => {
    formEl.resetErrors();
    scrollToTop();
    createInputsObject();
  });

  const createInputsObject = (): void => {
    const form = getElementById(formId) as HTMLFormElement;
    const formElements = form.elements;

    Array.from(formElements).forEach((element: HTMLInputElement, idx) => {
      if (element.name) {
        formInputs = {...formInputs, [element.name]: idx};
      }
    });
  };

  const scrollToInputError = (): void => {
    // Getting input names errors registered and taking the first one based on formInputs object { [name]: number }
    const formErrors = Object.entries($errors)
      .filter(item => item[1].error)
      .map(err => err[0]);

    const [nextError] = formErrors.sort((a, b) =>
      formInputs[a] > formInputs[b] ? 1 : -1
    );

    const inputTarget = getElementById(nextError);
    inputTarget.scrollIntoView({block: 'center', behavior: 'smooth'});
  };

  const onSubmit = async (event: CustomEvent): Promise<void> => {
    if (event?.detail?.isValid) {
      loading.set(true);
      callback();
      loading.set(false);
    } else {
      scrollToInputError();
      loading.set(false);
    }
  };
</script>

<div class="investor-profile-form">
  <Form
    id={formId}
    {validationSchema}
    on:submit={onSubmit}
    returnEmptyData={false}
    bind:this={formEl}
    validateOnBlur
    validateOnInput={false}
  >
    {#if holdingType}
      <div class="form-group">
        <div class="group">
          <p class="group-title">Joint holding type</p>
          <p class="group-description">
            For generating the right agreement document
          </p>
        </div>
        <Select
          searchable
          name="type"
          placeholder="Select"
          bind:value={targetStore.subTypeCode}
          bind:selectedLabel={targetStore.subType}
          items={holdingTypes}
          labelField="label"
          valueField="code"
        />
        <p class="input-description mt-1">
          <JointTypeHelp />
        </p>
      </div>
    {/if}
    <div class="form-group">
      <div class="group">
        <p class="group-title">{formGroupName}</p>
        <p class="group-description">{formGroupDescription}</p>
      </div>
      <slot name="name-form">
        <div class="d-flex name-fields">
          <Input
            type="text"
            name="firstName"
            placeholder="Legal first name"
            autocomplete="given-name"
            bind:value={targetStore.firstName}
            containerClass="flex-grow-1 form-group"
          />

          <Input
            type="text"
            name="lastName"
            placeholder="Legal last name"
            autocomplete="family-name"
            bind:value={targetStore.lastName}
            containerClass="flex-grow-1 form-group"
          />
        </div>
      </slot>
      <AddressInputs {store} />
    </div>

    <div class="form-group">
      <div class="group">
        <p class="group-title">Security information</p>
        <p class="group-description">For verification purposes</p>
      </div>

      <slot name="birthday-form">
        <div class="form-group mb-0">
          <div class="custom-input-group">
            <Input
              type="date"
              name="dateOfBirth"
              label="Date of birth"
              autocomplete="bday"
              placeholder="YYYY-MM-DD"
              bind:value={targetStore.dateOfBirth}
              containerClass="input-group"
              labelClass="input-group-prepend input-group-text no-color"
              floating
            />
          </div>
        </div>
      </slot>

      <div class="form-group mt-0">
        <slot name="tin-form">
          <TinWrapper
            {countryCode}
            name="tin"
            label="TIN"
            tinPlaceholder="SSN or SIN"
            bind:tin={targetStore.tin}
            showBadge={false}
            containerClass="input-group"
            labelClass="input-group-prepend input-group-text no-color"
          />
        </slot>
      </div>
    </div>

    {#if contactInformation}
      <div class="form-group">
        <div class="group">
          <p class="group-title">Contact Information</p>
          <p class="group-description">Issuers may need to contact you</p>
        </div>

        <PhoneInput
          name="phoneNumber"
          placeholder="Phone number"
          bind:value={targetStore.phoneNumber}
        />

        <Input
          type="email"
          name="email"
          autocomplete="email"
          placeholder="Email"
          bind:value={targetStore.email}
          readonly
        />
      </div>
    {/if}

    <Button
      label={submitButtonLabel}
      class={`btn btn-primary btn-lg btn-block my-1 submit-button ${
        disableSubmit ? 'disabled' : ''
      }`}
      id={`${formId}-submit`}
      {loading}
      slotPosition="right"
    >
      {#if continueArrow}
        <RightArrow />
      {/if}
    </Button>
  </Form>
</div>

<style lang="postcss">
  .form-group {
    margin-bottom: 0.375rem;

    & .name-fields {
      gap: 0.5rem;
    }

    & .group {
      padding: 0.5rem 0rem 0.5rem 0rem;
    }
    & .form-group {
      padding: 0.5rem 0rem 0rem 0rem;
    }
    & .group-title {
      color: #101828;
      font-size: 1rem;
      font-weight: 500;
      margin-bottom: 0;
    }
    & .group-description {
      font-size: 0.875rem;
      color: #667085;
      font-weight: 400;
      margin-bottom: 0;
    }

    & .input-description {
      font-size: 0.75rem;
      font-weight: 400;
      color: #667085;
    }
  }

  .custom-input-group {
    & > :global(.input-group) {
      & :global(input) {
        border-radius: 0 0.25rem 0.25rem 0rem;
      }
    }
  }

  .investor-profile-form {
    & :global(.no-color) {
      background-color: white;
      color: #667085;
    }

    & :global(.btn.btn-primary.btn-lg.btn-block) {
      & :global(svg) {
        height: 0.9rem;
        width: 0.9rem;
        margin-left: 0.3rem;
        margin-bottom: 0.2rem;
        & :global(path) {
          stroke: #ffffff;
        }
      }
    }

    & > :global(form) {
      scroll-margin: 11rem;

      & > :global(.form-group) {
        margin-bottom: 0rem;
      }
    }
  }

  .investor-profile-form {
    & :global(.submit-button.disabled) {
      box-shadow: none;
    }
  }
</style>
