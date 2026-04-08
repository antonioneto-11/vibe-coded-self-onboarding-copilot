<script lang="ts">
  import ToggleButton from 'Components/shared/ToggleButton/ToggleButton.svelte';
  import {webhookSubscriptionFormStore} from 'Store/developer/webhookSubscriptionsStore';
</script>

<div class="mb-4" data-testid="endpoint-status">
  <div class="field">
    <div id="endpointStatus" data-testid="endpoint-status-label">
      <label for="endpointStatus"> Endpoint Status </label>
      <p>Toggle the switch on to activate or disable this specific endpoint</p>
    </div>
    <ToggleButton
      activeLabel="Active"
      inactiveLabel="Disabled"
      defaultValue={$webhookSubscriptionFormStore?.enabled}
      on:toggle={e => {
        $webhookSubscriptionFormStore.enabled = e.detail.value;
      }}
    />
  </div>
</div>
