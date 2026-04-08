<script lang="ts">
  import {onMount} from 'svelte';
  import AuthenticatorApp from 'Components/session/MFA/Authentication/AuthenticatorApp.svelte';
  import SMSComponent from 'Components/session/MFA/Authentication/SMSComponent.svelte';
  import {Channel} from 'Types/session/mfaStore';
  import {verificationCode} from 'Store/session/MFA/authenticationStore';
  import {
    verificationResource,
    verifyCode,
  } from 'Store/session/MFA/verificationStore';
  import {alertStore} from 'Store/LocalAlertStore';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';

  let currentChannel: string = Channel.AUTHENTICATOR;
  let switchButtonText: string = 'Use SMS verification';
  let isValid: boolean = false;
  let showSwitchButton: boolean = false;
  let loading: boolean = false;

  const handleSwitchChannel = (): void => {
    if (currentChannel === Channel.SMS && $verificationResource.totpEnabled) {
      currentChannel = 'totp';
      switchButtonText = 'Use SMS verification';
    } else {
      currentChannel = 'sms';
      switchButtonText = 'Use Authenticator';
    }
  };

  const onSubmit = async (): Promise<void> => {
    loading = true;
    const response = await verifyCode($verificationCode, currentChannel);

    if (!response) {
      loading = false;
    }

    setTimeout((): void => {
      alertStore.clear();
    }, 30000);
  };

  $: if (
    $verificationResource?.smsEnabled &&
    $verificationResource?.totpEnabled
  ) {
    showSwitchButton = true;
  } else {
    showSwitchButton = false;
  }

  onMount((): void => {
    if (
      $verificationResource?.smsEnabled &&
      !$verificationResource?.totpEnabled
    ) {
      currentChannel = Channel.SMS;
    }
  });
</script>

<div
  class="verification-container design-system-font"
  data-testId="verification-component"
>
  {#if currentChannel === Channel.SMS}
    <SMSComponent bind:isValid />
  {:else}
    <AuthenticatorApp bind:isValid />
  {/if}

  <div class={`component-footer ${showSwitchButton ? '' : 'left'}`}>
    {#if showSwitchButton}
      <span
        class="span-button"
        use:accessibilityClick={() => handleSwitchChannel()}
        data-testId="switch-button"
      >
        {switchButtonText}
      </span>
    {/if}

    <button
      class="btn btn-primary btn-sm"
      disabled={!isValid || loading}
      data-testId="submit-button"
      on:click={onSubmit}
    >
      Next
    </button>
  </div>
</div>

<style>
  .design-system-font {
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.25rem;
  }

  .verification-container {
    display: flex;
    flex-direction: column;
    max-width: 32.75rem;
    border-radius: 1rem;
    border: 1px solid #eaecf0;
    padding: 2rem;
    align-items: center;
    justify-content: center;
  }

  .component-footer {
    display: flex;
    padding-top: 1.5rem;
    justify-content: space-between;
    align-items: center;
    align-self: stretch;

    &.left {
      justify-content: flex-end;
    }
  }

  :global(.span-button) {
    color: #257a73;
    cursor: pointer;
  }
</style>
