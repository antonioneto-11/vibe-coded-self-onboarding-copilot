<script lang="ts">
  import type {DigitalPaymentsConnectionData} from 'Utility/servePayments/questionnaire/digitalPaymentsConnection';

  import {alerts} from 'Store/globalStore';

  import {getData} from 'Utility/servePayments/questionnaire/digitalPaymentsConnection';

  import Spinner from 'Components/Common/Spinner.svelte';
  import Connection from 'Components/ServePayments/Flows/Questionnaire/Stages/DigitalPaymentsConnection/Connection.svelte';
  import Alert from 'Components/ServePayments/Flows/Questionnaire/Alert.svelte';

  let data: DigitalPaymentsConnectionData = {
    connectAccountLink: null,
  };

  const loadData = async () => {
    try {
      data = await getData();
    } catch (error) {
      alerts.add('danger', error.message, true, true);
      console.error(error);
    }
  };
</script>

<div data-testid="digital-payments-connection-card">
  <Alert
    success
    title="All Done!"
    paragraphs={[
      'Your qualification survey has been successfully completed. Please continue with the following steps to set up your online payment processing.',
    ]}
  />
  {#await loadData()}
    <div class="spinner-wrapper"><Spinner size="sm" /></div>
  {:then}
    <div class="card mt-4">
      <div class="card-body">
        <h4 class="font-weight-bold">Payout Account Information</h4>
        <Connection connectAccountLink={data.connectAccountLink} />
      </div>
    </div>
  {/await}
</div>

<style>
  .spinner-wrapper {
    margin: 5rem 0;
  }
</style>
