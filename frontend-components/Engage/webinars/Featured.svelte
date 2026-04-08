<script lang="ts">
  import {onMount, onDestroy} from 'svelte';
  import CatalystApp from 'Catalyst/components/CatalystApp/CatalystApp.svelte';
  import type {WebinarSession} from 'Store/engageStore';
  import {createEventDispatcher} from 'svelte';

  export let webinar: WebinarSession;
  export let showLivestream = false;

  let timeLeft = '';
  let isLive = false;
  let intervalId: ReturnType<typeof setInterval>;
  const duration = webinar.duration ?? 60;
  const FIVE_MINUTES = 5 * 60 * 1000;
  const eventDate = new Date(webinar.estimated_started_at * 1000);
  const eventEndDate = new Date(eventDate.getTime() + duration * 60 * 1000);
  const minute = 60 * 1000;
  const hour = minute * 60;
  const day = hour * 24;
  const dispatch = createEventDispatcher();

  const updateCountdown = (): void => {
    const now = new Date();
    const diff = eventDate.getTime() - now.getTime();

    if (now >= eventEndDate) {
      if (!showLivestream) dispatch('dispatchLiveWebinar');
      isLive = false;
      showLivestream = false;
      if (intervalId) clearInterval(intervalId);
      return;
    }

    if (now >= eventDate && now < eventEndDate) {
      if (!showLivestream) dispatch('dispatchLiveWebinar');
      isLive = true;
      showLivestream = true;
      return;
    }

    if (diff <= FIVE_MINUTES && diff > 0) {
      if (!showLivestream) dispatch('dispatchLiveWebinar');
      showLivestream = true;
    }

    const days = Math.floor(diff / day);
    const hours = Math.floor((diff % day) / hour);
    const minutes = Math.floor((diff % hour) / minute);
    const seconds = Math.floor((diff % minute) / 1000);

    timeLeft = `${days}d ${hours}h ${minutes}m ${seconds}s`;
    return;
  };

  onMount(() => {
    updateCountdown();
    intervalId = setInterval(() => {
      updateCountdown();
    }, 1000);
  });

  onDestroy(() => {
    if (intervalId) clearInterval(intervalId);
  });
</script>

<CatalystApp>
  <div class="card">
    <div class="card-header">
      <div class="title">{webinar.title}</div>
      <div class="date">
        {eventDate}
      </div>
      {#if !isLive}
        <div class="countdown">
          <span class="countdown-label">
            {showLivestream ? 'Event starting soon:' : 'Time until event:'}
          </span>
          <span class="countdown-value">{timeLeft}</span>
        </div>
      {:else}
        <div class="live-indicator">
          <span class="live-badge"
            >Getting everything ready, wait a bit for the webinar to start</span
          >
        </div>
      {/if}
    </div>
    <div class="card-body">
      {@html webinar.description}
    </div>
  </div>
</CatalystApp>

<style lang="postcss">
  .card {
    background-color: #ffffff;
    border-radius: 0.25rem;
    margin-bottom: 1rem;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  }
  .card-header {
    padding: 1rem;
    border-bottom: 1px solid #f0f0f0;
  }
  .title {
    font-weight: 600;
    font-size: 1rem;
    color: #262626;
    margin-bottom: 0.5rem;
  }
  .date {
    font-size: 0.875rem;
    color: #595959;
    margin-bottom: 0.5rem;
  }
  .countdown {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-top: 0.5rem;
  }
  .countdown-label {
    font-size: 0.875rem;
    color: #595959;
  }
  .countdown-value {
    font-size: 1rem;
    font-weight: 600;
    color: #1890ff;
    background-color: #e6f7ff;
    padding: 0.25rem 0.5rem;
    border-radius: 0.25rem;
  }
  .live-indicator {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-top: 0.5rem;
  }
  .live-badge {
    font-size: 0.875rem;
    font-weight: 600;
    color: #ff4d4f;
    background-color: #fff1f0;
    padding: 0.25rem 0.5rem;
    border-radius: 0.25rem;
    border: 1px solid #ffccc7;
  }
  .card-body {
    padding: 1rem;
  }
</style>
