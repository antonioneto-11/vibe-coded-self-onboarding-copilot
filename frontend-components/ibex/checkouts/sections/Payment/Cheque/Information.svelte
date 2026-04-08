<script lang="ts">
  import {onMount} from 'svelte';
  import Field from 'Components/ibex/checkouts/sections/Payment/Wire/Field.svelte';
  import PayButton from 'Components/ibex/checkouts/sections/Payment/PayButton.svelte';
  import PrintPaymentInstructions from 'Components/ibex/checkouts/sections/Payment/PrintPaymentInstructions.svelte';
  import Button from 'Components/ibex/checkouts/sections/Payment/Wire/Button.svelte';
  import EmailPaymentInstructions from 'Components/ibex/checkouts/sections/Payment/Wire/EmailPaymentInstructions.svelte';
  import {
    completePaymentStage,
    deal,
    investor,
  } from 'Store/ibex/checkouts/investorCheckoutStore';
  import {paymentInfoStore} from 'Store/ibex/checkouts/paymentInfoStore';
  import {
    getFundingInstructions,
    sendFundingInstructions,
  } from 'Store/payments/fundingInstructionsStore';
  import {userEmail} from 'Store/investorProfile/userEmailStore';
  import {alerts} from 'Store/globalStore';
  import type {ChequeInstructions} from 'Types/payments/fundingInstructions';
  import type {PaymentMethod} from 'Types/payments/paymentMethod';

  export let paymentMethod: PaymentMethod;

  let instructions: ChequeInstructions;
  let isEmailOpen: boolean = false;
  let isPrintOpen: boolean = false;
  let emailSent: boolean = false;
  let isLoading: boolean = false;

  onMount(async () => {
    instructions = await getFundingInstructions(
      $deal.id,
      $investor.id,
      paymentMethod
    );
  });

  const setEmailModalOpen = (open: boolean) => {
    isEmailOpen = open;
  };

  const setPrintModalOpen = (open: boolean) => {
    isPrintOpen = open;
  };

  const sendEmail = async (email: string) => {
    try {
      await sendFundingInstructions(
        $deal.id,
        $investor.id,
        paymentMethod,
        email
      );
    } catch (error) {
      alerts.add('danger', error.message, true, true);
    } finally {
      setEmailModalOpen(false);
      emailSent = true;
      isLoading = false;
    }
  };

  const submit = async () => {
    if (!emailSent) {
      sendEmail($userEmail);
    }

    await completePaymentStage(paymentMethod.kind);

    window.location.assign($paymentInfoStore.nextPageUrl);
  };
</script>

<div class="col-md-12 pl-0 pr-0">
  <Field
    name="companyName"
    label="Pay to the order of"
    value={$paymentInfoStore.companyName}
  />
</div>

<div class="col-md-12 pl-0 pr-0">
  <Field
    name="amount"
    label="Amount"
    value={$paymentInfoStore.balance}
    currency={$paymentInfoStore.currency}
  />
</div>

<div class="col-md-12 pl-0 pr-0 mb-1">
  <Field
    name="accountNumber"
    label="Memo"
    value={instructions?.accountNumber}
  />
  <span class="memo-text">Please include this in the check's memo line.</span>
</div>

<div class="col-md-12 pl-0 pr-0 last-field">
  <Field
    name="mailingAddress"
    label="Mailing address"
    multiline={true}
    value={instructions?.mailingAddress}
  />
</div>

<div class="footer-spacer">
  <div>
    <div
      class="col-md-12 pl-0 pr-0 button-container"
      data-testid="cheque-email-instructions"
    >
      <Button
        testId="cheque-email-instructions-button"
        buttonName="Email instructions"
        onClick={() => setEmailModalOpen(true)}
      />
    </div>

    <div
      class="col-md-12 pl-0 pr-0 button-container"
      data-testid="print-cheque-instructions"
    >
      <Button
        testId="cheque-download-instructions-button"
        buttonName="Download instructions as PDF"
        onClick={() => setPrintModalOpen(true)}
      />
    </div>
  </div>

  <div class="col-md-12 pl-0 pr-0" data-testid="cheque-continue-submit">
    <PayButton buttonName="Continue & Submit" handlePayment={submit} />
  </div>
</div>

<EmailPaymentInstructions
  {isLoading}
  {sendEmail}
  isOpen={isEmailOpen}
  email={$userEmail}
  setModalOpen={setEmailModalOpen}
/>
<PrintPaymentInstructions
  isOpen={isPrintOpen}
  setModalOpen={setPrintModalOpen}
  {instructions}
  {paymentMethod}
/>

<style>
  .button-container {
    padding-top: 0.5rem;
  }

  .memo-text {
    color: var(--gray-500, #667085);
    font-size: 0.875rem;
    font-weight: 400;
    line-height: 1.25rem;
  }

  .last-field {
    padding-bottom: 0.6rem;
  }

  .footer-spacer > * + * {
    margin-top: 1.25rem !important;
  }
</style>
