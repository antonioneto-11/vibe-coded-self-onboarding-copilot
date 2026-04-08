<script lang="ts">
  import {onMount} from 'svelte';

  import {entity} from 'Store/ibex/checkouts/profileStore';
  import {
    actionButtonsVisible,
    newProfileButtonDisabled,
    actions,
    currentStage,
  } from 'Store/taAutomations/investorProfileManagement';
  import {profilesStore} from 'Store/investorProfile/profilesStore';
  import {currentUserId} from 'Store/currentUserIdStore';

  import {individualTAValidationSchema} from 'Utility/validations/schemas';

  import MainFormWrapper from 'Components/TaAutomations/InvestorProfileManagement/Common/MainFormWrapper.svelte';
  import ContactInformation from 'Components/TaAutomations/InvestorProfileManagement/Common/ContactInformation.svelte';

  import {defaultEntity} from 'Store/investorProfile/entityStore';
  import {alertStore} from 'Store/LocalAlertStore';

  let dirty: boolean;
  let valid: boolean = false;
  let validateForm: () => Promise<void>;
  let cleanDirty: () => void;

  $: $actions.primaryActionDisabled = !valid || !dirty;
  $: $actionButtonsVisible = dirty;

  const onSubmit = async () => {
    await validateForm();

    if (!valid) return;

    if (await entity.createProfile({attachProfileToCurrentInvestor: false})) {
      $actionButtonsVisible = false;
      cleanDirty();
      await profilesStore.fetchAllProfiles($currentUserId);
      newProfileButtonDisabled.set(false);
      alertStore.setAlert({
        type: 'success',
        message: 'Individual profile created successfully',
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

<div data-testid="individual-profile-form-container">
  <MainFormWrapper>
    <ContactInformation
      entityStore={entity}
      namePrefix="individual"
      formId="individual-profile"
      schema={individualTAValidationSchema}
      bind:valid
      bind:validateForm
      bind:dirty
      bind:cleanDirty
      firstNameAutocomplete="given-name"
      lastNameAutocomplete="family-name"
    />
  </MainFormWrapper>
</div>
