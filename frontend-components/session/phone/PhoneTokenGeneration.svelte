<script lang="ts">
  import isMobile from 'is-mobile';
  import {newStyleConfig} from 'Catalyst/components/ThemeContext';

  import type {UserDetails} from 'Types/session/userDetails';

  import {Channel} from 'Store/session/otpVerificationStore';
  import {embeddedWebComponent} from 'Store/embedded/embeddedFlowStore';
  import {pagePush} from 'Store/session/existingLoginStore';

  import {getEnvironmentVariable} from 'Utility/document';
  import {handleOtpCreation} from 'Utility/session/tokenVerification';
  import {SignInPages, verificationPages} from 'Utility/session/existingLogin';

  import BrandedPanel from 'Catalyst/components/BrandedPanel/BrandedPanel.svelte';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import CatalystApp from 'Catalyst/components/CatalystApp/CatalystApp.svelte';
  import CatalystButton from 'Catalyst/components/Button/Button.svelte';
  import Radio from 'Components/ibex/checkouts/sections/Verifications/locals/answers/yes/verificationTypes/supportingDocuments/locals/Radio.svelte';

  export let userDetails: UserDetails;
  let channel: Channel = Channel.SMS;

  const handleSubmit = async () => {
    await handleOtpCreation(userDetails, channel, verificationPages[channel]);
  };
  const onCancel = () => {
    $pagePush(SignInPages.EXISTING_SIGN_IN);
  };
  const termsAndConditions = $embeddedWebComponent
    ? getEnvironmentVariable('STATIC_PAGE_TERMS_AND_CONDITIONS')
    : getEnvironmentVariable('terms_and_conditions');

  $: catalystConfig = isMobile() ? newStyleConfig : undefined;
</script>

<CatalystApp {catalystConfig}>
  <div class="flex justify-center py-20">
    <BrandedPanel showPoweredByDealmaker={false}>
      <p
        slot="header"
        class="text-xl text-[--palettes-neutral-750]"
        data-testid="phone-number-generation-heading"
      >
        Phone number verification
      </p>
      <div class="text-center">
        <p
          class="text-sm text-[--palettes-neutral-500] leading-5"
          data-testid="phone-number-generation-description"
        >
          Protect your account by authenticating with your phone number ending
          in {userDetails.phoneLast4}. We'll send you a verification code.
        </p>
      </div>

      <div class="py-4 grid gap-2" data-testid="input-area">
        <Radio
          name="channel"
          value={Channel.SMS}
          bind:group={channel}
          label="Text Message (SMS)"
        />
        <Radio
          name="channel"
          value={Channel.CALL}
          bind:group={channel}
          label="Phone Call"
        />
      </div>

      <div class="flex flex-col gap-6">
        <Button
          on:click={handleSubmit}
          label="Send Code"
          data-testid="button-phone-generation-form-submit"
        />
        <Button
          on:click={onCancel}
          label="More verification options"
          style="tonal"
          semantic="brand"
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
