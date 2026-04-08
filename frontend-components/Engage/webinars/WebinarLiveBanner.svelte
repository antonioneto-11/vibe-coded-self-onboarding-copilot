<script>
  import {onMount} from 'svelte';

  export let webinarName = '';
  export let connectionLink = '';
  export let embedUrl = '';
  export let id = undefined;

  let iframeSrc;

  const validEmbed = embedUrl && id && connectionLink;

  onMount(() => {
    try {
      if (validEmbed) {
        iframeSrc = new URL(connectionLink);
        iframeSrc.searchParams.append('is_embedded_in_iframe', true);
        iframeSrc.searchParams.append('embed_url', embedUrl);
        const iframeContainer = document.querySelector(`iframe#room-id-${id}`);
        if (iframeContainer) {
          iframeContainer.src = iframeSrc.toString();
          iframeContainer.width = '100%';
          iframeContainer.height = '720px';
        }
      }
    } catch (error) {
      console.error('Error setting iframe src:', error);
    }
  });
</script>

{#if validEmbed}
  <iframe
    id="room-id-{id}"
    allow="autoplay; fullscreen"
    data-testid="webinar-live-iframe"
    title={webinarName}
  />
{/if}
{#if connectionLink}
  <div class="banner">
    <div class="decoration" />
    <div class="decoration-2" />

    <div class="content">
      <div class="info">
        <div class="live-indicator">
          <div class="pulse" />
          <span>LIVE NOW</span>
        </div>
        <span class="title">{webinarName}</span>
      </div>

      <button
        on:click={() => open(connectionLink, '_blank', 'noopener noreferrer')}
      >
        <span>Open in other tab</span>
        <svg viewBox="0 0 24 24" class="icon">
          <path
            d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          />
        </svg>
      </button>
    </div>
  </div>
{/if}

<style>
  .banner {
    background: linear-gradient(to right, #4f46e5, #7c3aed);
    border-radius: 0.5rem;
    padding: 1rem;
    margin-bottom: 1.5rem;
    position: relative;
    overflow: hidden;
    box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
  }

  .decoration {
    position: absolute;
    width: 8rem;
    height: 8rem;
    background: white;
    opacity: 0.1;
    border-radius: 50%;
    top: 0;
    right: 0;
    transform: translate(4rem, -4rem);
  }

  .decoration-2 {
    position: absolute;
    width: 6rem;
    height: 6rem;
    background: white;
    opacity: 0.1;
    border-radius: 50%;
    bottom: 0;
    left: 0;
    transform: translate(-3rem, 3rem);
  }

  .content {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    color: white;
  }

  .info {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .live-indicator {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .pulse {
    height: 0.5rem;
    width: 0.5rem;
    background: #ef4444;
    border-radius: 50%;
    position: relative;
  }

  .pulse::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: #ef4444;
    animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;
  }

  .title {
    font-weight: 600;
  }

  button {
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.2);
    padding: 0.5rem 1rem;
    border-radius: 0.375rem;
    color: white;
    font-size: 0.875rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    transition: background-color 0.3s;
  }

  button:hover {
    background: rgba(255, 255, 255, 0.2);
  }

  .icon {
    width: 1rem;
    height: 1rem;
  }

  @keyframes ping {
    75%,
    100% {
      transform: scale(2);
      opacity: 0;
    }
  }
</style>
