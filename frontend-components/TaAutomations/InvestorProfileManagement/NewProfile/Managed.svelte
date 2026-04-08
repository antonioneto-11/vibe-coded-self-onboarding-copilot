<script lang="ts">
  import {onMount} from 'svelte';
  import * as yup from 'yup';

  import {entity} from 'Store/ibex/checkouts/profileStore';
  import {
    actionButtonsVisible,
    newProfileButtonDisabled,
    actions,
    currentStage,
  } from 'Store/taAutomations/investorProfileManagement';
  import {profilesStore} from 'Store/investorProfile/profilesStore';
  import {currentUserId} from 'Store/currentUserIdStore';

  import {entityMemberSchema} from 'Utility/validations/schemas';

  import Provider from 'Components/TaAutomations/InvestorProfileManagement/NewProfile/Managed/Provider.svelte';
  import CollapsibleItem from 'Components/TaAutomations/InvestorProfileManagement/Common/CollapsibleItem.svelte';
  import ContactInformation from 'Components/TaAutomations/InvestorProfileManagement/Common/ContactInformation.svelte';

  import {defaultEntity} from 'Store/investorProfile/entityStore';
  import {alertStore} from 'Store/LocalAlertStore';

  let providerFormDirty: boolean;
  let beneficiaryFormDirty: boolean;

  let providerFormValid: boolean;
  let beneficiaryFormValid: boolean;

  let validateProviderForm: () => Promise<void>;
  let validateBeneficiaryForm: () => Promise<void>;

  let cleanProviderFormDirty: () => void;
  let cleanBeneficiaryFormDirty: () => void;

  const validate = async () => {
    await validateProviderForm();
    await validateBeneficiaryForm();
  };

  const cleanDirty = () => {
    cleanProviderFormDirty();
    cleanBeneficiaryFormDirty();
  };

  $: valid = providerFormValid && beneficiaryFormValid;
  $: dirty = providerFormDirty || beneficiaryFormDirty;

  $: $actions.primaryActionDisabled = !valid;
  $: $actionButtonsVisible = dirty;

  $: ({beneficiary} = $entity);

  const onSubmit = async () => {
    await validate();

    if (!valid) return;

    if (await entity.createProfile({attachProfileToCurrentInvestor: false})) {
      cleanDirty();
      await profilesStore.fetchAllProfiles($currentUserId);
      newProfileButtonDisabled.set(false);
      alertStore.setAlert({
        type: 'success',
        message: 'IRA/Managed profile created successfully',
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

<div data-testid="managed-profile-form-container" class="flex gap-4 flex-col">
  <Provider
    bind:valid={providerFormValid}
    bind:dirty={providerFormDirty}
    bind:cleanDirty={cleanProviderFormDirty}
    bind:validateForm={validateProviderForm}
  />

  <h2 class="font-medium text-[#1d2939] text-base leading-5">
    Individual Information
  </h2>

  <CollapsibleItem
    name="{$beneficiary.firstName} {$beneficiary.lastName}"
    newMemberLabel="Individual"
    badgeLabel="Individual"
    badgeSemantic="success"
    canCollapse={beneficiaryFormValid}
    canRemove={false}
    onRemove={() => {}}
    removalTitle=""
    removalDescription=""
    removalConfirmation=""
  >
    <ContactInformation
      formId="managed-beneficiary"
      namePrefix="beneficiary"
      schema={yup.object({beneficiary: entityMemberSchema})}
      entityStore={beneficiary}
      bind:valid={beneficiaryFormValid}
      bind:dirty={beneficiaryFormDirty}
      bind:cleanDirty={cleanBeneficiaryFormDirty}
      bind:validateForm={validateBeneficiaryForm}
    />
  </CollapsibleItem>
</div>
