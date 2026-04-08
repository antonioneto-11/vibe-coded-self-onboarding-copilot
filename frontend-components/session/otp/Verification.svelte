<script lang="ts">
  import isMobile from 'is-mobile';
  import {newStyleConfig} from 'Catalyst/components/ThemeContext';

  import type {UserDetails} from 'Types/session/userDetails';

  import {alertStore} from 'Store/LocalAlertStore';
  import {Channel, otpVerification} from 'Store/session/otpVerificationStore';
  import {embeddedWebComponent} from 'Store/embedded/embeddedFlowStore';
  import {inIframe} from 'Store/iframeStore';
  import {loading} from 'Store/loadingStore';
  import {pagePush} from 'Store/session/existingLoginStore';

  import {addParamsToUrl, redirectWindow} from 'Utility/url';
  import {getEnvironmentVariable} from 'Utility/document';
  import {
    handleOtpCreation,
    verifyOtpByToken,
    verifyOtpByTokenEmbedded,
  } from 'Utility/session/tokenVerification';
  import {maskEmail} from 'Utility/maskEmail';
  import {SignInPages, verificationPages} from 'Utility/session/existingLogin';

  import BrandedPanel from 'Catalyst/components/BrandedPanel/BrandedPanel.svelte';
  import BaseInput from 'Catalyst/components/BaseInput/BaseInput.svelte';
  import CatalystApp from 'Catalyst/components/CatalystApp/CatalystApp.svelte';
  import CatalystButton from 'Catalyst/components/Button/Button.svelte';

  export let userDetails: UserDetails;

  let code: string;
  let invalidCode: boolean = false;
  let inputContainer: HTMLElement;

  const phoneHeading = {
    heading: 'Phone number verification',
    destination: `the phone number ending in ${userDetails.phoneLast4}`,
  };
  const heading = {
    [Channel.EMAIL]: {
      heading: 'Email verification',
      destination: `${maskEmail(userDetails.email)}`,
    },
    [Channel.SMS]: phoneHeading,
    [Channel.CALL]: phoneHeading,
  };

  $: catalystConfig = isMobile() ? newStyleConfig : undefined;
  $: currentChannel = $otpVerification.channel;
  $: headerText = `Please enter the verification code sent to ${heading[currentChannel].destination}.`;
  $: if (inputContainer) {
    const inputElement = inputContainer.querySelector(
      'input'
    ) as HTMLInputElement;
    if (inputElement) {
      inputElement.focus();
    }
  }

  const handleSubmit = async () => {
    try {
      loading.set(true);
      invalidCode = false;
      alertStore.clear();

      if (!$embeddedWebComponent || $inIframe) {
        await handleSubmitStandard();
      } else {
        await handleSubmitEmbedded();
      }
    } catch (error) {
      invalidCode = true;
      alertStore.setAlert({
        type: 'danger',
        message: error.message,
      });
    } finally {
      loading.set(false);
    }
  };

  const handleSubmitEmbedded = async () => {
    const {data} = await verifyOTPToken(verifyOtpByTokenEmbedded);
    dispatchTokenGeneratedEvent(data.result);
  };

  const verifyOTPToken = async verifyOTPTokenHandler => {
    const response = await verifyOTPTokenHandler(
      userDetails.token,
      code,
      $otpVerification.channel
    );
    const {data, error} = response;
    if (!data?.success || error?.message)
      throw new Error(error?.message || 'Failed to verify OTP code');
    return response;
  };

  const dispatchTokenGeneratedEvent = accessToken => {
    const tokenGeneratedEvent = new CustomEvent('tokenGenerated', {
      detail: accessToken,
    });
    window.dispatchEvent(tokenGeneratedEvent);
  };

  const handleSubmitStandard = async () => {
    const {data} = await verifyOTPToken(verifyOtpByToken);
    const redirectUrl = redirectUrlWithParams(data.redirect_url);
    redirectWindow(redirectUrl);
  };

  const redirectUrlWithParams = redirectUrl => {
    const params: Record<string, string> = {
      tnames: userDetails.tags,
      utm_source: userDetails.utm_source,
      utm_medium: userDetails.utm_medium,
      utm_campaign: userDetails.utm_campaign,
      utm_term: userDetails.utm_term,
      utm_content: userDetails.utm_content,
      utm_custom: userDetails.utm_custom,
    };

    return addParamsToUrl(redirectUrl, params);
  };

  const switchActionAndGenerateToken = async () => {
    currentChannel =
      currentChannel === Channel.SMS ? Channel.CALL : Channel.SMS;
    generateToken();
  };

  const generateToken = async () => {
    await handleOtpCreation(
      userDetails,
      currentChannel,
      verificationPages[currentChannel]
    );
  };

  const termsAndConditions = $embeddedWebComponent
    ? getEnvironmentVariable('STATIC_PAGE_TERMS_AND_CONDITIONS')
    : getEnvironmentVariable('terms_and_conditions');

  const contraryActionToDisplay = {
    [Channel.SMS]: 'Call',
    [Channel.CALL]: 'Text',
  };

  const handleInput = () => {
    code = code.replace(/[^\d]/g, '');

    // Auto-submit when 6 digits are entered
    if (code.length === 6 && !$loading) {
      handleSubmit();
    }
  };
