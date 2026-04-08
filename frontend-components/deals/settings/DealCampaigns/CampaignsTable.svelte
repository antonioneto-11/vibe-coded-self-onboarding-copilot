<script lang="ts">
  import Badge from 'Components/Common/Badge/Badge.svelte';
  import Table, {Row} from 'Components/Common/DataTable/Table.svelte';
  import ThreeDotsDropdown from 'Components/Common/Dropdowns/ThreeDotsDropdown.svelte';
  import ConfirmationModal from 'Components/Common/Modal/Confirmation.svelte';
  import {alerts} from 'Store/globalStore';
  import {baseURL, fetchWithAuth} from 'Utility/fetchAuth';
  import {
    getStartDate,
    getCampaignEndDate,
    getStatusBadgeType,
  } from './helpers';
  import type {Campaign} from './types';
  import {CampaignTypeMap} from './types';
  import api from 'Utility/api';
  import {ApiTarget} from 'Types/api';
  import {dealStore} from 'Store/deals/settings/DealCampaigns/dealStore';
  import {newStyleStore} from 'Store/newStyleStore';
  import EditCampaignForm from 'Components/deals/settings/DealCampaigns/Form.svelte';
  import CatalystApp from 'Catalyst/components/CatalystApp/CatalystApp.svelte';

  export let rows: Campaign[] = [];
  export let closingCampaignsOnly: boolean = false;

  let campaignId: number;
  let isDeletingCampaign = false;
  let showDeleteConfirmation: boolean = false;
  let isFormModalOpen: boolean = false;
  let selectedCampaign: Campaign;

  const resendMaterialChangeEmails = async (campaignId: number) => {
    try {
      const response = await api.post(
        ApiTarget.V1,
        `/deals/${$dealStore.id}/email_campaign/${campaignId}/send_email`
      );

      const body = await response.json();

      if (response.ok) {
        alerts.add('success', body.message, true, true);
      } else {
        alerts.add('danger', body.error, true, true);
      }
    } catch (error) {
      alerts.add('danger', error, true, true);
    }
  };

  const showCampaignActions = (campaign_type: string) => {
    if (
      campaign_type === 'crowdfunding_material_change' &&
      closingCampaignsOnly
    ) {
      return false;
    }

    return true;
  };

  const editCampaign = (campaign: Campaign) => {
    if ($newStyleStore) {
      selectedCampaign = campaign;
      isFormModalOpen = true;
    } else {
      window.location.href = `${baseURL}/${campaign.id}/edit`;
    }
  };
</script>

<Table {rows} visible={false}>
  <thead slot="head">
    <tr>
      <th data-testid="header-campaign-type">Campaign Type</th>
      <th data-testid="header-send-date">Start Date</th>
      <th data-testid="header-campaign-end-date">Campaign End</th>
      <th data-testid="header-status">Status</th>
      <th data-testid="header-action" />
    </tr>
  </thead>
  <tbody>
    {#each rows as campaign, index (campaign.id)}
      {@const id = campaign.id}
      {@const statusBadgeType = getStatusBadgeType(campaign)}
      <Row {index}>
        <td data-testid={`data-campaign-type-${id}`}>
          {CampaignTypeMap[campaign.campaign_type]}
        </td>
        <td data-testid={`data-send-date-${id}`}>
          {getStartDate(campaign)}
        </td>
        <td data-testid={`data-campaign-end-date-${id}`}>
          {getCampaignEndDate(campaign)}
        </td>
        <td data-testid={`data-status-${id}`}>
          <Badge text={campaign.status_string} type={statusBadgeType} />
        </td>
        <td class="action-column" data-testid={`data-action-${id}`}>
          {#if showCampaignActions(campaign.campaign_type)}
            {#if campaign.status_string === 'Scheduled'}
              <ThreeDotsDropdown>
                <div slot="buttons-list" class="buttons-list">
                  <button
                    class="btn btn-link btn-sm"
                    on:click={() => editCampaign(campaign)}
                  >
                    Update
                  </button>
                  <button
                    class="btn btn-link btn-sm text-danger"
                    on:click={() => {
                      campaignId = campaign.id;
                      showDeleteConfirmation = true;
                    }}
                  >
                    Delete
                  </button>
                </div>
              </ThreeDotsDropdown>
            {:else if campaign.status_string === 'Active' && campaign.campaign_type === 'crowdfunding_material_change'}
              <ThreeDotsDropdown>
                <div slot="buttons-list" class="buttons-list">
                  <button
                    class="btn btn-link btn-sm"
                    on:click|preventDefault={() =>
                      resendMaterialChangeEmails(campaign.id)}
                  >
                    Resend emails
                  </button>
                </div>
              </ThreeDotsDropdown>
            {/if}
          {/if}
        </td>
      </Row>
    {/each}
  </tbody>
  <div slot="bottom" />
</Table>

{#if $newStyleStore}
  <CatalystApp>
    <EditCampaignForm bind:isFormModalOpen campaign={selectedCampaign} />
  </CatalystApp>
{/if}

<ConfirmationModal
  bind:show={showDeleteConfirmation}
  action={async () => {
    if (typeof $dealStore.id === 'undefined') return;
    if (typeof campaignId === 'undefined') return;

    isDeletingCampaign = true;

    try {
      const response = await fetchWithAuth(
        `/deals/${$dealStore.id}/settings/campaigns/${campaignId}`,
        {method: 'DELETE'}
      );

      if (response.ok) {
        window.location.reload();
      } else {
        throw new Error(
          'Something went wrong when deleting the campaign. Please, try again.'
        );
      }
    } catch (error) {
      alerts.add('danger', error, true, true);
    } finally {
      campaignId = undefined;
      isDeletingCampaign = false;
      showDeleteConfirmation = false;
    }
  }}
  isButtonDisabled={isDeletingCampaign}
  message="Are you sure you want to delete this campaign?"
  textButton="Delete"
/>

<style>
  .action-column {
    width: 1rem;
    white-space: nowrap;
  }

  .buttons-list {
    align-items: flex-start;
    display: flex;
    flex-direction: column;

    & button {
      color: #262626;
      font-size: 1rem;
      font-style: normal;
      font-weight: 500;
      line-height: 1.5rem;
      text-align: left;
      text-decoration: none;
      width: 100%;

      &:hover {
        background-color: #eaecf0;
      }
    }
  }
</style>
