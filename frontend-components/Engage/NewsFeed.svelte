<script lang="ts">
  import Card from 'Components/Engage/Card.svelte';
  import CompanyCard from 'Components/Engage/CompanyCard.svelte';
  import type {PublicInfo} from 'Store/engageStore';
  import {entitiesStore} from 'Store/engageStore';
  import {stepStore} from 'Store/engage/issuer/CompanyCommunicationsStore';
  import UpcomingEventsCard from 'Components/Engage/webinars/UpcomingEventsCard.svelte';
  import WebinarContainer from 'Components/Engage/webinars/WebinarContainer.svelte';
  import {upcomingWebinarsStore, liveWebinarsStore} from 'Store/engageStore';

  export let currentCompany = '';
  export let logo: string = '';
  export let companyUrl: string = '';
  export let companyPublicInfo: PublicInfo;

  stepStore.set('post_news_feed');
</script>

<div class="main-newsfeed" data-testid="main-newsfeed">
  <div class="body-newsfeed" data-testid="body-newsfeed">
    <div class="row">
      <div class="col-lg-4 col-md-3 col-sm-12 col-12">
        <CompanyCard {companyUrl} {companyPublicInfo} />
        {#if $upcomingWebinarsStore.length > 0}
          <UpcomingEventsCard />
        {/if}
      </div>
      <div class="col-lg-8 col-md-9 col-sm-12 col-12">
        {#if $upcomingWebinarsStore.length > 0 || $liveWebinarsStore.length > 0}
          <WebinarContainer />
        {/if}
        {#if $entitiesStore.length > 0}
          {#each $entitiesStore as entity}
            <Card
              companyLogo={logo}
              companyName={currentCompany}
              feedEntity={entity}
            />
          {/each}
        {:else}
          <span class="notice">No news available at this moment.</span>
        {/if}
      </div>
    </div>
  </div>
</div>

<style>
  .main-newsfeed {
    background-color: #f5f8fd;
    min-height: 15.625rem;
    margin-top: 1.5rem;
  }

  .body-newsfeed {
    max-width: 58.75rem;
    width: 100%;
    height: auto;
    min-height: 6.25rem;
    margin: auto;
    background-color: #f5f8fd;
  }

  .notice {
    display: flex;
    justify-content: center;
    font-size: 0.875rem;
    color: #262626;
    margin-top: 1.25rem;
  }
</style>
