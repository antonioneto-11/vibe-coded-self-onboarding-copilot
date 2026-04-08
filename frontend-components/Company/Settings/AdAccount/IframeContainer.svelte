<script lang="ts">
  import Spinner from 'Components/Common/Spinner.svelte';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import {tick, onMount} from 'svelte';
  import {getElementById} from 'Utility/document';

  export let iframeUrl: string;
  export let loading: boolean = false;
  export let iframeLoaded: boolean = false;
  export let shouldAutoLoad: boolean = false;

  let hasAttemptedLoad = false;
  let iframeContainer: HTMLElement | null = null;
  const iframeContainerId = 'iframe-container';

  onMount(() => {
    iframeContainer = getElementById(iframeContainerId);
  });

  $: if (shouldAutoLoad && !hasAttemptedLoad) {
    loadIframe();
  }

  $: if (!shouldAutoLoad) {
    resetState();
  }

  const resetState = () => {
    hasAttemptedLoad = false;
    loading = false;
    iframeLoaded = false;
    if (iframeContainer) {
      iframeContainer.innerHTML = '';
    }
  };

  const loadIframe = async () => {
    if (hasAttemptedLoad || !shouldAutoLoad) return;

    loading = true;
    iframeLoaded = false;
    hasAttemptedLoad = true;

    await tick();

    if (!iframeContainer) {
      iframeContainer = getElementById(iframeContainerId);
    }

    if (!iframeContainer) {
      setTimeout(() => {
        iframeContainer = getElementById(iframeContainerId);
        if (iframeContainer && shouldAutoLoad) {
          actuallyLoadIframe();
        } else {
          loading = false;
        }
      }, 500);
      return;
    }

    actuallyLoadIframe();
  };

  const actuallyLoadIframe = () => {
    if (!iframeContainer || !shouldAutoLoad) {
      loading = false;
      return;
    }

    iframeContainer.innerHTML = '';

    const iframe = document.createElement('iframe');
    let loadTimeout: ReturnType<typeof setTimeout> | null = null;

    const clearLoadTimeout = () => {
      if (loadTimeout) {
        clearTimeout(loadTimeout);
        loadTimeout = null;
      }
    };

    loadTimeout = setTimeout(() => {
      if (loading && shouldAutoLoad) {
        loading = false;
        iframeLoaded = false;
      }
    }, 8000);

    iframe.onload = () => {
      clearLoadTimeout();
      if (shouldAutoLoad) {
        loading = false;
        iframeLoaded = true;
      }
    };

    iframe.onerror = () => {
      clearLoadTimeout();
      if (shouldAutoLoad) {
        loading = false;
        iframeLoaded = false;
      }
    };

    iframe.src = iframeUrl;
    iframe.width = '100%';
    iframe.height = '1000px';
    iframe.style.border = '0';
    iframe.style.display = 'block';
    iframe.title = 'Leadsie';
    iframe.frameBorder = '0';
    iframe.allowFullscreen = true;

    iframeContainer.appendChild(iframe);
  };

  const retryLoad = () => {
    hasAttemptedLoad = false;
    loadIframe();
  };

  export const triggerLoad = () => {
    hasAttemptedLoad = false;
    setTimeout(() => {
      loadIframe();
    }, 100);
  };
</script>

<div>
  {#if loading}
    <div class="flex flex-col justify-center items-center py-8">
      <div class="flex items-center mb-4">
        <Spinner size="sm" />
        <span class="ml-2">Loading advertising account...</span>
      </div>
      <Button
        size="sm"
        on:click={() => {
          loading = false;
          iframeLoaded = true;
        }}
      >
        Cancel Loading
      </Button>
    </div>
  {:else if !iframeLoaded && hasAttemptedLoad}
    <div class="flex flex-col justify-center items-center py-8">
      <p class="text-gray-600 mb-4">Failed to load advertising account.</p>
      <Button size="sm" on:click={retryLoad}>Retry</Button>
    </div>
  {/if}

  <div
    id="iframe-container"
    class:hidden={loading || (!iframeLoaded && hasAttemptedLoad)}
    style="min-height: 1000px; width: 100%;"
  />
</div>
