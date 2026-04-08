<script lang="ts">
  import isMobile from 'is-mobile';
  import {newStyleConfig} from 'Catalyst/components/ThemeContext';

  import type {UserDetails} from 'Types/session/userDetails';

  import {Channel} from 'Store/session/otpVerificationStore';
  import {campaignId, reservationId} from 'Store/ttwStore';
  import {EmbeddedFlowState, viewState} from 'Store/InvestorFlowStore';
  import {embeddedSessionId} from 'Store/embedded/embeddedFlowStore';
  import {inIframe} from 'Store/iframeStore';
  import {pagePush} from 'Store/session/existingLoginStore';
  import {reservationSteps as step} from 'Store/ttwStore';

  import {handleOtpCreation} from 'Utility/session/tokenVerification';
  import {maskEmail} from 'Utility/maskEmail';
  import {ReservationSteps} from 'Utility/ttw/reservationUtility';
  import {returnToLink} from 'Utility/session/returnToLink';
  import {SignInPages} from 'Utility/session/existingLogin';

  import BrandedPanel from 'Catalyst/components/BrandedPanel/BrandedPanel.svelte';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import CatalystApp from 'Catalyst/components/CatalystApp/CatalystApp.svelte';
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import SocialLogin from 'Components/SocialLogin/SocialLogin.svelte';

  export let userDetails: UserDetails;
  export let isEmbeddedCheckout: boolean;

  const url = new URL(userDetails.signInUrl);

  const submitEmailGeneration = async () => {
    await handleOtpCreation(
      userDetails,
      Channel.EMAIL,
      SignInPages.EMAIL_TOKEN_VERIFICATION
    );
  };

  const onClickPhoneAction = (): void => {
    if (userDetails.validPhone) {
      $pagePush(SignInPages.PHONE_TOKEN_GENERATION);
    } else {
      return;
    }
  };

  const handleStartAgain = () => {
    if (isEmbeddedCheckout) {
      if ($reservationId && $campaignId) {
        step.set(ReservationSteps.CONTACT_INFORMATION);
        return;
      }
      viewState.set(EmbeddedFlowState.PRODUCT_PAGE);
      return;
    }

    returnToLink($inIframe && !!window.top, userDetails.invitationUrl);
  };

  const onSignIn = () => {
    url.searchParams.set('token', userDetails.token);
    location.assign(url);
  };

  $: catalystConfig = isMobile() ? newStyleConfig : undefined;
</script>

<CatalystApp {catalystConfig}>
  <div class="flex justify-center py-20">
    <BrandedPanel showPoweredByDealmaker={false}>
      <p
        slot="header"
        class="text-xl text-[--palettes-neutral-750]"
        data-testid="sign-in-heading"
      >
        Sign in to your account
      </p>
      <div class="text-center">
        {#if !$inIframe && !isEmbeddedCheckout}
          <div data-testid="sign-in-social-section">
            <SocialLogin
              hostURL={url.origin}
              on:submit={onSignIn}
              isEmbedded={false}
              experimentUniqueId={$embeddedSessionId}
            />
          </div>
          <div class="text-center py-6">OR</div>
        {/if}

        <div class="auth-delivery-options grid gap-6">
          {#if userDetails.phoneLast4}
            <Button
              style="outlined"
              semantic="brand"
              class="flex items-center gap-2 py-3 !h-auto rounded-2xl w-full text-left justify-start"
              on:click={onClickPhoneAction}
              disabled={!userDetails.validPhone}
            >
              <div class="flex flex-col text-left">
                <span>Phone number verification</span>
                <span class="text-xs font-light">
                  {#if userDetails.validPhone}
                    Send code to number ending in {userDetails.phoneLast4}.
                  {:else}
                    Invalid phone number on profile. Please try another login
                    method and update your phone number.
                  {/if}
                </span>
              </div>
              <Icon name="chevron_right" size="24dp" class="ml-auto" />
            </Button>
          {/if}
          {#if userDetails.email}
            <Button
              style="outlined"
              semantic="brand"
              class="flex items-center gap-2 py-3 !h-auto rounded-2xl w-full text-left justify-start"
              on:click={submitEmailGeneration}
            >
              <div class="flex flex-col text-left">
                <span>Email verification</span>
                <span class="text-xs font-light break-all">
                  Send code to {maskEmail(userDetails.email)}.</span
                >
              </div>
              <Icon name="chevron_right" size="24dp" class="ml-auto" />
            </Button>
          {/if}
          {#if !userDetails.guest && !isEmbeddedCheckout && !$inIframe}
            <Button
              style="outlined"
              semantic="brand"
              on:click={onSignIn}
              label="Account password"
              class="flex items-center gap-2 py-3 !h-auto rounded-2xl w-full text-left justify-start"
            />
          {/if}
        </div>

        <div class="mt-6">
          <Button
            style="text"
            label="Return to start again"
            size="md"
            on:click={() => handleStartAgain()}
          />
        </div>
      </div>
    </BrandedPanel>
  </div>
</CatalystApp>
