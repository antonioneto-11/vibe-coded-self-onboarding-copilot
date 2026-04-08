<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import {Button} from 'Catalyst/components/Button';
  import SaveTemplateModal from 'Components/Ttw/ReservationCampaigns/Settings/SaveTemplateModal.svelte';

  export let pageCustomized: boolean = false;
  export let saveTemplateModalOpen: boolean = false;
  export let saveLoading: boolean = false;
  export let templateName: string = '';

  const dispatch = createEventDispatcher();

  const handleSave = () => {
    if (pageCustomized) {
      saveLoading = true;
      dispatch('savepage');
    } else {
      handleOpenSaveModal();
    }
  };

  const handleOpenSaveModal = () => {
    saveTemplateModalOpen = true;
  };
</script>

<div class="save-button-wrapper" data-testid="save-button-wrapper">
  <Button
    label="Save"
    size="md"
    style="filled"
    data-testid="editor-header-save-button"
    disabled={saveLoading}
    on:click={handleSave}
  />
  <SaveTemplateModal
    bind:templateName
    bind:open={saveTemplateModalOpen}
    loading={saveLoading}
    on:savetemplate
  />
</div>
