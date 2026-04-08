<script lang="ts">
  import {onMount} from 'svelte';
  import TabBar from 'Components/Company/NewsFeed/TabBar.svelte';
  import {
    type CompanyParams,
    companyFlags,
    currentCompany,
  } from 'Store/companiesStore';
  import {newStyleStore} from 'Store/newStyleStore';
  import {currentUserId} from 'Store/companiesStore';

  export let companyParams: CompanyParams = {} as CompanyParams;
  export let isUnifiedIssuerNavFlagEnabled = false;
  export let userId = 0;

  $: isLoading = isUnifiedIssuerNavFlagEnabled
    ? !$companyFlags && !$currentCompany
    : false;

  onMount(async () => {
    if (isUnifiedIssuerNavFlagEnabled) {
      newStyleStore.set(isUnifiedIssuerNavFlagEnabled);
      companyFlags.set(companyParams.flags);
      currentCompany.set(companyParams.currentCompany);
      currentUserId.set(userId);
    }
  });
</script>

{#if !isLoading}
  <div class="news-feed" data-testid="news-feed">
    <div class="news-feed-container">
      {#if !$newStyleStore}
        <div class="content-tab-header">
          {#if $companyFlags.enableEmailEditor}
            <h2 class="title">Updates</h2>
            <p class="subtitle">
              Share company updates such as news, social media posts, blog
              articles and more through email and updates feed posting.
            </p>
          {:else}
            <h2 class="title">News Releases</h2>
            <p class="subtitle">Share news with your audience.</p>
          {/if}
        </div>
      {/if}
      <div class="newsfeed-tabs">
        <TabBar forceOldStyle={true} />
      </div>
    </div>
  </div>
{/if}

<style lang="postcss">
  .newsfeed-tabs {
    margin: 1rem 0rem 1rem 0rem;
  }

  .news-feed-container {
    display: flex;
    flex-direction: column;
    background-color: #fcfcfd;
    border-radius: 0.25rem;
  }
</style>
