<script lang="ts">
  import {onMount} from 'svelte';
  import Spinner from 'Components/Common/Spinner.svelte';
  import Setup from 'Components/session/MFA/Setup.svelte';
  import TwoFactorAuthentication from 'Components/session/MFA/TwoFactorAuthentication.svelte';
  import AuthenticatorAppModal from 'Components/session/MFA/AuthenticatorAppModal.svelte';
  import SmsVerificationModal from 'Components/session/MFA/sms/SmsVerificationModal.svelte';
  import type {User} from 'Store/engage/issuer/CompanyStore';
  import {setContent} from 'Store/session/MFA/setupStore';
  import {
    setAuthenticationActions,
    setInitialChannelStore,
  } from 'Store/session/MFA/authenticationStore';

  export let currentUser: User;

  const authenticationActions = {
    sms: SmsVerificationModal,
    totp: AuthenticatorAppModal,
  };

  onMount(() => {
    setAuthenticationActions(authenticationActions);
    setInitialChannelStore();
  });
</script>

<div class="container" data-testid="security-component">
  <h4 class="security-title">Security</h4>
  {#await setContent(currentUser)}
    <div class="loading" data-testid="iframe-loading">
      <Spinner />
    </div>
  {:then}
    <Setup />
    {#if !currentUser.guest_enabled}
      <TwoFactorAuthentication />
    {/if}
  {/await}
</div>

<style lang="scss">
  .security-title {
    color: #667085;
    font-size: 1rem;
    font-style: normal;
    font-weight: 600;
    line-height: 1.5rem;
  }
</style>
