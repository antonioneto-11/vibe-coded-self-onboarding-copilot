<script lang="ts">
  import CopyToClipboardBox from 'Components/deals/settings/Common/CopyToClipboardBox.svelte';
  import {webhookSubscriptionFormStore} from 'Store/developer/webhookSubscriptionsStore';

  const subText =
    'Setting a webhook secret allows you to verify that POST requests sent to the payload URL are from DealMaker.' +
    'When you set a secret, DeaMaker uses it and an HMAC hexdigest to compute a hash of the webhook payload, which ' +
    "you'll receive in the X-DealMaker-Signature header in the webhook POST request.";

  const getSecurityKey = async () => {
    $webhookSubscriptionFormStore.securityToken =
      await webhookSubscriptionFormStore.generateSecretKey();
  };

  const resetSecretKey = () => {
    $webhookSubscriptionFormStore.securityToken = '';
  };
</script>

<div class="mb-4" data-testid="secret-key">
  <div data-testid="secret-key-label">
    <label for="secret-key" class="form-label"> Secret</label>
    <p>{subText}</p>
  </div>
  <div id="secret-key">
    <CopyToClipboardBox
      name="Secret Key"
      bind:value={$webhookSubscriptionFormStore.securityToken}
      placeholder="Secret header won't be sent if empty"
    />
    <button
      type="button"
      class="btn btn-link btn-sm"
      id="generate-secret"
      data-testid="generate-key"
      on:click={e => {
        e.preventDefault();
        getSecurityKey();
      }}
    >
      Generate New Secret
    </button>
    <button
      type="button"
      class="btn btn-link btn-sm"
      id="clear-secret"
      data-testid="reset-key"
      on:click={resetSecretKey}
    >
      Clear Secret
    </button>
  </div>
</div>

<style>
  #secret-key {
    margin-top: -1.5rem;
  }

  .btn-link {
    font-size: 0.7rem;
    margin-top: -2.5rem;
  }
</style>
