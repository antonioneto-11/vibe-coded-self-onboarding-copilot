<script lang="ts">
  import {alerts} from 'Store/globalStore';
  import {
    payoutAccount as payoutAccountStore,
    onboardingStage,
    OnboardingStage,
  } from 'Store/servePaymentsStore';

  import {update} from 'Utility/servePayments/questionnaire/payoutAccountDetails';

  import TextField from 'Components/ServePayments/Flows/Questionnaire/Stages/PayoutAccountDetails/TextField.svelte';
  import USForm from 'Components/ServePayments/Flows/Questionnaire/Stages/PayoutAccountDetails/Forms/US.svelte';
  import CAForm from 'Components/ServePayments/Flows/Questionnaire/Stages/PayoutAccountDetails/Forms/CA.svelte';
  import {
    PaymentsStepName,
    SectionName,
    launchChecklistStore,
  } from 'Components/Common/SideNavigationMenu/launchChecklist/launchChecklistStore';
  import {navLinksStore} from 'Store/navLinksStore';

  export let payoutAccountCountry: string = '';

  let isLoading = false;

  const handleSubmit = async () => {
    isLoading = true;
    validate();

    if (!hasErrors()) {
      try {
        const body = {...$payoutAccountStore.data, country};
        const response = await update(body);

        if (response.status === 'success') {
          alerts.add('success', response.message, true, true);
          onboardingStage.set(response.onboardingStage);

          updatePayoutAccountDetailsStep();
        }
      } catch (error) {
        alerts.add('danger', error.message, true, true);
      } finally {
        await navLinksStore.fetchNavLinks();
      }
    }
    isLoading = false;
  };

  const updatePayoutAccountDetailsStep = () => {
    const isPayoutAccountDetailsComplete =
      $onboardingStage !== OnboardingStage.PayoutAccountDetails;

    launchChecklistStore.updateProgress(
      SectionName.PAYMENTS,
      PaymentsStepName.ENTER_PAYOUT_ACCOUNT_INFO,
      isPayoutAccountDetailsComplete
    );
  };

  const validate = () => {
    if (
      $payoutAccountStore.data.accountNumber !==
      $payoutAccountStore.data.confirmAccountNumber
    ) {
      payoutAccountStore.setError(
        'accountNumber',
        'Account numbers do not match'
      );
    }

    if (
      $payoutAccountStore.data.routingNumber &&
      $payoutAccountStore.data.routingNumber.length < 9
    ) {
      payoutAccountStore.setError(
        'routingNumber',
        'Please enter a valid routing number'
      );
    }

    if (
      $payoutAccountStore.data.transitNumber &&
      $payoutAccountStore.data.transitNumber.length < 5
    ) {
      payoutAccountStore.setError(
        'transitNumber',
        'Please enter a valid transit number'
      );
    }

    if (
      $payoutAccountStore.data.institutionNumber &&
      $payoutAccountStore.data.institutionNumber.length < 3
    ) {
      payoutAccountStore.setError(
        'institutionNumber',
        'Please enter a valid institution number'
      );
    }
  };

  const hasErrors = () => {
    return Object.keys($payoutAccountStore.errors).length > 0;
  };

  const reset = () => {
    if (hasErrors()) {
      payoutAccountStore.reset('errors');
    }
  };

  const resetData = () => {
    payoutAccountStore.reset('data');
  };

  $: buttonText = isLoading ? 'Processing...' : 'Continue To Next Step';
  $: country = payoutAccountCountry === 'any' ? 'US' : payoutAccountCountry;
</script>

<form
  class="mt-3"
  on:submit|preventDefault={handleSubmit}
  on:input={reset}
  data-testid="form"
>
  {#if payoutAccountCountry === 'any'}
    <div class="form-group">
      <label for="country">Select country</label>
      <select
        name="country"
        id="country"
        bind:value={country}
        class="form-control"
        on:change={resetData}
        data-testid="country-select"
      >
        <option value="US">United States</option>
        <option value="CA">Canada</option>
      </select>
    </div>
  {/if}
  <div class="row">
    <div class="col-md-6">
      <TextField
        name="accountNumber"
        label="Account Number"
        error={$payoutAccountStore.errors.accountNumber}
        bind:value={$payoutAccountStore.data.accountNumber}
        required
      />
    </div>
    <div class="col-md-6">
      <TextField
        name="confirmAccountNumber"
        label="Confirm Account Number"
        bind:value={$payoutAccountStore.data.confirmAccountNumber}
        required
      />
    </div>
  </div>

  {#if country === 'US'}
    <USForm />
  {:else if country === 'CA'}
    <CAForm />
  {/if}

  <div class="form-group text-center mt-5">
    <button
      type="submit"
      class="btn btn-primary"
      disabled={isLoading}
      data-testid="next-button">{buttonText}</button
    >
  </div>
</form>
