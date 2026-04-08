<script lang="ts">
  import isMobile from 'is-mobile';
  import * as yup from 'yup';
  import type {Writable} from 'svelte/store';
  import {writable} from 'svelte/store';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import FormControl from 'Catalyst/components/FormControl/FormControl.svelte';
  import SectionNotice from 'Catalyst/components/SectionNotice/SectionNotice.svelte';
  import TextInput from 'Catalyst/components/TextInput/TextInput.svelte';
  import {validateEmail} from 'Utility/validation';
  import {sendFundingInstructions} from 'Store/payments/fundingInstructionsStore';
  import {
    completePaymentStage,
    deal,
    investor,
  } from 'Store/ibex/checkouts/investorCheckoutStore';
  import type {PaymentMethod} from 'Types/payments/paymentMethod';
  import {OfflineWire} from 'Types/payments/paymentMethod';
  import {alerts} from 'Store/globalStore';
  import {paymentInfoStore} from 'Store/ibex/checkouts/paymentInfoStore';
  import {checkoutStateStore} from 'Store/ibex/checkouts/checkoutStateStore';
  import {ThankYouPageKind} from 'Types/checkoutFlow/thankYouPage';
  import {userEmail} from 'Store/investorProfile/userEmailStore';
  import CatalystStyleOverwrite from 'Components/InvestorFlow/CatalystStyleOverwrite.svelte';

  export let paymentMethod: PaymentMethod;
  export let id: string = '';

  let errorList: Writable<Object> = writable({});

  let emailSent: boolean = false;
  let isLoading: boolean = false;
  let isValid: boolean = false;

  const notice =
    'These instructions are specific to this investment. Please don’t reuse them.';

  const validationSchema = yup.object({
    email: yup
      .string()
      .test('email', 'Please provide a valid email', email =>
        validateEmail(email)
      )
      .required('Email is required'),
  });

  const sendEmail = async (email: string): Promise<boolean> => {
    try {
      await sendFundingInstructions(
        $deal.id,
        $investor.id,
        paymentMethod,
        email
      );
      emailSent = true;
      return true;
    } catch (error) {
      alerts.add('danger', error.message, true, true);
      return false;
    }
  };

  const handlePaymentCompletion = async () => {
    if (paymentMethod === OfflineWire) {
      window.location.assign($paymentInfoStore.nextPageUrl);
    } else {
      checkoutStateStore.set({
        isComplete: true,
        thankYouPageKind: ThankYouPageKind.DEFAULT,
      });
    }
  };

  const onSubmit = async () => {
    try {
      isLoading = true;

      if (!emailSent) {
        const emailSentSuccessfully = await sendEmail($userEmail);
        if (!emailSentSuccessfully) {
          return;
        }
      }

      await completePaymentStage(paymentMethod.kind);
      await handlePaymentCompletion();
    } catch (error) {
      alerts.add('danger', error.message, true, true);
    } finally {
      isLoading = false;
    }
  };

  $: showMobileStyles = isMobile();
</script>

<div>
  <Form
    {id}
    validateOnBlur
    schema={validationSchema}
    bind:errorList
    bind:valid={isValid}
  >
    <FormControl forName="email" class={showMobileStyles ? 'mt-3' : ''}>
      <TextInput
        id={`${id}-email`}
        name="email"
        bind:value={$userEmail}
        invalid={$errorList['email']}
        {...showMobileStyles
          ? {label: 'Email address for wire instructions'}
          : {placeholder: 'Email address for wire instructions'}}
      />
    </FormControl>

    <div class="d-flex mt-3">
      <SectionNotice semantic="info">
        {notice}
      </SectionNotice>
    </div>

    <CatalystStyleOverwrite>
      <Button
        label="Email instructions & Submit"
        class="w-full mt-3"
        id={`${id}-submit`}
        type="submit"
        disabled={!isValid || isLoading}
        on:click={onSubmit}
      />
    </CatalystStyleOverwrite>
  </Form>
</div>
