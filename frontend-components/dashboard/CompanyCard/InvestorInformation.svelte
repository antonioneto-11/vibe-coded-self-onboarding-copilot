<script lang="ts">
  import type {Company} from '../CompanyCard.svelte';
  import ViewPurchasesButton from './ViewPurchasesButton.svelte';
  import CompanyStatus from './CompanyStatus.svelte';

  export let company: Company;

  const companyDesc = company.companyDescription || '';
  const isShareholder = company.isShareholder;
</script>

<div data-testid="company-card-investor-information">
  <div class="company-name" data-testid="company-card-company-name">
    <a href={`/companies/${company.id}/portal?tab=investments`} target="_blank">
      {company.companyName}
    </a>
  </div>

  <div class="description" data-testid="company-card-company-description">
    {companyDesc}
  </div>

  <div class="d-none d-md-block">
    {#if !isShareholder}
      <ViewPurchasesButton {company} />
    {/if}
    <CompanyStatus {company} />
  </div>
</div>

<style lang="postcss">
  .company-name {
    font-weight: bold;
    font-size: 18px;
    color: #152536;
  }

  .description {
    font-weight: normal;
    font-size: 12px;
    color: #68717a;
    padding-bottom: 1rem;
  }

  @media (max-width: 768px) {
    .description {
      padding-bottom: 0;
    }
  }
</style>
