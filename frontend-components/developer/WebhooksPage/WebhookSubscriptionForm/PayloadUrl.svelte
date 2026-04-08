<script lang="ts">
  import {webhookSubscriptionFormStore} from 'Store/developer/webhookSubscriptionsStore';
</script>

<div class="mb-3" data-testid="payload-url">
  <label for="payloadUrl" class="form-label"> Payload URL</label>
  <p class="mb-2">
    The payload URL is the URL of the server that will receive the webhook POST
    requests. DealMaker will make 6 delivery attempts at this URL for each
    webhook event. No further attempts will be made if your server does not
    respond with HTTP status code 200 OK within 6 attempts.
  </p>

  <input
    type="text"
    class="form-control"
    id="payloadUrl"
    data-testid="url-input"
    placeholder="https://untitled-ui.com"
    bind:value={$webhookSubscriptionFormStore.url}
  />
</div>
