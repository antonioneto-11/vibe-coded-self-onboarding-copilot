<script lang="ts">
  import * as yup from 'yup';
  import type {SvelteComponent} from 'svelte';
  import type {Writable} from 'svelte/store';
  import {writable} from 'svelte/store';
  import {getGapClass} from 'Catalyst/components/ThemeContext';
  import {isValidPhoneNumber} from 'libphonenumber-js/max';
  import isMobile from 'is-mobile';

  import {embeddedWebComponent} from 'Store/embedded/embeddedFlowStore';
  import {embeddedSessionId} from 'Store/embedded/embeddedFlowStore';
  import {incentiveTierStore} from 'Store/incentiveTierStore';
  import {incentivePlans} from 'Store/deals/incentivePlan';
  import {
    personalInfo,
    deal,
    dealExperiments,
    recaptchaToken,
    recaptcha,
    postingInvestor,
    dealMakerUrl,
    collectSmsMarketingConsent,
    postInvestorMultiPart,
    showRecaptchaV3,
    apiError,
    accessLink,
    hasSubmittedPromotion,
    currentStep,
    Step,
    dealId,
    investor,
    jwtToken,
    getSocialProofingData,
  } from 'Store/InvestorFlowStore';

  import {getBrandColor} from 'Utility/whiteLabeling';
  import {shouldShowFreeShareCodes} from 'Utility/deals/incentive_tier/flags';
  import {startAmountSelectionExperiment} from 'Utility/investorFlow/investorFlowAPI';
  import {transitionToAuthentication} from 'Utility/investorFlow/transitionFunction';
  import {ukCode} from 'Utility/commons/countries/codes';
  import {validateEmail} from 'Utility/validation';

  import Button from 'Catalyst/components/Button/Button.svelte';
  import type {ButtonProps} from 'Catalyst/components/Button';
  import CatalystApp from 'Catalyst/components/CatalystApp/CatalystApp.svelte';
  import CatalystStyleOverwrite from 'Components/InvestorFlow/CatalystStyleOverwrite.svelte';
  import Checkbox from 'Catalyst/components/Checkbox/Checkbox.svelte';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import FormControl from 'Catalyst/components/FormControl/FormControl.svelte';
  import PhoneInputV2 from 'Catalyst/components/PhoneInput/PhoneInputV2.svelte';
  import RecaptchaV3 from 'Components/InvestorFlow/v2/Components/LeftContainer/RecaptchaV3.svelte';
  import SmsMarketingConsent from 'Components/ibex/checkouts/sections/ContactInformation/Common/SmsMarketingConsent.svelte';
  import SocialLogin from 'Components/SocialLogin/SocialLogin.svelte';
  import SocialProofing from 'Components/InvestorFlow/v2/Components/LeftContainer/SocialProofing.svelte';
  import TextInput from 'Catalyst/components/TextInput/TextInput.svelte';
  import Tooltip from 'Catalyst/components/Tooltip/Tooltip.svelte';

  export let headerText: string;

  const brandColor = getBrandColor();

  let displayedIntentToProceed: boolean = false;
  let errorList: Writable<Object> = writable({});
  let formContainer: HTMLElement;
  let hideEmailField = false;
  let isValid: boolean = false;
  let recaptchaInstance: SvelteComponent;

  const separateNameFields = $deal.setting.separate_name_fields;
  const requireNameFields = $deal.setting.require_name_fields;
  const phoneNumberRequired = $deal.setting.landing_page_phone_number_required;
  const enableUkOnlyRegS = $deal?.feature_flags?.enable_uk_only_reg_s;
  const initialPhoneCountry = enableUkOnlyRegS ? ukCode : undefined;

  $: displayHeaderText =
    headerText === undefined ? 'Begin your investment' : headerText;

  $: inputFields = separateNameFields
    ? [
        {
          name: 'first_name',
          placeholder: `First Name${requireNameFields ? '' : ' (optional)'}`,
          id: 'user_first_name',
          testid: 'first-name-input',
          autocomplete: 'given-name',
          errorMessage: 'First name is required',
        },
        {
          name: 'last_name',
          placeholder: `Last Name${requireNameFields ? '' : ' (optional)'}`,
          id: 'user_last_name',
          testid: 'last-name-input',
          autocomplete: 'family-name',
          errorMessage: 'Last name is required',
        },
      ]
    : [
        {
          name: 'name',
          placeholder: `Name${requireNameFields ? '' : ' (optional)'}`,
          id: 'user_name',
          testid: 'name-input',
          autocomplete: 'name',
          errorMessage: 'Name is required',
        },
      ];

  const validationSchema = yup.object().shape({
    email: yup
      .string()
      .test('email', 'Please provide a valid email', email =>
        validateEmail(email)
      )
      .required('Email is required'),
    confirmEmail: yup.string().test('confirmEmail', (email, {createError}) => {
      if (
        $dealExperiments?.displayEmailConfirmation &&
        email !== $personalInfo.email
      ) {
        return createError({message: 'Email must match'});
      }
      return true;
    }),
    first_name: yup.string().test('first_name', (value, {createError}) => {
      if (separateNameFields && requireNameFields && !value) {
        return createError({message: 'First name is required'});
      }
      return true;
    }),
    last_name: yup.string().test('last_name', (value, {createError}) => {
      if (separateNameFields && requireNameFields && !value) {
        return createError({message: 'Last name is required'});
      }
      return true;
    }),
    name: yup.string().test('name', (value, {createError}) => {
      if (!separateNameFields && requireNameFields && !value) {
        return createError({message: 'Name is required'});
      }
      return true;
    }),
    phone: yup
      .string()
      .test('phone', 'Invalid phone number', (value, {createError}) => {
        if (phoneNumberRequired && !value) {
          return createError({message: 'Phone number is required'});
        }
        return value ? isValidPhoneNumber(value) : true;
      }),
  });

  $: socialLoginEnabled = $dealExperiments?.displaySocialLogin;

  $: isRecaptchaEmpty = Boolean($recaptchaToken) || !$recaptcha.render;
  $: disableSubmitButton = !isValid || !isRecaptchaEmpty || $postingInvestor;
  $: displayEmailTooltip = $personalInfo.email.length >= 40;

  $: gapClass = getGapClass();
  $: showMobileStyles = isMobile();
  $: buttonSize = (showMobileStyles ? '56dp' : '48dp') as ButtonProps['size'];

  $: showRecaptcha =
    $recaptcha.sitekey &&
    $recaptcha.sitekey_v3 &&
    $recaptcha.render &&
    displayedIntentToProceed;

  $: {
    if ($personalInfo.email && !displayedIntentToProceed) {
      displayedIntentToProceed = true;
    }
  }
  const submitInvestor = async (
    socialLoginAttempt: boolean = false
  ): Promise<void> => {
    if (recaptchaInstance) {
      await recaptchaInstance.refreshV3();
    }

    await nextStep(socialLoginAttempt);
  };

  const waitForRecaptchaToken = async (): Promise<void> => {
    await new Promise<void>(resolve => {
      const unsubscribe = recaptchaToken.subscribe(token => {
        if (token) {
          unsubscribe();
          resolve();
        }
      });
    });
  };

  const nextStep = async (socialLoginAttempt: boolean) => {
    disableSubmitButton = true;
    const {phone} = $personalInfo;

    if (!phone && phoneNumberRequired && !socialLoginAttempt) {
      isValid = false;
    } else {
      // The recaptchaToken is set asynchronously, so we may need to wait for it to be set
      if (!isRecaptchaEmpty) {
        await waitForRecaptchaToken();
      }

      await postInvestorMultiPart({
        recaptcha_token: $recaptchaToken,
        recaptcha_invisible: $showRecaptchaV3,
      });

      if (!$apiError) {
        if (!$accessLink) {
          if (
            shouldShowFreeShareCodes(
              $deal.feature_flags,
              $hasSubmittedPromotion,
              $incentiveTierStore.items
            )
          ) {
            currentStep.set(Step.INCENTIVE_TIER);
          } else {
            await startAmountSelectionExperiment($dealId, $investor.id);
            await incentivePlans.loadInvestor($dealId, $jwtToken);
            currentStep.set(Step.INVESTMENT_AMOUNT);
          }
        } else {
          transitionToAuthentication();
        }
      }
    }
    disableSubmitButton = false;
  };

  const onSocialLoginClick = () => {
    displayedIntentToProceed = true;
  };
