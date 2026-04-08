<script lang="ts">
  import {webhookSubscriptionFormStore} from 'Store/developer/webhookSubscriptionsStore';

  import {EventName, sendTestEvent} from 'Utility/developer/webhooks';

  export let validateUrl: () => boolean;

  const eventNames = Object.values(EventName);

  let selectedEventName = eventNames[0];

  const testEndpoint = async () => {
    if (!validateUrl()) return;

    await sendTestEvent(
      $webhookSubscriptionFormStore.url,
      selectedEventName,
      $webhookSubscriptionFormStore.securityToken
    );
  };
</script>

<div class="mb-3" data-testid="test-endpoint">
  <div class="form-group">
    <label for="payloadUrl" class="form-label">Test Endpoint</label>
    <p class="mb-2">Please choose an event for testing.</p>
    <div class="input-group">
      <select
        data-testid="test-endpoint-select"
        class="custom-select"
        bind:value={selectedEventName}
      >
        {#each eventNames as eventName (eventName)}
          <option value={eventName}>{eventName}</option>
        {/each}
      </select>
      <div class="input-group-append">
        <button
          type="button"
          class="btn btn-outline-primary"
          data-testid="test-endpoint-btn"
          on:click={testEndpoint}
        >
          Send a test event
        </button>
      </div>
    </div>
  </div>
</div>
