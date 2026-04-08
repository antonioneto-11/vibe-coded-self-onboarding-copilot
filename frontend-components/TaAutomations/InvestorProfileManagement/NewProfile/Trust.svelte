<script lang="ts">
  import {onMount} from 'svelte';
  import type * as yup from 'yup';

  import {entity} from 'Store/ibex/checkouts/profileStore';
  import {
    actionButtonsVisible,
    newProfileButtonDisabled,
    actions,
    currentStage,
  } from 'Store/taAutomations/investorProfileManagement';
  import {alertStore} from 'Store/LocalAlertStore';
  import {defaultEntity} from 'Store/investorProfile/entityStore';
  import {profilesStore} from 'Store/investorProfile/profilesStore';
  import {currentUserId} from 'Store/currentUserIdStore';

  import {trustValidationSchema} from 'Utility/validations/schemas';

  import MainFormWrapper from 'Components/TaAutomations/InvestorProfileManagement/Common/MainFormWrapper.svelte';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import FormRow from 'Components/TaAutomations/InvestorProfileManagement/Common/FormRow.svelte';
  import Input from 'Components/Common/FormManager/Input.svelte';
  import PhoneNumber from 'Components/Common/FormManager/PhoneNumber.svelte';
  import DateField from 'Components/Common/Form/DateField.svelte';
  import AddressInputs from 'Components/Common/Form/AddressInputs.svelte';
  import AddressLine1Wrapper from 'Components/TaAutomations/InvestorProfileManagement/Common/AddressInputWrappers/AddressLine1.svelte';
  import AddressLine2Wrapper from 'Components/TaAutomations/InvestorProfileManagement/Common/AddressInputWrappers/AddressLine2.svelte';
  import CityWrapper from 'Components/TaAutomations/InvestorProfileManagement/Common/AddressInputWrappers/City.svelte';
  import PostalCodeWrapper from 'Components/TaAutomations/InvestorProfileManagement/Common/AddressInputWrappers/PostalCode.svelte';
  import CountryWrapper from 'Components/TaAutomations/InvestorProfileManagement/Common/AddressInputWrappers/Country.svelte';
  import RegionWrapper from 'Components/TaAutomations/InvestorProfileManagement/Common/AddressInputWrappers/Region.svelte';
  import Trustees from 'Components/TaAutomations/InvestorProfileManagement/NewProfile/Trust/Trustees.svelte';

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const validationSchema: yup.ObjectSchema<any> = trustValidationSchema;

  let trustFormDirty: boolean;
  let trusteeFormsDirty: boolean;

  let trustFormValid: boolean;
  let trusteeFormsValid: boolean;

  let validateTrustForm: () => Promise<void>;
  let validateTrusteeForms: () => Promise<void>;

  let cleanTrustFormDirty: () => void;
  let cleanTrusteeFormsDirty: () => void;

  const validate = async () => {
    await validateTrustForm();
    await validateTrusteeForms();
  };

  const cleanDirty = () => {
    cleanTrustFormDirty();
    cleanTrusteeFormsDirty();
  };

  $: valid = trustFormValid && trusteeFormsValid;
  $: dirty = trustFormDirty || trusteeFormsDirty;

  $: $actions.primaryActionDisabled = !valid;
  $: $actionButtonsVisible = dirty;

  const onSubmit = async () => {
    await validate();

    if (!valid) return;

    if (await entity.createProfile({attachProfileToCurrentInvestor: false})) {
      $actionButtonsVisible = false;

      cleanDirty();
      await profilesStore.fetchAllProfiles($currentUserId);
      newProfileButtonDisabled.set(false);
      alertStore.setAlert({
        type: 'success',
        message: 'Trust profile created successfully',
      });
    }
  };

  onMount(async () => {
    actions.update(current => ({
      ...current,
      primaryAction: onSubmit,
      secondaryAction: () => {
        actionButtonsVisible.set(false);
        currentStage.set(null);
        entity.set(defaultEntity());
      },
    }));
  });
</script>

<div class="flex flex-col gap-6" data-testid="trust-profile-form-container">
  <MainFormWrapper>
    <Form
      id="trust-profile"
      class="w-full gap-6 flex flex-col"
      schema={validationSchema}
      bind:valid={trustFormValid}
      bind:validateForm={validateTrustForm}
      bind:dirty={trustFormDirty}
      bind:cleanDirty={cleanTrustFormDirty}
    >
      <FormRow label="Trust name*">
        <Input
          type="text"
          name="trust.name"
          autocomplete="organization"
          bind:value={$entity.firstName}
          newLayout
        />
      </FormRow>

      <AddressInputs
        wrapperClass="flex flex-col gap-6"
        store={entity}
        id="trust."
        newLayout
        formManager
        addressLine1Wrapper={AddressLine1Wrapper}
        addressLine2Wrapper={AddressLine2Wrapper}
        cityWrapper={CityWrapper}
        postalCodeWrapper={PostalCodeWrapper}
        countryWrapper={CountryWrapper}
        regionWrapper={RegionWrapper}
        addressLine1Placeholder=""
        addressLine2Placeholder=""
        cityPlaceholder=""
        postalCodePlaceholder=""
        countryPlaceholder=""
        regionPlaceholder=""
      />

      <FormRow label="Trust Date*">
        <DateField name="trust.date" bind:value={$entity.date} />
      </FormRow>

      <FormRow label="Phone Number*">
        <PhoneNumber
          name="trust.phoneNumber"
          bind:value={$entity.phoneNumber}
          newLayout
        />
      </FormRow>
    </Form>
  </MainFormWrapper>

  <Trustees
    bind:valid={trusteeFormsValid}
    bind:validateForms={validateTrusteeForms}
    bind:dirty={trusteeFormsDirty}
    bind:cleanDirty={cleanTrusteeFormsDirty}
  />
</div>
