<script lang="ts">
  import Modal from 'Ui/Modal.svelte';
  import WebhookSubscriptionForm from './WebhookSubscriptionForm.svelte';
  import {createEventDispatcher} from 'svelte';
  import type {WebhookSubscription} from 'Store/developer/webhookSubscriptionsStore';

  export let isModalOpened: boolean;
  export let action: string;
  export let currentWebhook: WebhookSubscription;

  const dispatch = createEventDispatcher();
  const large: boolean = true;

  const closeModal = () => {
    isModalOpened = false;
    action = '';
    dispatch('closeModal', {isModalOpened});
  };
</script>

<Modal
  isOpened={isModalOpened}
  showHeader={false}
  on:closeModal={closeModal}
  {large}
>
  <WebhookSubscriptionForm {closeModal} {action} {currentWebhook} />
</Modal>
