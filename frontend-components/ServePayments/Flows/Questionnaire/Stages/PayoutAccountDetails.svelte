<script lang="ts">
  import {alerts} from 'Store/globalStore';

  import {getData} from 'Utility/servePayments/questionnaire/payoutAccountDetails';

  import Form from 'Components/ServePayments/Flows/Questionnaire/Stages/PayoutAccountDetails/Form.svelte';
  import Alert from 'Components/ServePayments/Flows/Questionnaire/Alert.svelte';
  import Spinner from 'Components/Common/Spinner.svelte';
  import {isMenuAvailable} from 'Components/Common/SideNavigationMenu/menuAvailability/menuAvailabilityStore';
  import FormPointers from './PayoutAccountDetails/FormPointers.svelte';

  let payoutAccountCountry: string;

  const loadData = async () => {
    try {
      const data = await getData();
      payoutAccountCountry = data.country;
    } catch (error) {
      alerts.add('danger', error.message, true, true);
      console.error(error);
    }
  };
</script>

<div data-testid="payout-account-details">
  {#await loadData()}
    <div class="spinner-wrapper"><Spinner size="sm" /></div>
  {:then}
    {#if payoutAccountCountry && payoutAccountCountry !== 'none'}
      <Alert
        success
        title="All Done!"
        paragraphs={[
          'Your qualification survey has been successfully completed. Please continue with the following steps to set up your online payment processing.',
        ]}
      />

      <div class="card mt-4" data-testid="payout-account-card">
        <div class="card-body">
          <h4 class="font-weight-bold">Payout Account Information</h4>
          <p>
            {#if $isMenuAvailable}
              Enter the details of the bank account your payment should be
              received in. Please make sure of following pointers:

              <FormPointers />
            {:else}
              Enter the details of the bank account your payment should be
              received in.
            {/if}
          </p>
          <Form {payoutAccountCountry} />
        </div>
      </div>
    {:else}
      <Alert
        success
        title="All Done!"
        paragraphs={[
          'Your qualification survey has been successfully completed. Please continue with the following steps to set up your online payment processing.',
          'Please speak with a representative to set up your payout account information.',
        ]}
      />
    {/if}
  {/await}
</div>
