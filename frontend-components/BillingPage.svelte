<script lang="ts">
  import disabledTabs from 'Store/DealTabStore';
  import {update} from 'Utility/billing/UpdateBilling';
  import {alerts} from 'Store/globalStore';
  import EmailField from './deals/billing/EmailField.svelte';
  import {validateEmail} from 'Utility/validation';

  const errors: {[inputName: string]: string} = {};

  export let currentDeal: {invoicing_email: string; terms_of_service: boolean};
  export let termsUrl: string;

  let invoicingEmail = currentDeal.invoicing_email ?? '';
  let paymentsEmail = '';
  let termsOfService = currentDeal.terms_of_service ?? false;
  let isLoading = false;

  const onSubmit = async () => {
    isLoading = true;
    validate();

    if (!hasErrors()) {
      try {
        const data = {
          deal: {
            terms_of_service: termsOfService,
            invoicing_email: invoicingEmail,
          },
          payments_email: paymentsEmail,
        };
        const response = await update(data);

        if (response.status === 'success' && response.url) {
          disabledTabs.enableTabs();
          window.location.assign(response.url);
        }
      } catch (error) {
        alerts.add('danger', error.message);
      }
    }

    isLoading = false;
  };

  const validate = () => {
    if (!invoicingEmail.length || !validateEmail(invoicingEmail)) {
      errors['invoicingEmail'] = 'Please provide a valid email address';
    }

    if (paymentsEmail.length > 0 && !validateEmail(paymentsEmail)) {
      errors['paymentsEmail'] = 'Please provide a valid email address';
    }

    if (!termsOfService) {
      errors['termsOfService'] =
        'Please accept the terms of service to proceed';
      alerts.add('danger', 'Please accept the terms of service to proceed');
    }
  };

  const hasErrors = () => {
    if (Object.keys(errors).length > 0) return true;
    return false;
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const reset = (e: any) => {
    if (hasErrors() && errors[e.target.name]) {
      delete errors[e.target.name];
      alerts.reset();
    }
  };
</script>

<div class="container mt-5">
  <form
    class="mt-3"
    on:submit|preventDefault={onSubmit}
    on:input={reset}
    data-testid="billing-page-form"
  >
    <div class="form-group">
      <EmailField
        name="invoicingEmail"
        required={true}
        bind:value={invoicingEmail}
        error={errors.invoicingEmail}
        label="What email would you like all invoicing related matters to be sent to?"
      />
      <EmailField
        name="paymentsEmail"
        bind:value={paymentsEmail}
        error={errors.paymentsEmail}
        label="Please enter the email of the person responsible for setting up payment methods"
      />
      <div class="form-check">
        <input
          data-testid="terms-checkbox"
          type="checkbox"
          class="form-check-input"
          id="termsOfService"
          name="termsOfService"
          bind:checked={termsOfService}
          required
        />
        <label for="termsOfService" class="form-check-label"
          >Please acknowledge that you have read and agree to the <a
            href={termsUrl || 'https://www.dealmaker.tech/terms'}
            target="_blank">terms of service</a
          > in order to proceed</label
        >
      </div>
      <div class="form-group text-right">
        <button
          data-testid="submit-button"
          type="submit"
          class="btn btn-primary"
          disabled={isLoading}
        >
          Proceed
        </button>
      </div>
    </div>
  </form>
</div>

<style>
  button[disabled],
  button:disabled {
    cursor: not-allowed;
  }
</style>
