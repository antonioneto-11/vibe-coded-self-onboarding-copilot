<script lang="ts">
  import DealTable from './WebhookSubscriptionForm/DealTable.svelte';
  import EndpointStatus from './WebhookSubscriptionForm/EndpointStatus.svelte';
  import PayloadUrl from './WebhookSubscriptionForm/PayloadUrl.svelte';
  import TestEndpoint from './WebhookSubscriptionForm/TestEndpoint.svelte';
  import SecretKey from './WebhookSubscriptionForm/SecretKey.svelte';
  import type {WebhookSubscription} from 'Store/developer/webhookSubscriptionsStore';
  import {
    webhookSubscriptionsStore,
    webhookSubscriptionFormStore,
  } from 'Store/developer/webhookSubscriptionsStore';
  import GlobalAlert from 'Components/GlobalAlert.svelte';

  export let action: string;
  export let currentWebhook: WebhookSubscription;
  let errors: string[];

  const title = 'Editing Endpoint';
  const description =
    'Find all the deals linked to this endpoint as well as the Payload URL here.';

  if (action === 'create') {
    webhookSubscriptionFormStore.reset();
  }
  if (action === 'edit') {
    webhookSubscriptionFormStore.set(currentWebhook);
  }

  const onSubmitAction = async () => {
    const deals = $webhookSubscriptionFormStore.deals.map(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (wsd: {id: any; deal_id: any; _destroy: any}) => ({
        id: wsd.id,
        deal_id: wsd.deal_id,
        _destroy: wsd._destroy,
      })
    );

    const params = {
      name: $webhookSubscriptionFormStore.name,
      enabled: $webhookSubscriptionFormStore.enabled,
      securityToken: $webhookSubscriptionFormStore.securityToken,
      url: $webhookSubscriptionFormStore.url,
      deals: deals,
    };

    if (action === 'create') {
      await webhookSubscriptionsStore.createWebhookSubscription(params);
    }
    if (action === 'edit') {
      await webhookSubscriptionsStore.updateWebhookSubscription(
        params,
        currentWebhook.id
      );
    }
    closeModal();
    await webhookSubscriptionsStore.loadWebhookEndpoints();
  };

  const getSecurityKey = async () => {
    $webhookSubscriptionFormStore.securityToken =
      await webhookSubscriptionFormStore.generateSecretKey();
  };

  const isEmpty = (str: string | string[]) => {
    return !str || str.length === 0;
  };

  const addError = (error: string) => {
    errors = [...errors, error];
  };

  const validate = (urlOnly = false): boolean => {
    errors = [];

    if (isEmpty($webhookSubscriptionFormStore.name) && !urlOnly)
      addError("Endpoint Name can't be blank");
    if (isEmpty($webhookSubscriptionFormStore.url))
      addError("Payload URL can't be blank");
    if (!$webhookSubscriptionFormStore?.url?.startsWith('https://'))
      addError("Payload URL must start with 'https://'");

    return isEmpty(errors);
  };

  const onSubmit = async () => {
    if (validate()) {
      try {
        await onSubmitAction();
      } catch (error) {
        addError(error.message);
      }
    }
  };

  export let closeModal: () => void;
</script>

<form on:submit|preventDefault={onSubmit}>
  <div class="alert-container">
    <GlobalAlert />
  </div>
  <div class="modal-header">
    <div>
      <h5 class="modal-title" id="modalLabel">{title}</h5>
      <p>{description}</p>
    </div>
    <button
      type="button"
      class="close"
      data-dismiss="modal"
      aria-label="Close"
      on:click={closeModal}
    >
      <span aria-hidden="true">&times;</span>
    </button>
  </div>
  <div class="modal-body">
    <div class="container">
      {#if errors}
        {#each errors as error}
          <div class="alert alert-danger">{error}</div>
        {/each}
      {/if}
      <div class="mb-4" data-testid="endpoint-name-input">
        <label for="endpointName"> Endpoint Name </label>
        <p>Please choose a name for the Endpoint</p>
        <input
          type="text"
          class="form-control"
          id="endpointName"
          placeholder="Your endpoint name"
          bind:value={$webhookSubscriptionFormStore.name}
        />
      </div>

      <EndpointStatus />
      <PayloadUrl />
      <TestEndpoint
        validateUrl={() => {
          return validate(true);
        }}
      />
      {#if $webhookSubscriptionFormStore.securityToken === null}
        {#await getSecurityKey()}
          Loading ...
        {:then}
          <SecretKey />
        {/await}
      {:else}
        <SecretKey />
      {/if}

      <svelte:component this={DealTable} />
    </div>
  </div>
  <div class="modal-footer">
    <button class="btn btn-primary" type="submit" data-testid="submit-button">
      Save Changes to Endpoint
    </button>
  </div>
</form>

<style>
  :global(p) {
    color: #595959;
    font-size: 0.875rem; /* 14px */
    font-weight: 400;
    line-height: 1.4285714; /* 20 / 14 */
    margin: 0;
  }

  :global(.field) {
    align-items: center;
    display: flex;
    justify-content: space-between;
  }

  .alert-container {
    z-index: 11;
    position: fixed;
    left: 0;
    right: 0;
    margin: 0.5rem;
  }
</style>
