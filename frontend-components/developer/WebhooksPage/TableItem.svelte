<script lang="ts">
  import type {WebhookSubscription} from 'Store/developer/webhookSubscriptionsStore';
  import ModalFormWrapper from './ModalFormWrapper.svelte';

  export let endpoint: WebhookSubscription;
  let isModalOpened = false;
  let action: string = '';
  let currentWebhook: WebhookSubscription;

  const openModal = () => {
    isModalOpened = true;
    action = 'edit';
    currentWebhook = endpoint;
  };
  const closeModal = () => {
    isModalOpened = false;
    action = '';
  };
</script>

<tr>
  <td class="text-primary"><b>{endpoint.name}</b></td>
  <td>{endpoint.deals.length}</td>
  <td>
    {#if endpoint.enabled}
      <span class="badge badge-success">Active</span>
    {:else}
      <span class="badge badge-disabled">Disabled</span>
    {/if}
  </td><td>{endpoint.url}</td>
  <td>
    <button
      type="button"
      class="btn btn-link btn-sm"
      id="clear-secret"
      data-testid="edit-endpoint"
      on:click={openModal}
    >
      Edit
    </button>
  </td>
</tr>
<ModalFormWrapper
  {isModalOpened}
  {action}
  {currentWebhook}
  on:closeModal={closeModal}
/>

<style>
  td {
    border: 0;
  }

  .badge-disabled {
    color: #fff;
    background-color: #6c757d;
  }
</style>
