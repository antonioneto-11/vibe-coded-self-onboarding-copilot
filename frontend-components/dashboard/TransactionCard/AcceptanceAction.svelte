<script lang="ts">
  import type {Transaction} from 'Store/InvestorDashboardStore';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';
  import {getModalContent} from 'Utility/dashboard/transactionCard/knowMoreModal';
  import type {DealKind} from 'Utility/dashboard/transactionCard';

  import StateBox from 'Ui/StateBox.svelte';
  import ActiveStateBox from 'Ui/ActiveStateBox.svelte';
  import CheckIcon from 'Components/dashboard/icons/CheckIcon.svelte';
  import KnowMoreModal from 'Components/dashboard/TransactionCard/KnowMoreModal.svelte';

  export let transaction: Transaction;

  const modalContent = getModalContent(transaction.kind as DealKind);

  let showKnowMoreModal = false;
</script>

{#if transaction.state === 'waiting'}
  <div class="acceptance-action" data-testId="acceptance-action-box">
    <ActiveStateBox title="Pending Acceptance" description="" stage={5}>
      <CheckIcon slot="stateIcon" />
      <div slot="htmlDescription" data-testId="acceptance-description">
        Your investment is under review. <span
          class="know-more-link"
          data-testId="know-more-link"
          use:accessibilityClick={() => {
            showKnowMoreModal = true;
          }}>Know more</span
        > about the acceptance process.
      </div>
    </ActiveStateBox>
  </div>

  <KnowMoreModal bind:isOpen={showKnowMoreModal} {modalContent} />
{:else}
  <StateBox title="Acceptance">
    <CheckIcon />
  </StateBox>
{/if}

<style lang="postcss">
  .acceptance-action {
    & .know-more-link {
      color: #ffffff;
      text-decoration-line: underline;
      font-size: 0.75rem;
      line-height: 1;

      &:hover {
        cursor: pointer;
      }
    }
    & :global(.box) {
      gap: initial;

      & :global(.info) {
        gap: initial;
      }

      @media (max-width: 1200px) {
        & :global(.info) {
          gap: 0.7rem;
        }
      }
    }
  }
</style>
