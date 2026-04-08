<script lang="ts">
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import {getIcon} from 'Catalyst/utility/getIcon';
  import {activeDealStore} from 'Store/engage/issuer/CompanyDealsStore';
  import {getVisibleInvestLink} from 'Utility/companies/engage/portalUtilities';
  import {currentCompany} from 'Store/engage/issuer/CompanyStore';

  const trendingUpIcon = getIcon('whatshot');

  $: investLink = getVisibleInvestLink($activeDealStore, $currentCompany);
  $: isVisible = $activeDealStore.isVisible;
  $: titleText =
    isVisible && investLink
      ? 'Make Your First Investment!'
      : "You don't have any recent purchases";
</script>

<div
  class="flex justify-center items-center flex-col pt-[40px] pb-[40px] gap-[12px]"
  data-testid="empty-purchases-container"
>
  <Icon
    name={trendingUpIcon}
    class="text-[#29A197]"
    density={'compact'}
    size={'40dp'}
  />
  <div
    class="flex flex-col items-center text-center max-w-full md:max-w-[510px]"
  >
    <h2 class="title">{titleText}</h2>
    {#if isVisible && investLink}
      <p class="subtext" data-testid="subtitle-text">
        Start investing with us and be part of our growing community.
      </p>
      <a
        href={investLink}
        target="_blank"
        data-testid="new-invest-button"
        class="mt-3 btn btn-primary text-sm rounded-full"
      >
        Invest Now
      </a>
    {/if}
  </div>
</div>

<style lang="scss">
  .title {
    font-size: 24px;
    line-height: 2rem;
    color: #1d2939;
  }

  .subtext {
    font-size: 16px;
    line-height: 1.5rem;
    color: #475467;
  }
</style>
