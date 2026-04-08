<script lang="ts">
  import {webhookSettingsStore} from 'Store/developer/webhookSettingsStore';
  import ModalFormWrapper from './ModalFormWrapper.svelte';
  import type {WebhookSubscription} from 'Store/developer/webhookSubscriptionsStore';

  let isModalOpened = false;
  let action: string;
  let currentWebhook: WebhookSubscription;

  const openModal = () => {
    isModalOpened = true;
    action = 'create';
    currentWebhook = null;
  };
  const closeModal = () => {
    isModalOpened = false;
    action = '';
  };
</script>

<td colspan="5">
  <h5>Endpoint Management</h5>
  <p class="text-muted">
    Find all the linked endpoints for your Enterprise as well as create new ones
    here
  </p>
  <button
    class="btn btn-primary"
    on:click={openModal}
    disabled={!$webhookSettingsStore.enabled}
  >
    <i class="fal fa-fw fa-sm fa-plus" />
    Add Endpoint
  </button>
</td>

<ModalFormWrapper
  {isModalOpened}
  {action}
  {currentWebhook}
  on:closeModal={closeModal}
/>
