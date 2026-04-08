<script lang="ts">
  import {onMount} from 'svelte';
  import AddCustomEmailModal from './components/AddCustomEmailModal.svelte';
  import Button from 'Components/shared/Button/Button.svelte';
  import Badge from 'Components/Common/Badge/Badge.svelte';
  import Table, {Row} from 'Components/Common/DataTable/Table.svelte';
  import ThreeDotsDropdown from 'Components/Common/Dropdowns/ThreeDotsDropdown.svelte';
  import ConfirmationModal from 'Components/Common/Modal/Confirmation.svelte';
  import {
    currentCompanyId,
    senderVerificationStore,
  } from 'Store/senderVerificationStore';
  import type {
    EmailDomain,
    EmailDomainData,
  } from 'Store/senderVerificationStore';
  import type {Company} from 'Utility/companies/entity';
  import {alerts} from 'Store/globalStore';

  export let company: Company;

  currentCompanyId.set(+company.id);

  let isCustomEmailModalOpen = false;
  let rows: EmailDomain[];
  let loading: boolean;

  let currentEmailDomainAddress: string = '';
  let showRemoveDomainConfirmationModal: boolean = false;
  const message: string = 'Are you sure to remove this Email Domain?';

  const handleAdd = async (event: CustomEvent<EmailDomainData>) => {
    loading = true;
    try {
      const emailDomain = await senderVerificationStore.addCustomDomain(
        event.detail
      );
      rows = [...rows, emailDomain];
    } catch (error) {
      alerts.add('danger', error.message, true, true);
    }
    loading = false;
  };

  const showAddCustomEmailModal = () => {
    isCustomEmailModalOpen = true;
  };

  onMount(async () => {
    loading = true;
    rows = await senderVerificationStore.listDomains();
    loading = false;
  });

  const openRemoveDomainConfirmationModal = (domainAddress: string): void => {
    currentEmailDomainAddress = domainAddress;
    showRemoveDomainConfirmationModal = true;
  };

  const handleDelete = async (): Promise<void> => {
    showRemoveDomainConfirmationModal = false;
    loading = true;
    try {
      await senderVerificationStore.removeCustomDomain(
        currentEmailDomainAddress
      );
      rows = rows.filter(
        domain => domain.domainAddress !== currentEmailDomainAddress
      );
    } catch (error) {
      alerts.add('danger', error.message, true, true);
    }
    loading = false;
  };

  const handleVerify = async (
    domainAddress: string,
    setupContact: string
  ): Promise<void> => {
    loading = true;
    try {
      const emailDomain = await senderVerificationStore.verifyCustomDomain(
        domainAddress,
        setupContact
      );
      rows = rows.map(domain => {
        if (
          domain.domainAddress === emailDomain.domainAddress &&
          domain.setupContact === emailDomain.setupContact
        ) {
          return emailDomain;
        }
        return domain;
      });
    } catch (error) {
      alerts.add('danger', error.message, true, true);
    }
    loading = false;
  };

  const handleEmailResend = async (
    domainAddress: string,
    setupContact: string
  ): Promise<void> => {
    try {
      await senderVerificationStore.resendVerificationEmailForCustomDomain(
        domainAddress,
        setupContact
      );
    } catch (error) {
      alerts.add('danger', error.message, true, true);
    }
  };
</script>

<AddCustomEmailModal
  bind:isModalOpen={isCustomEmailModalOpen}
  on:add={handleAdd}
/>
<div class="custom-domains">
  <header class="header">
    <h3 class="heading">Email Domains</h3>
    <div class="description" data-testid="description">
      Manage your custom email domains.
      <br />
      <br />
      DealMaker can only authenticate domains you or your business own/control. Domain
      Authentication does not work for email addresses at public email services such
      as Gmail and Yahoo.
    </div>
  </header>
  <Table {rows} {loading} searchLabel="Quick search by Name or Domain">
    <div slot="buttons">
      <Button
        data-testid="add-custom-email-btn"
        on:click={showAddCustomEmailModal}>Add Custom Domain</Button
      >
    </div>
    <thead slot="head">
      <tr>
        <th data-testid="domainAddress-header">Domain Address</th>
        <th data-testid="status-header">Status</th>
        <th data-testid="setupContact-header">Setup Contact</th>
        <th data-testid="exampleEmailAddress-header">Example Email Address</th>
        <th class="action-column" />
      </tr>
    </thead>
    <tbody>
      {#each rows as emailDomain, index}
        <Row {index}>
          <td
            class="domain-address"
            data-label="domainAddress"
            data-testid="domainAddress-cell"
          >
            {emailDomain.domainAddress}
          </td>
          <td data-label="status" data-testid="status-cell">
            <Badge
              text={emailDomain.status ? 'Authenticated' : 'In Progress'}
              type={emailDomain.status ? 'success' : 'orange'}
            />
          </td>
          <td data-label="setupContact" data-testid="setupContact-cell">
            {emailDomain.setupContact}
          </td>
          <td
            data-label="exampleEmailAddress"
            data-testid="exampleEmailAddress-cell"
          >
            example@{emailDomain.domainAddress}
          </td>
          <td class="action-column" data-testid="exampleEmailAddress-ellipsis">
            <ThreeDotsDropdown>
              <div
                slot="buttons-list"
                class="buttons-list"
                data-testid="exampleEmailAddress-actionButtons"
              >
                <button
                  class="text-danger btn btn-link btn-sm"
                  data-testid="exampleEmailAddress-actionButtonRemove"
                  on:click={() =>
                    openRemoveDomainConfirmationModal(
                      emailDomain.domainAddress
                    )}
                >
                  Remove Domain
                </button>
                {#if !emailDomain.status}
                  <div class="separator" />
                  <button
                    class="btn btn-link btn-sm"
                    data-testid="exampleEmailAddress-actionButtonVerify"
                    on:click={() =>
                      handleVerify(
                        emailDomain.domainAddress,
                        emailDomain.setupContact
                      )}
                  >
                    Verify Domain
                  </button>
                  <div class="separator" />
                  <button
                    class="btn btn-link btn-sm"
                    data-testid="exampleEmailAddress-actionButtonResend"
                    on:click={() =>
                      handleEmailResend(
                        emailDomain.domainAddress,
                        emailDomain.setupContact
                      )}
                  >
                    Resend Email
                  </button>
                {/if}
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
  bind:show={showRemoveDomainConfirmationModal}
  action={handleDelete}
  {message}
/>

<style lang="postcss">
  .custom-domains {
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
    font-size: 1.125rem; /* 18px */
    font-weight: 500;
    line-height: 1.5555555; /* 28 / 18 */
    margin-bottom: 0.5rem;
  }

  .description {
    color: #667085;
    font-size: 0.875rem; /* 14px */
    font-weight: 400;
    line-height: 1.4285714; /* 20 / 14 */
  }

  .action-column {
    width: 1rem;
    white-space: nowrap;
  }

  .domain-address {
    color: #1f7a74 !important;
    font-weight: 700;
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

  .separator {
    width: 100%;
    border-bottom: 1px solid #eaecf0;
    border-radius: 0px;
  }
</style>
