<script lang="ts">
  import type {Enterprise} from 'Store/enterpriseTabStore';
  export let enterprise: Enterprise;
  const companiesOfEnterprise = `(${enterprise.companies_ids.length})`;
  export let select: boolean;
  $: color = select ? '#2E9990' : '#454443';
</script>

<div
  data-testid="dashboard-enterprise-information"
  class="enterprise-info-container"
>
  <img src={enterprise.logoUrl} alt="logo" class="enterprise-logo" />
  <span class="name" style="--color: {color}">{enterprise.name}</span>
  <span class="amount" class:none={select}>{companiesOfEnterprise} </span>
</div>

<style>
  .enterprise-info-container {
    display: flex;
    align-items: center;
  }
  .enterprise-logo {
    height: 1.5625rem;
    margin-right: 0.5rem;
  }
  .name {
    font-style: normal;
    font-weight: 600;
    font-size: 0.875rem;
    line-height: 1.25rem;
    color: var(--color);
    white-space: nowrap;
    margin-right: 0.25rem;
  }
  .amount {
    font-style: normal;
    font-weight: 500;
    font-size: 0.875rem;
    line-height: 1.25rem;
    color: #2e2e2d;

    opacity: 0.5;
  }
  .none {
    display: none;
  }
</style>
