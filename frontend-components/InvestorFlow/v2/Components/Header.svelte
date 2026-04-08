<script lang="ts">
  import {deal} from 'Store/InvestorFlowStore';
  import {inIframe} from 'Store/iframeStore';
</script>

{#if !$inIframe}
  <div class="header">
    <div class="logo" />
    <div class="title">
      <div class="company-title">{$deal.company.name}</div>
      <div class="deal-title">{$deal.title}</div>
    </div>
  </div>
{/if}

<style>
  .header {
    display: flex;
    flex-direction: row;
    justify-content: left;
  }

  .title {
    display: flex;
    flex-direction: column;
    justify-content: left;
    margin-left: 2rem;
  }

  .header {
    flex-direction: column;
    align-items: center;
  }

  .title {
    font-size: 1.5rem;
    font-weight: 400;
    line-height: 2rem;
  }

  .company-title {
    font-weight: 400;
    font-size: 2.25rem;
    line-height: 2.75rem;
    letter-spacing: -0.02em;
    color: #101828;
  }

  .deal-title {
    font-weight: 400;
    font-size: 1.125rem;
    line-height: 2rem;
    text-transform: uppercase;
    color: #667085;
    margin-bottom: 1.5rem;
  }
</style>
