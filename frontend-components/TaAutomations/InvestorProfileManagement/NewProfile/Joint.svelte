<script lang="ts">
  import {onMount} from 'svelte';
  import * as yup from 'yup';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import {entity} from 'Store/ibex/checkouts/profileStore';
  import {
    primaryHolderTAValidationSchema,
    secondaryJointTAValidationSchema,
  } from 'Utility/validations/schemas';
  import ContactInformation from 'Components/TaAutomations/InvestorProfileManagement/Common/ContactInformation.svelte';
  import FormRow from 'Components/TaAutomations/InvestorProfileManagement/Common/FormRow.svelte';
  import {holdingTypes} from 'Utility/investorProfile/investorProfileForm';
  import Select from 'Components/Common/FormManager/Select.svelte';
  import {
    actionButtonsVisible,
    newProfileButtonDisabled,
    actions,
    currentStage,
  } from 'Store/taAutomations/investorProfileManagement';
  import {defaultEntity} from 'Store/investorProfile/entityStore';
  import {profilesStore} from 'Store/investorProfile/profilesStore';
  import {currentUserId} from 'Store/currentUserIdStore';

  import {alertStore} from 'Store/LocalAlertStore';
  import CollapsibleItem from 'Components/TaAutomations/InvestorProfileManagement/Common/CollapsibleItem.svelte';
  import MainFormWrapper from 'Components/TaAutomations/InvestorProfileManagement/Common/MainFormWrapper.svelte';

  const jointHolder = $entity.jointHolder;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const validationSchema: yup.ObjectSchema<any> = yup.object({
    subTypeCode: yup.string().required('Joint holding type is required'),
  });

  let valid: boolean = false;
  let isDirty: boolean = false;

  let selectorIsDirty: boolean = false;
  let primaryIsDirty: boolean = false;
  let jointIsDirty: boolean = false;

  let primaryFormValid: boolean = false;
  let jointFormValid: boolean = false;

  let cleanPrimaryFormDirty: () => void;
  let validatePrimaryForm: () => Promise<void>;

  let cleanJointFormDirty: () => void;
  let validateJointForm: () => Promise<void>;

  let cleanSelectorDirty: () => void;

  const cleanFormsDirty = () => {
    cleanPrimaryFormDirty();
    cleanJointFormDirty();
    cleanSelectorDirty();
  };

  const validateForms = async () => {
    await validatePrimaryForm();
    await validateJointForm();
  };

  $: valid = primaryFormValid && jointFormValid;
  $: isDirty = primaryIsDirty || jointIsDirty || selectorIsDirty;

  $: $actions.primaryActionDisabled = !valid || !isDirty;
  $: $actionButtonsVisible = isDirty;

  const onSubmit = async () => {
    await validateForms();

    if (!valid) return;
    if (await entity.createProfile({attachProfileToCurrentInvestor: false})) {
      cleanFormsDirty();
      await profilesStore.fetchAllProfiles($currentUserId);
      newProfileButtonDisabled.set(false);
      alertStore.setAlert({
        type: 'success',
        message: 'Joint profile created successfully',
      });
    }
  };

  onMount(() => {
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

<div data-testid="joint-profile-form-container">
  <MainFormWrapper>
    <div class="py-2 flex-1 font-medium text-[#1d2939] text-m">
      Primary Holder
    </div>
    <div class="form-group w-full">
      <Form
        schema={validationSchema}
        bind:dirty={selectorIsDirty}
        bind:cleanDirty={cleanSelectorDirty}
      >
        <FormRow label="Joint holding type*">
          <Select
            class="w-full"
            name="subTypeCode"
            placeholder="Select"
            bind:value={$entity.subTypeCode}
            bind:selectedLabel={$entity.subType}
            items={holdingTypes}
            labelField="label"
            valueField="code"
            required
            newLayout
          />
        </FormRow>
      </Form>
    </div>
    <ContactInformation
      formId="joint-primary"
      namePrefix="primaryHolder"
      schema={primaryHolderTAValidationSchema}
      entityStore={entity}
      bind:valid={primaryFormValid}
      bind:dirty={primaryIsDirty}
      bind:cleanDirty={cleanPrimaryFormDirty}
      bind:validateForm={validatePrimaryForm}
    />
  </MainFormWrapper>
  <div class="p-4 flex-1 font-medium text-[#1d2939] text-m">Joint Holder</div>
  <CollapsibleItem
    name="{$jointHolder.firstName} {$jointHolder.lastName}"
    newMemberLabel="Joint Holder"
    badgeLabel="Joint holder"
    badgeSemantic="success"
    canCollapse
    canRemove={false}
    onRemove={() => {}}
    removalTitle=""
    removalDescription=""
    removalConfirmation=""
  >
    <ContactInformation
      formId="joint-secondary"
      namePrefix="jointHolder"
      schema={secondaryJointTAValidationSchema}
      entityStore={$entity.jointHolder}
      showPhoneNumber={false}
      bind:valid={jointFormValid}
      bind:dirty={jointIsDirty}
      bind:cleanDirty={cleanJointFormDirty}
      bind:validateForm={validateJointForm}
    />
  </CollapsibleItem>
  <slot name="localAlert" />
</div>
