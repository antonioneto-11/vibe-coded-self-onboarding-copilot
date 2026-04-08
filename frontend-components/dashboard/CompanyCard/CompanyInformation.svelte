<script lang="ts">
  import type {Company} from '../CompanyCard.svelte';

  export let company: Company;
</script>

<div class="logos" data-testid="company-card-company-information">
  {#if company.logoUrl && company.logoUrl !== undefined}
    <img
      src={company.logoUrl}
      alt="Company Logo"
      class="company-logo"
      data-testid="company-card-company-logo"
    />
  {/if}
  {#if company.enterprise && company.enterprise !== 'DealMaker'}
    <div class="enterprise-box" data-testid="company-card-enterprise-box">
      <span>Brought To You By</span>
      <div class="enterprise">
        {#if company.enterpriseLogoUrl}
          <img
            src={company.enterpriseLogoUrl}
            alt="Enterprise Logo"
            class="enterprise-logo"
            data-testid="company-card-enterprise-logo"
          />
        {/if}
        {company.enterprise}
      </div>
    </div>
  {/if}
</div>

<style>
  .logos {
    justify-content: center;
    align-items: center;
  }

  .company-logo {
    width: 100%;
    padding: 1rem;
    border-radius: 0.5rem;
  }

  .enterprise-box {
    display: flex;
    flex-direction: column;
    font-size: 8px;
    font-style: italic;
    color: #8c8b89;
  }

  .enterprise-logo {
    width: 20px;
    padding-right: 0.2rem;
  }

  .enterprise {
    font-size: 10px;
    font-style: normal;
    color: #454443;
    display: inline-block;
    padding-top: 0.5rem;
  }

  @media (max-width: 768px) {
    .company-logo {
      width: 100%;
      padding: 0 0.5rem;
      border-radius: 0.5rem;
    }

    .enterprise-box {
      margin-top: 1rem;
    }
  }
</style>
