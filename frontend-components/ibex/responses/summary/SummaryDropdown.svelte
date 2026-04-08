<script lang="ts">
  import type {DropDownOptions} from 'Types/SummaryPage/summary';
  import ArrowRotateRight from 'Components/Common/icons/ArrowRotateRight.svelte';
  import RequestRefundModal from 'Components/ibex/responses/summary/RequestRefundModal.svelte';
  import DeleteInvestmentModal from 'Components/ibex/responses/summary/DeleteInvestmentModal.svelte';
  import TrashCanIcon from 'Components/Common/icons/TrashCan.svelte';
  import DropdownItem from 'Components/ibex/responses/summary/SummaryDropdown/DropdownItem.svelte';

  export let options: DropDownOptions;
  export let investorId: number;

  let showRequestRefundModal: boolean = false;
  let showDeleteInvestmentModal: boolean = false;

  const openRequestRefundModal = () => {
    showRequestRefundModal = true;
  };

  const openDeleteInvestmentModal = () => {
    showDeleteInvestmentModal = true;
  };
</script>

{#if options?.displayRequestRefundOption || options?.displayDeleteInvestmentOption}
  <div class="dropdown" data-testId="summary-dropdown">
    <button
      class="btn shadow-none border-0 summary-dropdown-button"
      data-toggle="dropdown"
    >
      <i class="fas fa-ellipsis-v" />
    </button>
    <div class="dropdown-menu dropdown-menu-right">
      {#if options?.displayRequestRefundOption}
        <DropdownItem
          on:click={openRequestRefundModal}
          dropdownItemContent="Request Refund"
          testId="request-refund-dropdown-item"
        >
          <ArrowRotateRight />
        </DropdownItem>
      {/if}

      {#if options?.displayDeleteInvestmentOption}
        <DropdownItem
          on:click={openDeleteInvestmentModal}
          dropdownItemContent="Delete Investment"
          testId="delete-investment-dropdown-item"
        >
          <TrashCanIcon viewBoxParams="0 -1 20 20" color="#babdb6" />
        </DropdownItem>
      {/if}
    </div>
  </div>
{/if}

{#if options?.displayRequestRefundOption}
  <RequestRefundModal bind:show={showRequestRefundModal} {investorId} />
{/if}

{#if options?.displayDeleteInvestmentOption}
  <DeleteInvestmentModal bind:show={showDeleteInvestmentModal} {investorId} />
{/if}

<style lang="postcss">
  .summary-dropdown-button {
    border-radius: 1.25rem;

    &:hover {
      background-color: #edebeb;
    }
  }
</style>
