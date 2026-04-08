<script lang="ts">
  import {onMount} from 'svelte';
  import Common from 'Components/session/MFA/Authentication/Common.svelte';
  import {
    sendVerificationCode,
    verificationResource,
  } from 'Store/session/MFA/verificationStore';
  import {alertStore} from 'Store/LocalAlertStore';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';

  export let isValid: boolean = false;
  let loading: boolean = false;
  let codeSent: boolean = false;
  const timeout: number = 60000;

  const setCodeSent = (): void => {
    codeSent = true;
    setTimeout(() => {
      codeSent = false;
      alertStore.clear();
    }, timeout);
  };

  const handleResendCode = async (): Promise<void> => {
    if (loading) return;
    loading = true;
    await sendVerificationCode();
    codeSent = true;
    loading = false;

    setCodeSent();
  };

  onMount((): void => {
    sendVerificationCode();
    setCodeSent();
  });
</script>

<Common bind:isValid name="sms">
  <div slot="body-message">
    <p>
      Enter the 6-digit verification code sent to {$verificationResource.phone}
    </p>
  </div>

  <div
    slot="resend-code"
    class="span-button design-system-font pt-2"
    data-testId="resend-code"
  >
    {#if codeSent}
      <span> Code sent </span>
    {:else}
      <span use:accessibilityClick={handleResendCode}> Resend code </span>
    {/if}
  </div>
</Common>
