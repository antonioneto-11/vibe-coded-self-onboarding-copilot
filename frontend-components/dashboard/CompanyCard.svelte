<script lang="ts" context="module">
  export type Company = {
    id: number;
    logoUrl?: string;
    enterprise?: string;
    enterpriseLogoUrl?: string;
    companyName?: string;
    companyDescription?: string;
    transactionCount?: number;
    transactedParsed?: string;
    primaryColor?: string;
    releaseCount: number;
    isShareholder: boolean;
  };
</script>

<script lang="ts">
  import CompanyInformation from './CompanyCard/CompanyInformation.svelte';
  import InvestorInformation from './CompanyCard/InvestorInformation.svelte';
  import ViewPurchasesButton from './CompanyCard/ViewPurchasesButton.svelte';
  import CompanyStatus from './CompanyCard/CompanyStatus.svelte';

  export let company: Company;
  const whitelabelColor = company.primaryColor;
  const whitelabelStyle = whitelabelColor
    ? `--border-color: ${whitelabelColor}`
    : '';
  const isShareholder = company.isShareholder;
</script>

<div
  class="mb-3 card-container"
  class:whitelabel={whitelabelColor}
  style={whitelabelStyle}
  data-testid="dashboard-company-card"
>
  <div class="content">
    <div class="information">
      <div class="company-info">
        <CompanyInformation {company} />
      </div>
      <div class="investor-info">
        <InvestorInformation {company} />
      </div>
    </div>
    <div class="d-block d-md-none">
      {#if !isShareholder}
        <ViewPurchasesButton {company} />
      {/if}
      <CompanyStatus {company} />
    </div>
  </div>
</div>

<style>
  .card-container {
    box-shadow: 0px 0px 5px #6383a226;
    border-radius: 10px;
    border: 0.7px solid #f0f0f0;
    background: #ffffff;
  }
  .information {
    display: flex;
    font-size: 14px;
  }

  .content {
    padding: 1rem;
  }

  .whitelabel {
    border-left: 5px solid var(--border-color);
  }

  .company-info {
    display: flex;
    align-items: center;
    text-align: center;
    justify-content: center;
    width: 20%;
  }
  .investor-info {
    width: 90%;
    padding-left: 1rem;
  }

  @media (max-width: 768px) {
    .content {
      padding: 1rem 0.5rem;
    }

    .information {
      padding-bottom: 0.75rem;
    }

    .company-info {
      width: 40%;
    }
  }
</style>
