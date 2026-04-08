<script lang="ts">
  import {upcomingWebinarsStore, liveWebinarsStore} from 'Store/engageStore';
  import Featured from './Featured.svelte';
  import WebinarLiveBanner from './WebinarLiveBanner.svelte';
  import {checkLiveWebinar} from 'Utility/companies/webinars/portalWebinars';

  let intervalId: ReturnType<typeof setInterval>;

  const onDispatchLiveWebinar = async (): Promise<void> => {
    startCheckingUntilLive();
  };

  const startCheckingUntilLive = async (): Promise<void> => {
    if ($liveWebinarsStore.length === 0) {
      await checkLiveWebinar();
      intervalId = setTimeout(() => {
        startCheckingUntilLive();
      }, 10000);
    } else {
      clearTimeout(intervalId);
    }
  };
</script>

{#if $liveWebinarsStore.length > 0}
  {#each $liveWebinarsStore as webinar}
    <WebinarLiveBanner
      webinarName={webinar.title}
      connectionLink={webinar.connection_link}
      embedUrl={webinar.embed_url}
      id={webinar.id}
    />
  {/each}
{/if}
{#if $upcomingWebinarsStore.length > 0 && $liveWebinarsStore.length === 0}
  {#each $upcomingWebinarsStore as webinar}
    {#if webinar.is_registered}
      <Featured {webinar} on:dispatchLiveWebinar={onDispatchLiveWebinar} />
    {/if}
  {/each}
{/if}
