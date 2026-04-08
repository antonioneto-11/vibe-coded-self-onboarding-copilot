<script lang="ts">
  // Different company issuer portal tabs to show via SideBar component
  import Documents from './Documents/Documents.svelte';
  import FaQs from './FAQs/FAQs.svelte';
  import Portals from './Portals/Portals.svelte';
  import NewsFeed from 'Components/Company/NewsFeed/NewsFeed.svelte';
  import Settings from 'Components/Company/Settings/Settings.svelte';
  import Members from 'Components/Company/Members/Members.svelte';
  import Community from 'Components/Company/Community/Community.svelte';
  import ReservationContainer from 'Components/Company/Reservations/ReservationContainer.svelte';

  export let currentTab: string;
</script>

<div class="company-menu">
  {#if 'portals' === currentTab}
    <Portals />
  {:else if 'members' === currentTab}
    <Members />
  {:else if 'newsfeed' === currentTab}
    <NewsFeed />
  {:else if 'documents' === currentTab}
    <Documents />
  {:else if 'faqs' === currentTab}
    <FaQs />
  {:else if 'reservations' === currentTab}
    <ReservationContainer />
  {:else if 'settings' === currentTab}
    <Settings />
  {:else if 'community' === currentTab}
    <Community />
  {/if}
</div>