</script>

<CatalystApp {brandColor}>
  <Form
    id="personal-info-form"
    validateOnBlur
    schema={validationSchema}
    bind:errorList
    bind:valid={isValid}
  >
    <div
      class="text-lg font-medium leading-[1.25rem] text-[--dm-text-primary-color,var(--palettes-slate-blue-700,#344054)]"
    >
      {displayHeaderText}
    </div>

    <div class="flex flex-col" bind:this={formContainer}>
      <div
        class="flex flex-col {gapClass} {showMobileStyles ? 'mt-10' : 'mt-4'}"
        data-testid="personal-info-input-fields"
        class:hidden={hideEmailField}
      >
        <FormControl forName="email">
          <TextInput
            id="email"
            name="email"
            {...showMobileStyles ? {label: 'Email'} : {placeholder: 'Email'}}
            invalid={$errorList['email']}
            bind:value={$personalInfo.email}
            autocomplete="email"
            data-testid="email-input"
          />
          {#if displayEmailTooltip}
            <Tooltip
              label={$personalInfo.email}
              placement="top"
              data-testid="email-tooltip"
            />
          {/if}
        </FormControl>
        {#if $dealExperiments?.displayEmailConfirmation}
          <FormControl forName="confirmEmail">
            <TextInput
              id="confirmEmail"
              name="confirmEmail"
              {...showMobileStyles
                ? {label: 'Confirm Email'}
                : {placeholder: 'Confirm Email'}}
              invalid={$errorList['confirmEmail']}
              bind:value={$personalInfo.email_confirmation}
              autocomplete="email"
            />
          </FormControl>
        {/if}
        {#each inputFields as { name, placeholder, id, testid, autocomplete }}
          <FormControl forName={name}>
            <TextInput
              {id}
              {name}
              {...showMobileStyles
                ? {label: placeholder}
                : {placeholder: placeholder}}
              invalid={$errorList[name]}
              bind:value={$personalInfo[name]}
              data-testid={testid}
              {autocomplete}
            />
          </FormControl>
        {/each}
        <div>
          <FormControl forName="phone">
            <PhoneInputV2
              id="phone"
              name="phone"
              {...showMobileStyles
                ? {
                    label: `Phone number ${
                      phoneNumberRequired ? '' : '(optional)'
                    }`,
                  }
                : {
                    placeholder: `Phone number ${
                      phoneNumberRequired ? '' : '(optional)'
                    }`,
                  }}
              invalid={$errorList['phone']}
              bind:value={$personalInfo.phone}
              initialCountry={initialPhoneCountry}
            />
          </FormControl>
          {#if $collectSmsMarketingConsent}
            <SmsMarketingConsent store={personalInfo} class="mt-4 -mb-2" />
          {/if}
        </div>
      </div>

      <div class:pt-4={hideEmailField}>
        {#if showRecaptcha}
          <RecaptchaV3
            personalContainer={formContainer}
            bind:recaptchaInstance
          />
        {/if}
      </div>

      {#if !hideEmailField}
        <div class="mt-4">
          <CatalystStyleOverwrite>
            <Button
              size={buttonSize}
              class="flex-grow w-full"
              label="Continue"
              disabled={disableSubmitButton}
              on:click={() => submitInvestor(false)}
              data-testid="continue-button"
            />
          </CatalystStyleOverwrite>
        </div>
      {/if}

      {#if socialLoginEnabled}
        <div data-testid="social-login-buttons-container">
          <div
            class="text-center text-sm mt-4"
            data-testid="social-or"
            class:hidden={hideEmailField}
          >
            OR
          </div>
          <div class="mt-4">
            <SocialLogin
              hostURL={$dealMakerUrl?.origin}
              on:submit={() => {
                hideEmailField = true;
                submitInvestor(true);
              }}
              isEmbedded={$embeddedWebComponent}
              on:click={onSocialLoginClick}
              experimentUniqueId={$embeddedSessionId}
              {buttonSize}
            />
          </div>
        </div>
      {/if}

      <div
        class="text-sm font-normal text-[--dm-text-secondary-color,var(--palettes-slate-blue-625,#475467)] mt-4"
      >
        By beginning the investment process, you consent to receive
        communications via email or SMS regarding updates to this offer, and may
        unsubscribe from non-transactional emails at any time.
      </div>

      {#if $deal.feature_flags.investor_conversion_consent_confirmation && $deal.company}
        <div class="mt-4">
          <Checkbox
            label="I would like to receive news and exclusive offers from {$deal
              .company.name}. You can unsubscribe at any time."
            bind:checked={$personalInfo.promotional_marketing_consent}
          />
        </div>
      {/if}
    </div>
  </Form>
</CatalystApp>

{#if $dealExperiments?.displaySocialProofing}
  {#await getSocialProofingData() then}
    <SocialProofing />
  {/await}
{/if}
