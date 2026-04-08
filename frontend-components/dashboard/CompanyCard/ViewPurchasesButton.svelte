<script lang="ts">
  import type {Company} from '../CompanyCard.svelte';
  import FileCertificateIcon from '../icons/FileCertificateIcon.svelte';

  export let company: Company;
  const whitelabelingPresent = company.primaryColor;

  const navigateToPortal = () => {
    window.location.assign(`/companies/${company.id}/portal?tab=investments`);
  };
</script>

<button
  class="btn purchases-btn px-2 py-1"
  data-testid="company-card-view-purchases-btn"
  on:click={navigateToPortal}
>
  <div
    class="purchases-bar"
    class:whitelabeled-bar={whitelabelingPresent}
    data-testid="company-card-purchases-bar"
  >
    <FileCertificateIcon />
    <div class="ml-1 purchases-bar-text">
      View My Investments ({company.transactionCount})
    </div>
  </div>
</button>

<style lang="postcss">
  :root {
    --btn-disabled-text-and-fill: #8c8c8c;
    --purchase-bar-text-and-fill: #262626;
  }

  .purchases-btn {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    -webkit-box-align: center;
    border: 1px solid #e0dfdc;
    border-radius: 4px;
    font-size: 0.875rem;
    line-height: 1.375rem;

    &:disabled {
      background-color: #f5f5f5;
      cursor: default;
      color: var(--btn-disabled-text-and-fill);

      & :global(svg),
      & .whitelabeled-bar :global(svg) {
        fill: var(--btn-disabled-text-and-fill);
      }

      & .whitelabeled-bar .purchases-bar-text {
        color: var(--btn-disabled-text-and-fill);
      }
    }
  }

  .purchases-bar {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    -webkit-box-align: center;
    width: 100%;
    padding: 0.25rem 0.5rem;

    & :global(svg) {
      fill: var(--purchase-bar-text-and-fill);
      width: 0.875rem;
      height: 0.875rem;
    }

    & .purchases-bar-text {
      padding-left: 0.5rem;
      color: var(--purchase-bar-text-and-fill);
      line-height: 0.875rem;
      font-size: 0.875rem;
    }
  }

  @media (max-width: 575px) {
    .purchases-btn {
      width: 100%;
    }
  }
</style>
