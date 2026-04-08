<script lang="ts">
  import {onMount} from 'svelte';
  import {currentSignInPage as currentSignInPageStore} from 'Store/session/existingLoginStore';
  import {loading} from 'Store/loadingStore';
  import {currentSignInPage as currentSignInPageEmbeddedStore} from 'Store/session/embedded/existingLoginStore';
  import {SignInPages, verificationPages} from 'Utility/session/existingLogin';
  import {Channel} from 'Store/session/otpVerificationStore';
  import {handleOtpCreation} from 'Utility/session/tokenVerification';
  import LoadingSpinner from 'Components/ui/LoadingSpinner.svelte';
  import LocalAlert from 'Components/Common/LocalAlert.svelte';
  import ExistingSignIn from 'Components/session/ExistingSignIn.svelte';
  import PhoneTokenGeneration from 'Components/session/phone/PhoneTokenGeneration.svelte';
  import Verification from 'Components/session/otp/Verification.svelte';
  import {embeddedWebComponent} from 'Store/embedded/embeddedFlowStore';
  import type {UserDetails} from 'Types/session/userDetails';
  import authManager from 'Utility/authManager';

  export let userDetails: UserDetails;
  export let isEmbeddedCheckout: boolean;

  $: currentSignInPage = $embeddedWebComponent
    ? currentSignInPageEmbeddedStore
    : currentSignInPageStore;

  const signInOptions = {
    [SignInPages.LOADING]: LoadingSpinner,
    [SignInPages.EXISTING_SIGN_IN]: ExistingSignIn,
    [SignInPages.PHONE_TOKEN_GENERATION]: PhoneTokenGeneration,
    [SignInPages.PHONE_TOKEN_VERIFICATION]: Verification,
    [SignInPages.EMAIL_TOKEN_VERIFICATION]: Verification,
  };

  const props = {
    [SignInPages.LOADING]: {},
    [SignInPages.EXISTING_SIGN_IN]: {
      userDetails,
      isEmbeddedCheckout,
    },
    [SignInPages.PHONE_TOKEN_GENERATION]: {userDetails},
    [SignInPages.PHONE_TOKEN_VERIFICATION]: {userDetails},
    [SignInPages.EMAIL_TOKEN_VERIFICATION]: {userDetails},
  };

  onMount(async () => {
    // If the user previously logged in using social login and has an active access token, skip OTP generation
    if (authManager.isAccessTokenActive()) {
      return;
    }
    //Do not generate OTP if guest user is true on token. They are automatically logged in using token. AuthenticationFlow.svelte handles this and binds the issued token.
    if (userDetails?.guest && userDetails?.newInvestor) return;

    const verificationChannel: Channel = userDetails?.validPhone
      ? Channel.SMS
      : Channel.EMAIL;

    // This automatically generate OTP using Phone if valid if not uses email as default.
    await handleOtpCreation(
      userDetails,
      verificationChannel,
      verificationPages[verificationChannel]
    );
  });
</script>

<div class="flex justify-center" data-testid="otp-signin-wrapper">
  <div>
    <div class="alert-container">
      <LocalAlert maxWidth="425.6px" marginBottom="1rem" />
    </div>

    <svelte:component
      this={signInOptions[$currentSignInPage]}
      {...props[$currentSignInPage]}
    />
  </div>

  <div class="loading" class:d-flex={$loading} data-testid="otp-loading">
    <LoadingSpinner addMargin={false} />
  </div>
</div>

<style lang="postcss">
  .loading {
    height: 100%;
    width: 100%;
    display: none;
    align-items: center;
    justify-content: center;
    position: fixed;
    background-color: white;
    opacity: 0.9;
    top: 0;
  }
</style>
