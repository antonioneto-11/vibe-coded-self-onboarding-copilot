<script lang="ts">
  import {onMount, getContext} from 'svelte';
  import type {AppContext} from 'Store/sveltekit/store';
  import FormBuilder from 'Components/Common/FormBuilder.svelte';
  import FloatingFormActions from 'Catalyst/components/FloatingFormActions/FloatingFormActions.svelte';
  import {
    currentCampaign,
    getCampaign,
    updateCampaign,
    currentCompanyId,
  } from 'Store/ttw/campaignStore';
  import Notifications from 'Components/Common/Notifications.svelte';
  import {alertStore} from 'Store/LocalAlertStore';
  import {selectSection} from 'Store/launchChecklistStore';
  import {settingsStore} from 'Store/ttw/settingSteps';

  const {redirectTo}: AppContext = getContext('sveltekit');
  const defaultDefinition = {};
  let formDefinition =
    $currentCampaign.customFormDefinition || defaultDefinition;
  let isDirty = false;

  onMount(async () => {
    alertStore.clear();
    await getCampaign($currentCampaign.id);
  });

  const handleSave = async () => {
    try {
      await updateCampaign({
        ...$currentCampaign,
        customFormDefinition: formDefinition,
      });
      if ($currentCampaign.state === 'draft') {
        const path = `/v2/ttw/${$currentCompanyId}/campaigns/${$currentCampaign.id}/settings/landing-page`;
        selectSection($settingsStore, 'landing-page');
        redirectTo(path);
      } else {
        alertStore.setAlert({
          type: 'success',
          message: 'Survey fields saved',
        });
      }
    } catch (error) {
      alertStore.setAlert({
        type: 'danger',
        message: 'Error saving survey fields',
      });
    } finally {
      await getCampaign($currentCampaign.id);
      isDirty = false;
    }
  };
</script>

<div class="flex flex-col gap-4 w-full">
  <h2 class="text-lg font-medium leading-7 mb-4">Survey Fields</h2>
  <div
    class="w-[100] rounded-2xl border border-[#eaecf5] p-6"
    data-testid="survey-settings"
  >
    <FormBuilder bind:formDefinition bind:isDirty />
  </div>
</div>
{#if Object.keys(formDefinition).length > 0 && isDirty}
  <FloatingFormActions
    primaryLabel="Save"
    on:primary-action={() => handleSave()}
  />
{/if}

<Notifications />
