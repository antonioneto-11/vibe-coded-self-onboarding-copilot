<script lang="ts">
  import {onMount} from 'svelte';
  import {entity} from 'Store/ibex/checkouts/profileStore';
  import {profilesStore} from 'Store/investorProfile/profilesStore';
  import {currentUserId} from 'Store/currentUserIdStore';
  import {
    actionButtonsVisible,
    newProfileButtonDisabled,
    actions,
    currentStage,
  } from 'Store/taAutomations/investorProfileManagement';
  import {businessNumberMask} from 'Utility/commons/tinMask';
  import {corporationValidationSchema} from 'Utility/validations/schemas';
  import {defaultEntity} from 'Store/investorProfile/entityStore';
  import {TIN_CONDENSED_TOOLTIP} from 'Utility/taAutomations/investorProfiles';
  import {alertStore} from 'Store/LocalAlertStore';

  import Form from 'Components/Common/FormManager/Form.svelte';
  import Input from 'Components/Common/FormManager/Input.svelte';
  import MaskedInput from 'Components/Common/FormManager/MaskedInput.svelte';
  import PhoneNumber from 'Components/Common/FormManager/PhoneNumber.svelte';
  import AddressInputs from 'Components/Common/Form/AddressInputs.svelte';
  import FormRow from 'Components/TaAutomations/InvestorProfileManagement/Common/FormRow.svelte';
  import AddressLine1Wrapper from 'Components/TaAutomations/InvestorProfileManagement/Common/AddressInputWrappers/AddressLine1.svelte';
  import AddressLine2Wrapper from 'Components/TaAutomations/InvestorProfileManagement/Common/AddressInputWrappers/AddressLine2.svelte';
  import CityWrapper from 'Components/TaAutomations/InvestorProfileManagement/Common/AddressInputWrappers/City.svelte';
  import PostalCodeWrapper from 'Components/TaAutomations/InvestorProfileManagement/Common/AddressInputWrappers/PostalCode.svelte';
  import CountryWrapper from 'Components/TaAutomations/InvestorProfileManagement/Common/AddressInputWrappers/Country.svelte';
  import RegionWrapper from 'Components/TaAutomations/InvestorProfileManagement/Common/AddressInputWrappers/Region.svelte';
  import Members from 'Components/TaAutomations/InvestorProfileManagement/NewProfile/Corporation/Members.svelte';
  import MainFormWrapper from 'Components/TaAutomations/InvestorProfileManagement/Common/MainFormWrapper.svelte';

  let cleanSelfDirty: () => void;
  let cleanMembersDirty: () => void;

  let validateSelf: () => Promise<void>;
  let validateMembers: () => Promise<void>;

  let valid: boolean = false;
  let membersValid: boolean = false;
  let selfValid: boolean = false;

  let dirty: boolean = false;
  let selfDirty: boolean = false;
  let membersDirty: boolean = false;

  $: valid = selfValid && membersValid;
  $: dirty = selfDirty || membersDirty;

  $: $actions.primaryActionDisabled = !valid;
  $: $actionButtonsVisible = dirty;

  $: tinMask = businessNumberMask($entity.countryCode);

  const cleanDirty = () => {
    cleanSelfDirty();
    cleanMembersDirty();
  };

  const validate = async () => {
    await validateSelf();
    await validateMembers();
  };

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
        message: 'Corporation profile created successfully',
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

<div class="flex flex-col gap-6">
  <MainFormWrapper>
    <Form
      class="w-full gap-6 flex flex-col"
      id="corporation-profile"
      schema={corporationValidationSchema}
      bind:valid={selfValid}
      bind:dirty={selfDirty}
      bind:cleanDirty={cleanSelfDirty}
      bind:validateForm={validateSelf}
    >
      <FormRow label="Company name*">
        <Input
          type="text"
          name="corporation.name"
          autocomplete="organization"
          bind:value={$entity.firstName}
          newLayout
        />
      </FormRow>
      <AddressInputs
        wrapperClass="flex flex-col gap-6"
        store={entity}
        id="corporation."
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
      <FormRow
        label="Employer Identification Number *"
        tooltipText={TIN_CONDENSED_TOOLTIP}
      >
        <MaskedInput
          containerClass="input-group mb-2"
          labelClass="input-group-prepend input-group-text no-color"
          type="text"
          name="corporation.ein"
          iMaskOptions={{mask: tinMask}}
          bind:value={$entity.tin}
          newLayout
          inputmode="text"
        />
      </FormRow>
      <FormRow label="Phone Number*">
        <PhoneNumber
          name="corporation.phoneNumber"
          bind:value={$entity.phoneNumber}
          newLayout
        />
      </FormRow>
    </Form>
  </MainFormWrapper>

  <Members
    bind:valid={membersValid}
    bind:dirty={membersDirty}
    bind:cleanDirty={cleanMembersDirty}
    bind:validateForms={validateMembers}
  />
</div>
