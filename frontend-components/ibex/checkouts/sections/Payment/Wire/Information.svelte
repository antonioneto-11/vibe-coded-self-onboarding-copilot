<script lang="ts">
  import {onMount} from 'svelte';

  import type {WireInstructions} from 'Types/payments/fundingInstructions';
  import type {PaymentMethod} from 'Types/payments/paymentMethod';
  import {StripeWire, OfflineWire} from 'Types/payments/paymentMethod';
  import {ThankYouPageKind} from 'Types/checkoutFlow/thankYouPage';

  import {alerts} from 'Store/globalStore';
  import {deal, investor} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {userEmail} from 'Store/investorProfile/userEmailStore';
  import {
    getFundingInstructions,
    sendFundingInstructions,
  } from 'Store/payments/fundingInstructionsStore';
  import {paymentInfoStore} from 'Store/ibex/checkouts/paymentInfoStore';
  import {checkoutStateStore} from 'Store/ibex/checkouts/checkoutStateStore';
  import {completePaymentStage} from 'Store/ibex/checkouts/investorCheckoutStore';

  import Field from 'Components/ibex/checkouts/sections/Payment/Wire/Field.svelte';
  import Button from 'Components/ibex/checkouts/sections/Payment/Wire/Button.svelte';
  import PayButton from 'Components/ibex/checkouts/sections/Payment/PayButton.svelte';
  import EmailPaymentInstructions from 'Components/ibex/checkouts/sections/Payment/Wire/EmailPaymentInstructions.svelte';
  import PrintPaymentInstructions from 'Components/ibex/checkouts/sections/Payment/PrintPaymentInstructions.svelte';

  export let paymentMethod: PaymentMethod;

  let isEmailOpen: boolean = false;
  let isPrintOpen: boolean = false;
  let emailSent: boolean = false;
  let isLoading: boolean = false;

  let instructions: WireInstructions;

  onMount(async () => {
    instructions = await getFundingInstructions(
      $deal.id,
      $investor.id,
      paymentMethod
    );

    if (paymentMethod === StripeWire) {
      paymentInfoStore.setupPaymentIntent('express_wire');
    }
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

    if (paymentMethod === OfflineWire) {
      window.location.assign($paymentInfoStore.nextPageUrl);
    } else {
      checkoutStateStore.set({
        isComplete: true,
        thankYouPageKind: ThankYouPageKind.DEFAULT,
      });
    }
  };
</script>

<div class="column information-container" data-testid="bank-info">
  <div>
    <div class="col-md-12 pl-0 pr-0">
      <Field
        name="amount"
        label="Amount"
        value={$paymentInfoStore.balance}
        currency={$paymentInfoStore.currency}
      />
    </div>

    <div class="col-md-12 pl-0 pr-0">
      <Field
        name="beneficiaryName"
        label="Beneficiary Name"
        value={instructions?.beneficiaryName}
      />
    </div>

    <div class="col-md-12 pl-0 pr-0">
      <Field
        name="beneficiaryAddress"
        label="Beneficiary Address"
        value={instructions?.beneficiaryAddress}
      />
    </div>

    <div class="col-md-12 pl-0 pr-0">
      <Field name="bankName" label="Bank Name" value={instructions?.bankName} />
    </div>

    <div class="col-md-12 pl-0 pr-0">
      <Field
        name="bankAddress"
        label="Bank Address"
        value={instructions?.bankAddress}
      />
    </div>

    <div class="col-md-12 pl-0 pr-0">
      <Field
        name="accountNumber"
        label="Account No."
        value={instructions?.accountNumber}
      />
    </div>

    <div class="col-md-12 pl-0 pr-0">
      <Field
        name="bankRoutingNumber"
        label="Routing Number."
        value={instructions?.abaRouting}
      />
    </div>

    <div class="col-md-12 pl-0 pr-0 last-field">
      <Field
        name="bankSwiftCode"
        label="SWIFT Code/IBAN"
        value={instructions?.swiftCode}
      />
    </div>
  </div>

  <div class="footer-spacer">
    <div>
      <div
        class="col-md-12 pl-0 pr-0 button-container"
        data-testid="email-instructions"
      >
        <Button
          testId="wire-email-instructions-button"
          buttonName="Email instructions"
          onClick={() => setEmailModalOpen(true)}
        />
      </div>

      <div
        class="col-md-12 pl-0 pr-0 button-container"
        data-testid="print-instructions"
      >
        <Button
          testId="wire-download-instructions-button"
          buttonName="Download instructions as PDF"
          onClick={() => setPrintModalOpen(true)}
        />
      </div>
    </div>

    <div class="col-md-12 pl-0 pr-0" data-testid="continue-submit">
      <PayButton buttonName="Continue & Submit" handlePayment={submit} />
    </div>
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

  .last-field {
    padding-bottom: 0.6rem;
  }

  .footer-spacer > * + * {
    margin-top: 1.25rem !important; /* 20px */
  }
</style>
