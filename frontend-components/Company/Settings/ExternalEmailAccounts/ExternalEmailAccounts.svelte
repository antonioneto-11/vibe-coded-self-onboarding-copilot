<script lang="ts">
  import {onMount} from 'svelte';
  import AddMailgunAccountModal from './components/AddMailgunAccountModal.svelte';
  import Button from 'Components/shared/Button/Button.svelte';
  import Badge from 'Components/Common/Badge/Badge.svelte';
  import Table, {Row} from 'Components/Common/DataTable/Table.svelte';
  import ThreeDotsDropdown from 'Components/Common/Dropdowns/ThreeDotsDropdown.svelte';
  import ConfirmationModal from 'Components/Common/Modal/Confirmation.svelte';
  import {externalEmailAccountsStore} from 'Store/companies/settings/externalEmailAccountsStore';
  import type {
    ExternalEmailAccount,
    CreateExternalEmailAccountParams,
  } from 'Store/companies/settings/externalEmailAccountsStore';
  import type {Company} from 'Utility/companies/entity';
  import {alerts} from 'Store/globalStore';

  export let company: Company;

  let isAddModalOpen = false;
  let rows: ExternalEmailAccount[] = [];
  let loading: boolean;

  let currentAccountId: number | null = null;
  let currentAccountDomain: string = '';
  let showRemoveConfirmationModal: boolean = false;
  const message: string =
    'Are you sure you want to disconnect this Mailgun account?';

  const handleAdd = async (
    event: CustomEvent<CreateExternalEmailAccountParams>
  ) => {
    loading = true;
    try {
      const account = await externalEmailAccountsStore.createAccount(
        +company.id,
        event.detail
      );
      rows = [...rows, account];
      alerts.add(
        'success',
        'Mailgun account connected successfully',
        true,
        true
      );
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Failed to connect Mailgun account';
      alerts.add('error', message, true, true);
    }
    loading = false;
  };

  const showAddModal = () => {
    isAddModalOpen = true;
  };

  onMount(async () => {
    loading = true;
    try {
      await externalEmailAccountsStore.fetchAccounts(+company.id);
      rows = $externalEmailAccountsStore;
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Failed to load external email accounts';
      alerts.add('error', message, true, true);
    }
    loading = false;
  });

  const openRemoveConfirmationModal = (
    accountId: number,
    domain: string
  ): void => {
    currentAccountId = accountId;
    currentAccountDomain = domain;
    showRemoveConfirmationModal = true;
  };

  const handleDelete = async (): Promise<void> => {
    showRemoveConfirmationModal = false;
    if (!currentAccountId) return;

    const accountIdToDelete = currentAccountId;
    currentAccountId = null;
    currentAccountDomain = '';

    loading = true;
    try {
      await externalEmailAccountsStore.deleteAccount(
        +company.id,
        accountIdToDelete
      );
      rows = rows.filter(account => account.id !== accountIdToDelete);
      alerts.add(
        'success',
        'Mailgun account disconnected successfully',
        true,
        true
      );
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Failed to disconnect Mailgun account';
      alerts.add('error', message, true, true);
    }
    loading = false;
  };

  const getStatusBadgeType = (status: string): string => {
    switch (status) {
      case 'active':
        return 'success';
      case 'pending':
        return 'orange';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const formatStatus = (status: string): string => {
    switch (status) {
      case 'active':
        return 'Active';
      case 'pending':
        return 'Pending';
      case 'failed':
        return 'Failed';
      default:
        return status;
    }
  };
</script>

<AddMailgunAccountModal bind:isModalOpen={isAddModalOpen} on:add={handleAdd} />
<div class="external-email-accounts">
  <header class="header">
    <h3 class="heading">External Email Accounts</h3>
    <div class="description" data-testid="description">
      Connect external email services like Mailgun to sync unsubscribe lists
      with DealMaker.
      <br />
      <br />
      This ensures email compliance across all your email platforms by keeping unsubscribe
      lists synchronized.
    </div>
  </header>
  <Table {rows} {loading} searchLabel="Quick search by Domain">
    <div slot="buttons">
      <Button data-testid="add-mailgun-btn" on:click={showAddModal}
        >Connect Mailgun</Button
      >
    </div>
    <thead slot="head">
      <tr>
        <th data-testid="provider-header">Provider</th>
        <th data-testid="domain-header">Domain</th>
        <th data-testid="status-header">Status</th>
        <th class="action-column" />
      </tr>
    </thead>
    <tbody>
      {#each rows as account, index}
        <Row {index}>
          <td
            class="provider"
            data-label="provider"
            data-testid="provider-cell"
          >
            {account.provider}
          </td>
          <td class="domain" data-label="domain" data-testid="domain-cell">
            {account.domain}
          </td>
          <td data-label="status" data-testid="status-cell">
            <Badge
              text={formatStatus(account.status)}
              type={getStatusBadgeType(account.status)}
            />
            {#if account.last_error_message}
              <div class="error-message" title={account.last_error_message}>
                {account.last_error_message}
              </div>
            {/if}
          </td>
          <td class="action-column" data-testid="action-ellipsis">
            <ThreeDotsDropdown>
              <div
                slot="buttons-list"
                class="buttons-list"
                data-testid="action-buttons"
              >
                <button
                  class="text-danger btn btn-link btn-sm"
                  data-testid="action-button-disconnect"
                  on:click={() =>
                    openRemoveConfirmationModal(account.id, account.domain)}
                >
                  Disconnect
                </button>
              </div>
            </ThreeDotsDropdown>
          </td>
        </Row>
      {/each}
    </tbody>
    <div slot="bottom" />
  </Table>
</div>
<ConfirmationModal
  bind:show={showRemoveConfirmationModal}
  action={handleDelete}
  message="{message} This will remove the webhook integration for {currentAccountDomain}."
/>

<style lang="postcss">
  .external-email-accounts {
    & :global(td) {
      min-height: 3rem;
    }

    & :global([data-label='status'] .custom-badge) {
      float: right;
    }

    @media screen and (min-width: 768px) {
      & :global([data-label='status'] .custom-badge) {
        float: none;
      }
    }
  }

  .header {
    margin-top: 1.875rem;
    margin-bottom: 1.25rem;
    padding-bottom: 1.25rem;
    border-bottom: 1px solid #eaecf0;
  }

  .heading {
    color: #101828;
    font-size: 1.125rem;
    font-weight: 500;
    line-height: 1.5555555;
    margin-bottom: 0.5rem;
  }

  .description {
    color: #667085;
    font-size: 0.875rem;
    font-weight: 400;
    line-height: 1.4285714;
  }

  .action-column {
    width: 1rem;
    white-space: nowrap;
  }

  .provider {
    text-transform: capitalize;
    font-weight: 500;
  }

  .domain {
    color: #1f7a74 !important;
    font-weight: 700;
  }

  .error-message {
    color: #dc2626;
    font-size: 0.75rem;
    margin-top: 0.25rem;
    max-width: 200px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .buttons-list {
    width: 9rem;
    display: flex;
    flex-direction: column;
    align-items: flex-start;

    & button {
      margin: 0.25rem 0px;
      color: #262626;
      font-style: normal;
      font-size: 1rem;
      font-weight: 500;
      line-height: 1.5rem;
      text-decoration: none;
    }
  }
</style>