</script>

<CatalystApp {catalystConfig}>
  <div class="flex justify-center py-20">
    <BrandedPanel showPoweredByDealmaker={false}>
      <p slot="header" class="text-xl text-[--palettes-neutral-750]">
        {heading[currentChannel].heading}
      </p>

      <div data-testid="token-verification-heading" class="text-center mx-auto">
        <p class="text-sm text-[--palettes-neutral-500] leading-5">
          {headerText}
        </p>
        <div class="flex justify-center gap-1">
          <p class="text-sm text-[--palettes-neutral-500] leading-5">
            Didn't receive it?
          </p>

          <CatalystButton
            style="text"
            type="button"
            semantic="brand"
            class="p-0 h-auto"
            size="sm"
            data-testid="button-resend-token"
            on:click={generateToken}
            label="Resend"
          />
        </div>
      </div>

      <div class="my-4">
        <div bind:this={inputContainer}>
          <BaseInput
            placeholder="6-digit verification code"
            inputmode="numeric"
            class="w-full"
            bind:value={code}
            name="code"
            on:input={handleInput}
            on:keydown={() => (invalidCode = false)}
            invalid={invalidCode}
            inputTestId="input-code"
          />
        </div>
        {#if currentChannel === Channel.SMS || currentChannel === Channel.CALL}
          <div class="my-2 text-center">
            <p
              class="text-sm text-[--palettes-neutral-500] leading-5"
              data-testid="trouble-getting-message-question"
            >
              Trouble getting {currentChannel === Channel.SMS
                ? 'text messages?'
                : 'phone calls?'}
              <CatalystButton
                style="text"
                type="button"
                semantic="brand"
                size="sm"
                class="p-0 inline-flex h-0 text-sm"
                data-testid="trouble-getting-message-action"
                on:click={switchActionAndGenerateToken}
                label="{contraryActionToDisplay[currentChannel]} me instead"
              />
            </p>
          </div>
        {/if}
      </div>
      <div class="flex flex-col gap-6 my-4">
        <CatalystButton
          on:click={handleSubmit}
          disabled={$loading}
          data-testid="button-token-verification-form-submit"
        >
          Submit
        </CatalystButton>
        <CatalystButton
          on:click={() => $pagePush(SignInPages.EXISTING_SIGN_IN)}
          label="More verification options"
          style="tonal"
          semantic="brand"
          class="p-0 inline-flex text-sm"
          data-testid="cancel-button"
        />
      </div>

      <div class="mt-4 text-center">
        <p class="text-sm text-[--palettes-neutral-500]">
          By signing in, you accept DealMaker's
          <CatalystButton
            style="text"
            type="button"
            semantic="brand"
            class="p-0 h-auto inline-flex"
            size="sm"
            data-testid="terms-and-conditions"
            href={termsAndConditions}
            target="_blank"
            label="terms and conditions"
          />
          of use.
        </p>
      </div>
    </BrandedPanel>
  </div>
</CatalystApp>
