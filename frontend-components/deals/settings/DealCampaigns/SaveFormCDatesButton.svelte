<script lang="ts">
  import CatalystApp from 'Catalyst/components/CatalystApp/CatalystApp.svelte';
  import FloatingFormActions from 'Catalyst/components/FloatingFormActions/FloatingFormActions.svelte';
  import {
    formCendDateStore,
    isFormCEndDateChanged,
    temporalFormCEndDateETStore,
  } from 'Store/deals/settings/DealCampaigns/formCendDateStore';
  import {
    formCFilingDateStore,
    isFormCFilingDateChanged,
    temporalFormCFilingDateETStore,
  } from 'Store/deals/settings/DealCampaigns/formCFilingDateStore';

  const handleSave = async () => {
    try {
      if ($isFormCEndDateChanged) {
        saveFormCEndDate();
      }
      if ($isFormCFilingDateChanged) {
        saveFormCFilingDate();
      }
    } catch (error) {
      console.error(error);
    }
  };

  const saveFormCEndDate = async () => {
    const response = await formCendDateStore.updateRequest(
      $temporalFormCEndDateETStore
    );

    if (response === 200) {
      isFormCEndDateChanged.set(false);
    }
  };

  const saveFormCFilingDate = async () => {
    const response = await formCFilingDateStore.updateRequest(
      $temporalFormCFilingDateETStore
    );

    if (!response.error) {
      isFormCFilingDateChanged.set(false);
    }
  };
</script>

<div data-testid="save-form-c-dates-button">
  <CatalystApp>
    <FloatingFormActions
      class="fixed bottom-6"
      primaryLabel="Save"
      on:primary-action={handleSave}
      data-testid="save-form-c-dates-button"
    />
  </CatalystApp>
</div>
