<script lang="ts">
  import {getContext, onMount} from 'svelte';
  import type {CssColor} from 'Catalyst/utility/theme';
  import type {Writable} from 'svelte/store';
  import {generatePalette} from 'Catalyst/utility/theme';
  import {PaymentMethodKind} from 'Types/payments/paymentMethod';
  import {ThankYouPageKind} from 'Types/checkoutFlow/thankYouPage';
  import {paymentInfoStore} from 'Store/ibex/checkouts/paymentInfoStore';
  import {mappedSections, SectionsId} from 'Store/ibex/checkouts/sectionsStore';
  import {checkoutStateStore} from 'Store/ibex/checkouts/checkoutStateStore';
  import {DEFAULT_COLOR, whiteLabeling} from 'Store/WhiteLabelStore';
  import type {PaymentIntent} from 'Store/ibex/checkouts/paymentInfoStore';
  import type {BrandColor, Background} from 'Catalyst/utility/theme';
  import {
    investor,
    completePaymentStage,
    onCloseState,
  } from 'Store/ibex/checkouts/investorCheckoutStore';
  import {getStripeClient} from 'Utility/stripe';
  import {dispatchFundedEvent} from 'Utility/ibex/checkouts/gtmEvents';
  import waitForAml from 'Utility/checkoutFlow/documentUpload/waitForAml';
  import LoadingSpinner from 'Ui/LoadingSpinner.svelte';
  import SlideWrapper from 'Components/Common/Transitions/SlideWrapper.svelte';
  import PayButton from 'Components/ibex/checkouts/sections/Payment/PayButton.svelte';
  import {deal} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {
    baseInputVariantsSize40dpBaseHeight,
    baseInputVariantsSize56dpBasePx,
    baseInputVariantsSize56dpLabelTypography,
    baseInputVariantsSize56dpBaseHeight,
    baseInputSlotsBaseBorderRadius,
    baseInputSlotsBasePx,
    baseInputSlotsLabelFontWeight,
    baseInputSlotsInputValueFontWeight,
    baseInputSlotsPlaceholderFontWeight,
    baseInputVariantsStateFocusBaseOutlineWidth,
    baseInputVariantsStateFocusBaseOutlineOffset,
    baseInputVariantsSize56dpLabelFontWeight,
  } from 'Catalyst/tokens/output/base-input/base-input';
  import type {CatalystConfig} from 'Catalyst/components/ThemeContext';

  export let address = null;
  export let paymentMethodType: PaymentMethodKind;

  let paymentIntent: PaymentIntent;
  let showSpinner: boolean = false;
  let formLoaded: boolean = false;
  let disableSubmitButton: boolean = false;
  let error: string = null;
  let parentPath: string = window.location.href;

  let stripe = null;
  let elements = null;

  const onFinish: Function = getContext<Function>('onFinishCheckout');
  const paymentElementId: string = paymentMethodType + '-element';
  const paymentElementSlot = `<slot name="${paymentElementId}" data-testid="slot-${paymentElementId}"><div id="${paymentElementId}" data-testid="div-${paymentElementId}"></div></slot>`;

  const brandColors = getContext<Writable<BrandColor[]>>('brandColors');
  const backgroundColor = getContext<Writable<Background>>('backgroundColor');

  $: catalystConfig = getContext<Writable<CatalystConfig>>('catalystConfig');

  const embedPaymentElement = async () => {
    showSpinner = true;
    try {
      paymentIntent =
        await paymentInfoStore.setupPaymentIntent(paymentMethodType);
    } catch (error) {
      if (error.message === 'Forbidden') {
        showSpinner = false;
        formLoaded = true;
        return;
      }
      throw error;
    }

    stripe = getStripeClient();

    const brandColorFromContext = $brandColors?.find(
      color => color.key === 'brand-color'
    )?.value;
    const brandColorFromWhiteLabeling =
      $whiteLabeling.primary_color as CssColor;
    const brandColor =
      brandColorFromContext || brandColorFromWhiteLabeling || DEFAULT_COLOR;

    const theme = generatePalette(
      [{key: 'brand-color', value: brandColor}],
      $backgroundColor || 'light'
    );

    const appearance56dpFilled = {
      variables: {
        colorPrimary: brandColor,
        fontFamily: 'Inter',
        colorBackground: theme['--palettes-neutral-25'],
        colorText: theme['--palettes-neutral-700'],
      },
      rules: {
        '.Input': {
          padding: `0 ${baseInputVariantsSize56dpBasePx}`,
          backgroundColor: theme['--palettes-neutral-25'],
          borderRadius: baseInputSlotsBaseBorderRadius,
          boxShadow: 'none',
          border: 'none',
          color: theme['--palettes-neutral-700'],
          fontWeight: baseInputSlotsInputValueFontWeight,
          fontSize: '1rem',
          lineHeight: baseInputVariantsSize56dpBaseHeight,
        },
        '.Input:focus': {
          border: 'none',
          boxShadow: 'none',
          outline: `solid ${baseInputVariantsStateFocusBaseOutlineWidth} ${theme['--palettes-brand-color-250']}`,
          outlineOffset: baseInputVariantsStateFocusBaseOutlineOffset,
        },
        '.Input:hover': {
          backgroundColor: theme['--palettes-brand-color-50'],
        },
        '.Input::placeholder': {
          color: theme['--palettes-neutral-400'],
          fontWeight: baseInputSlotsPlaceholderFontWeight,
          fontSize: '1rem',
        },
        '.Input--invalid': {
          border: 'none',
          boxShadow: 'none',
          backgroundColor: theme['--palettes-error-25'],
          color: theme['--palettes-error-600'],
          placeholderColor: theme['--palettes-error-400'],
          outline: `solid ${baseInputVariantsStateFocusBaseOutlineWidth} ${theme['--palettes-error-500']}`,
          outlineOffset: baseInputVariantsStateFocusBaseOutlineOffset,
        },
        '.Input--invalid:hover': {
          backgroundColor: theme['--palettes-error-50'],
        },
        '.Input--invalid:focus': {
          outline: `solid ${baseInputVariantsStateFocusBaseOutlineWidth} ${theme['--palettes-error-500']}`,
          outlineOffset: baseInputVariantsStateFocusBaseOutlineOffset,
        },
        '.Label': {
          color: theme['--palettes-neutral-600'],
          font: baseInputVariantsSize56dpLabelTypography,
          fontWeight: baseInputVariantsSize56dpLabelFontWeight,
          fontSize: '0.875rem',
          lineHeight: '1.25rem',
          marginBottom: '0.25rem',
        },
        '.Label--focused': {
          color: theme['--palettes-brand-color-400'],
        },
        '.Label--invalid': {
          color: theme['--palettes-error-500'],
        },
        '.Error': {
          color: theme['--palettes-error-600'],
          fontWeight: baseInputVariantsSize56dpLabelFontWeight,
          fontSize: '0.75rem',
          lineHeight: '1rem',
          marginTop: '0.25rem',
        },
      },
    };

    const appearance40dpDefault = {
      variables: {
        colorPrimary: brandColor,
        fontFamily: 'Inter',
        colorBackground: theme['--palettes-neutral-0'],
        colorText: theme['--palettes-neutral-700'],
      },
      rules: {
        '.Input': {
          padding: `0 ${baseInputSlotsBasePx}`,
          backgroundColor: theme['--palettes-neutral-0'],
          borderRadius: baseInputSlotsBaseBorderRadius,
          boxShadow: 'none',
          border: `1px solid ${theme['--palettes-neutral-150']}`,
          color: theme['--palettes-neutral-700'],
          fontWeight: baseInputSlotsInputValueFontWeight,
          fontSize: '0.875rem',
          lineHeight: baseInputVariantsSize40dpBaseHeight,
        },
        '.Input:focus': {
          border: 'none',
          boxShadow: 'none',
          outline: `solid ${baseInputVariantsStateFocusBaseOutlineWidth} ${theme['--palettes-brand-color-250']}`,
          outlineOffset: baseInputVariantsStateFocusBaseOutlineOffset,
        },
        '.Input:hover': {
          backgroundColor: theme['--palettes-brand-color-25'],
        },
        '.Input::placeholder': {
          color: theme['--palettes-neutral-400'],
          fontSize: '0.875rem',
          fontWeight: baseInputSlotsPlaceholderFontWeight,
        },
        '.Input--invalid': {
          border: 'none',
          boxShadow: 'none',
          backgroundColor: theme['--palettes-error-25'],
          color: theme['--palettes-error-600'],
          placeholderColor: theme['--palettes-error-400'],
          outline: `solid ${baseInputVariantsStateFocusBaseOutlineWidth} ${theme['--palettes-error-500']}`,
          outlineOffset: baseInputVariantsStateFocusBaseOutlineOffset,
        },
        '.Input--invalid:hover': {
          backgroundColor: theme['--palettes-error-50'],
        },
        '.Input--invalid:focus': {
          outline: `solid ${baseInputVariantsStateFocusBaseOutlineWidth} ${theme['--palettes-error-500']}`,
          outlineOffset: baseInputVariantsStateFocusBaseOutlineOffset,
        },
        '.Label': {
          color: theme['--palettes-neutral-600'],
          fontWeight: baseInputSlotsLabelFontWeight,
          fontSize: '0.875rem',
          lineHeight: '1.25rem',
          marginBottom: '0.25rem',
        },
        '.Label--focused': {
          color: theme['--palettes-brand-color-400'],
        },
        '.Label--invalid': {
          color: theme['--palettes-error-500'],
        },
        '.Error': {
          color: theme['--palettes-error-600'],
          fontWeight: baseInputSlotsLabelFontWeight,
          fontSize: '0.75rem',
          lineHeight: '1rem',
          marginTop: '0.25rem',
        },
      },
    };

    const appearance =
      $catalystConfig?.defaultVariants?.size === '56dp'
        ? appearance56dpFilled
        : appearance40dpDefault;

    elements = stripe.elements({
      disallowedCardBrands: ['american_express'],
      clientSecret: paymentIntent.clientSecret,
      appearance: appearance,
      fonts: [
        {
          cssSrc:
            'https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap',
        },
      ],
    });

    const paymentElement = elements.create('payment', {
      layout: {
        type: 'tabs',
        defaultCollapsed: false,
      },
      fields: {
        billingDetails: {
          name: 'never',
          email: 'never',
        },
      },
      defaultValues: {
        billingDetails: {
          address: address,
        },
      },
    });

    paymentElement.on('loaderstart', () => {
      showSpinner = false;
    });
    paymentElement.on('ready', () => {
      formLoaded = true;
    });

    paymentElement.mount('#' + paymentElementId);
  };

  /**
   * Request the parent window's URL to maintain proper context
   * This is sent to the parent window which will respond with its current URL
   */
  window.parent.postMessage('getParentUrl', '*');

  /**
   * Handles parent window's response with its URL. Origin is validated so only
   * the same-origin parent can set parentPath (e.g. for return_url). CWE-20.
   */
  function handleParentUrlMessage(event) {
    if (event.origin !== window.location.origin) return;
    if (event.data?.parentUrl) {
      parentPath = event.data.parentUrl;
    }
  }
  window.addEventListener('message', handleParentUrlMessage);

  const submit = async () => {
    disableSubmitButton = true;
    const payload = {
      elements,
      redirect: 'if_required',
      confirmParams: {
        payment_method_data: {
          billing_details: {
            address: address,
            email: $investor.user.email,
            name: $investor.name,
          },
        },
      },
    };

    if (paymentMethodType === PaymentMethodKind.CRYPTO) {
      payload.confirmParams['return_url'] = parentPath;
    }

    const result = await stripe.confirmPayment(payload);

    if (result.error) {
      error = result.error.message;
    } else {
      const section = $mappedSections[SectionsId.STAGE_PAYMENT];
      dispatchFundedEvent();
      await completePaymentStage(paymentMethodType);

      /* presence of onFinish indicates that the payment is not rendered in
         legacy so we wait for AML processing */
      if (onFinish && (await waitForAml())) {
        onFinish();
      } else {
        checkoutStateStore.set({
          isComplete: true,
          thankYouPageKind: ThankYouPageKind.PULL_PAYMENT_METHOD,
        });
      }

      onCloseState(section);
    }

    disableSubmitButton = false;
  };

  const buttonName =
    paymentMethodType === PaymentMethodKind.CRYPTO
      ? $deal?.setting?.payment_button_crypto
      : $deal?.setting?.payment_button;

  onMount(() => {
    embedPaymentElement();
  });
</script>

<SlideWrapper>
  <div class="payment-section" data-testid="payment-element-intent">
    {#if showSpinner}
      <div class="spinner-container">
        <LoadingSpinner />
      </div>
    {/if}
    <div
      class="payment-element-wrapper"
      class:payment-element-loaded={formLoaded}
    >
      {@html paymentElementSlot}
    </div>
    {#if formLoaded}
      <div class="buttonContainer" data-testid="pay-submit-button">
        <slot name="note" />
        <PayButton
          disabled={disableSubmitButton}
          {buttonName}
          handlePayment={submit}
        />
      </div>
      {#if error}
        <p class="mt-3 mb-0 text-danger">{error}</p>
      {/if}
    {/if}
  </div>
</SlideWrapper>

<style>
  .spinner-container {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .payment-section {
    padding: 1.5rem;
    border-bottom: solid 1px #eaecf0;
    min-height: 10rem;
  }
  .payment-element-wrapper {
    padding: 1rem 0.5rem;
    margin: -1rem -0.5rem;
    border-radius: 0.25rem;
  }

  .buttonContainer > :global(*) + :global(*) {
    margin-top: 1.5rem !important; /* 24px */
  }
</style>
