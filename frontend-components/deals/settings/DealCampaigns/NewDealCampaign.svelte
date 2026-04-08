<script lang="ts">
  import {Button} from 'Catalyst/components/Button';
  import NewCampaignForm from 'Components/deals/settings/DealCampaigns/Form.svelte';

  let isFormModalOpen = false;
</script>

<Button
  label="Create new campaign"
  leadingIcon="add"
  class="mb-4 flex ml-auto"
  on:click={() => (isFormModalOpen = true)}
/>

<NewCampaignForm bind:isFormModalOpen />
