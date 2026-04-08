<script lang="ts">
  import Table from 'Components/Common/DataTable/Table.svelte';
  import Row from 'Components/Common/DataTable/Row.svelte';
  import {webhookSubscriptionFormStore} from 'Store/developer/webhookSubscriptionsStore';
  import {ApiTarget} from 'Types/api';
  import api from 'Utility/api';
  import DealPicker from './DealPicker.svelte';
  import Form from 'Components/Common/Form/Form.svelte';

  const page: number = 0;
  const pageSize: number = 10;
  const loading: boolean = false;
  const visible: boolean = false;
  const index: number = 0;

  const fetchDeal = async (dealId: number) => {
    const response = await api.get(ApiTarget.V1, `webhooks/deal/${dealId}`);
    const responseData = await response.json();

    const dealIds = $webhookSubscriptionFormStore?.deals.map(deal => {
      return deal.deal_id;
    });

    if (!dealIds.includes(responseData.id)) {
      webhookSubscriptionFormStore.pushDeal({
        id: null,
        deal_id: responseData.id,
        name: responseData.name,
        company_name: responseData.company_name,
        _destroy: null,
      });
    }
  };

  const removeConnection = (currentDealId: number) => {
    webhookSubscriptionFormStore.removeDeal(currentDealId);
  };
</script>

<div class="mb-4" data-testid="deal-table">
  <Form>
    <DealPicker on:change={e => fetchDeal(e.detail.id)} />
  </Form>
  <hr />
  <Table
    {loading}
    rows={$webhookSubscriptionFormStore?.deals}
    {page}
    {pageSize}
    {visible}
    let:rows={dealRows}
  >
    <thead slot="head">
      <tr>
        <th data-testid="table-head"> Linked Deal </th>
        <th data-testid="table-head"> Company Name </th>
        <th />
      </tr>
    </thead>

    <tbody>
      {#each dealRows as row}
        {#if !row._destroy}
          <Row {index}>
            <td data-label="name" class="titleClass">{row.name}</td>
            <td data-label="name" class="titleClass">{row.company_name}</td>
            <td>
              <button
                class="btn btn-outline-primary"
                id="btn-remove-connection"
                on:click={e => {
                  e.preventDefault();
                  removeConnection(row.deal_id);
                }}
              >
                Remove Connection
              </button>
            </td>
          </Row>
        {/if}
      {/each}
    </tbody>
  </Table>
</div>

<style>
  th {
    border: none;
  }
  td {
    border: none;
  }
  #btn-remove-connection {
    color: red;
    border-color: red;
    width: 100%;
  }
</style>
