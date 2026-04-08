<script lang="ts">
  import {addSchemeToUrl} from 'Utility/addSchemeToUrl';
  import type {PublicInfo} from 'Store/engageStore';
  export let companyUrl: string = '';
  export let companyPublicInfo: PublicInfo;

  const parsePublicInfo = {
    'Primary Industry': companyPublicInfo.primaryIndustry,
    'Last Deal': companyPublicInfo.lastDeal,
    Founded: companyPublicInfo.founded,
    'Company HQ': companyPublicInfo.companyHq,
    Employees: companyPublicInfo.employees,
    'Current Share Price': companyPublicInfo.sharePrice,
  };
</script>

<div class="main-companycard" data-testid="main-companycard">
  <div class="row">
    <div class="col-12">
      <div class="text-card">Company Overview</div>
      <div class="details">
        {#each Object.entries(parsePublicInfo) as [key, value]}
          {#if value}
            <div>
              <div class="text-left">{key}:</div>
              <div class="text-right">{value.substring(0, 20)}</div>
            </div>
          {/if}
        {/each}
      </div>
      <div class="button-url">
        {#if companyUrl.length === 0}
          Company Website
        {:else}
          <a href={addSchemeToUrl(companyUrl)}>Company Website</a>
        {/if}
      </div>
    </div>
  </div>
</div>

<style lang="postcss">
  .main-companycard {
    background-color: #ffffff;
    min-height: 5.625rem;
    width: 100%;
    height: auto;
    margin: auto;
    padding: 1rem;
    margin-bottom: 1rem;
  }

  .button-url {
    margin: auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    min-height: 2rem;
    background: #ffffff;
    border: 1px solid #d9d9d9;
    box-sizing: border-box;
    border-radius: 0.25rem;
    margin-top: 0.5rem;
    font-weight: 500;
    font-size: 0.875rem;
    line-height: 1.5rem;
    color: #262626;

    & a {
      text-align: center;
      padding: 0.4rem 1rem;
      height: 100%;
      width: 100%;
    }
  }

  .text-card {
    font-style: normal;
    font-weight: 600;
    font-size: 0.75rem;
    line-height: 1rem;
    text-transform: uppercase;
    color: #262626;
  }

  .details {
    font-size: 0.875rem;
    margin: 1rem 0rem 1.5rem 0rem;
    display: flex;
    flex-direction: column;
    color: #595959;
    font-weight: 500;
    line-height: 1.5rem;

    & .text-right {
      text-align: right;
      width: 48%;
      height: auto;
      position: relative;
      float: left;
    }

    & .text-left {
      text-align: left;
      width: 52%;
      height: auto;
      position: relative;
      float: left;
    }
  }
</style>
