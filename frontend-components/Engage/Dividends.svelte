<script lang="ts">
  import type {Column} from 'Types/Table/table';
  import type {Dividend} from 'Store/engageStore';
  import DownloadButton from 'Components/Engage/Common/DownloadButton.svelte';
  import Table from 'Components/Common/Table/Table.svelte';
  import Spinner from 'Components/Common/Spinner.svelte';
  import {getDividends} from 'Utility/companies/engage/portalUtilities';
  import {currentCompany} from 'Store/engage/issuer/CompanyStore';
  import {humanShortDate} from 'Utility/formatters/dates';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import TaxDocumentsCard from './Dividends/TaxDocumentsCard.svelte';
  import DividendSummaryRow from './Dividends/DividendSummaryRow.svelte';
  import {formatCurrency} from 'Utility/dividends/formatting';
  import W9WizardModal from './Dividends/W9Wizard/W9WizardModal.svelte';
  import {dividendsSetupStep} from 'Store/engage/dividendsSetupStore';
  import type {InvestorProfile} from 'Store/engage/dividendsSetupStore';
  import InvestorProfilePicker from './Dividends/InvestorProfilePicker.svelte';
  import {selectedInvestorProfile} from 'Store/engage/dividendsSetupStore';
  import DownloadDeleteTaxForm from './Dividends/DownloadDeleteTaxForm.svelte';

  export let dividendsTreasuryEnabled: boolean = false;

  $: taxFormType = $selectedInvestorProfile?.international
    ? ('W-8' as const)
    : ('W-9' as const);

  // Mock data — will be replaced with API responses
  const mockDividendRound = {
    id: 1,
    company_id: 42,
    title: 'Test dividends 2027',
    description: 'Annual dividend distribution for 2027',
    payment_date: '2027-06-15',
    currency: 'USD',
    status: 'pending',
  };

  const mockPayment1 = {
    id: 101,
    dividend_round_id: 1,
    shareholder_id: 55,
    amount_cents: 276779,
    currency: 'USD',
    payment_status: 'setup_required',
    succeeded_at: null,
    failed_at: null,
    returned_at: null,
    failure_reason: null,
    offline_reference: null,
    offline_marked_at: null,
    hosted_regulatory_receipt_url: null,
    setupStatus: 'in_progress' as const,
    reviewStatus: 'pending' as const,
    paymentStatus: 'pending' as const,
  };

  const mockPayment2 = {
    id: 102,
    dividend_round_id: 1,
    shareholder_id: 55,
    amount_cents: 85700,
    currency: 'USD',
    payment_status: 'setup_required',
    succeeded_at: null,
    failed_at: null,
    returned_at: null,
    failure_reason: null,
    offline_reference: null,
    offline_marked_at: null,
    hosted_regulatory_receipt_url: null,
    setupStatus: 'complete' as const,
    reviewStatus: 'complete' as const,
    paymentStatus: 'in_progress' as const,
  };

  const mockDividendPayments = [mockPayment1, mockPayment2];
  const mockShareholderLabel = 'Kimberly Hagenes / Individual';

  const mockInvestorProfiles: InvestorProfile[] = [
    {
      id: 1,
      name: 'Kimberly Hanes',
      investorRole: 'individual',
      currentTaxForm: false,
      connectedAccount: false,
      international: false,
    },
    {
      id: 2,
      name: 'Corporation X',
      investorRole: 'corporate',
      currentTaxForm: false,
      connectedAccount: false,
      international: true,
    },
    {
      id: 3,
      name: 'Hagenes Joint',
      investorRole: 'joint',
      currentTaxForm: true,
      connectedAccount: true,
      international: false,
    },
  ];

  if (mockInvestorProfiles.length === 1) {
    selectedInvestorProfile.set(mockInvestorProfiles[0]);
  }

  const headers: Column[] = [
    {name: 'Filename'},
    {name: 'Uploaded on'},
    {name: 'Actions'},
  ];

  let dividends: Dividend[] = [];

  const setDividends = async () => {
    dividends = await getDividends($currentCompany.id);
  };
</script>

<CatalystApp>
  <div class="wrapper" data-testid="main-dividends">
    <div class="flex justify-between items-center pr-6">
      <h2 class="title">Dividends</h2>
      {#if dividendsTreasuryEnabled && $selectedInvestorProfile && $dividendsSetupStep > 1}<DownloadDeleteTaxForm
          {taxFormType}
        />{/if}
    </div>
    {#if dividendsTreasuryEnabled}
      <InvestorProfilePicker profiles={mockInvestorProfiles} />
      {#if $selectedInvestorProfile && $dividendsSetupStep < 3}
        <TaxDocumentsCard currentStep={$dividendsSetupStep} {taxFormType} />
      {/if}
      <W9WizardModal />
      {#each mockDividendPayments as mockDividendPayment}
        <DividendSummaryRow
          title={mockDividendRound.title}
          badgeLabel="Setup required"
          badgeSemantic="warning"
          shareholderLabel={mockShareholderLabel}
          amountFormatted={formatCurrency(
            mockDividendPayment.amount_cents,
            mockDividendPayment.currency
          )}
          setupStatus={mockDividendPayment.setupStatus}
          reviewStatus={mockDividendPayment.reviewStatus}
          paymentStatus={mockDividendPayment.paymentStatus}
        />
      {/each}
    {/if}
    {#await setDividends()}
      <Spinner />
    {:then}
      {#if dividends.length === 0}
        <span class="notice">There are no dividends to show.</span>
      {:else}
        <div data-testid="dividends-table">
          <Table {headers}>
            {#each dividends as dividend}
              <tr class="dividend-row">
                <td class="dividend-data truncate">
                  {dividend.filename}
                </td>
                <td class="dividend-data">
                  {humanShortDate(dividend.created_at)}
                </td>
                <td class="dividend-data">
                  <DownloadButton
                    name={dividend.filename}
                    url={dividend.statement_link}
                    label={'Download'}
                  />
                </td>
              </tr>
            {/each}
          </Table>
        </div>
      {/if}
    {/await}
  </div>
</CatalystApp>

<style lang="postcss">
  .wrapper {
    display: flow-root;
    max-width: 58.75rem;
    width: auto;
    height: auto;
    margin: auto;
    position: relative;
    margin-top: 1rem;
    margin-bottom: 1rem;
    background: white;
    padding-bottom: 1rem;
    border-radius: 0.25rem;

    & :global(th:first-child) {
      padding-left: 2rem;
    }
  }

  .title {
    font-weight: 600;
    font-size: 1.155rem;
    line-height: 1.75rem;
    color: #101828;
    margin-bottom: 0;
    padding: 1rem 1.5rem;
  }

  .dividend-row:last-of-type td:last-child {
    border-radius: 0 0 0.25rem 0;
  }

  .dividend-row:last-of-type td:first-child {
    border-radius: 0 0 0 0.25rem;
  }

  .dividend-data:first-of-type {
    width: 45%;
  }

  .dividend-data {
    &.truncate {
      max-width: 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }

  .notice {
    display: flex;
    justify-content: center;
    font-size: 0.875rem;
    color: #262626;
    margin-top: 1.25rem;
  }
</style>
