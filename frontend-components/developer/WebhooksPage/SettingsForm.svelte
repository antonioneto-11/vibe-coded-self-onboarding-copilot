<script lang="ts">
  import ToggleButton from 'Components/shared/ToggleButton/ToggleButton.svelte';
  import {webhookSettingsStore} from 'Store/developer/webhookSettingsStore';
  import {debounce} from 'Utility/companies/communications/communicationsUtility';

  let errors: string[] = [];
  let enabled: boolean = $webhookSettingsStore.enabled;
  let alertsEmail: string = $webhookSettingsStore.alertsEmail;

  const validateSettings = (): string[] => {
    const errors = [];

    if (enabled && !alertsEmail) {
      errors.push("Alerts Email can't be blank");
    }

    return errors;
  };

  const onChange = async () => {
    errors = [];

    const validationErrors = validateSettings();

    if (validationErrors.length === 0) {
      try {
        await webhookSettingsStore.updateSettings({
          enabled: enabled,
          alertsEmail: alertsEmail,
        });
      } catch (error) {
        const messages = error.message;
        if (Array.isArray(messages)) {
          errors = messages;
        } else {
          errors = [messages];
        }
      }
    } else {
      errors = validationErrors;
    }
  };
</script>

{#if errors.length !== 0}
  {#each errors as error}
    <div class="alert alert-danger">{error}</div>
  {/each}
{/if}

<div class="row">
  <div class="col">
    <div class="field mb-2 mt-2">
      <div>
        <div id="settingsStatus">
          <label for="settingsStatus"> Enable Webhooks </label>
          <p class="text-neutral">
            <small>
              Toggle the switch on to enable webhooks & the following
              functionality
            </small>
          </p>
        </div>
      </div>
      <ToggleButton
        activeLabel="On"
        inactiveLabel="Off"
        defaultValue={enabled}
        on:toggle={e => {
          enabled = e.detail.value;
          onChange();
        }}
      />
    </div>
  </div>
</div>

<div class="row mb-2">
  <div class="col">
    <label class="m-0 font-weight-bold" for="webhook_subscription_email">
      Alerts Email
    </label>
    <p class="mb-1">
      <small class="text-neutral">
        This email will be sent error notifications if the Payload URL does not
        respond
        <code class="text-info"> 200 OK </code>
        to webhook
        <code class="text-info"> POST </code>
        requests.
      </small>
    </p>
    <input
      id="webhook_subscription_email"
      class="form-control"
      placeholder="admin@dealmaker.tech"
      type="email"
      name="alertsEmail"
      bind:value={alertsEmail}
      on:change={debounce(onChange, 250)}
    />
  </div>
</div>
