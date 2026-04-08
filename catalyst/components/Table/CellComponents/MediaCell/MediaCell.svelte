<script context="module" lang="ts">
  import {onMount} from 'svelte';

  import {processMediaUrl} from 'Utility/file/mediaUrl';
  import {alertStore} from 'Store/LocalAlertStore';
  import SkeletonLoader from 'Catalyst/components/SkeletonLoader/SkeletonLoader.svelte';

  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import {creativeModalStore} from 'Store/deals/cpt/creativeModalStore';
</script>

<script lang="ts">
  export let mediaUrl: string | null;
  export let campaignName: string = '';
  export let disablePreview: boolean = false;

  let loading: boolean = true;
  let hotlinkUrl: string | null = null;
  let isCreativeEmbeddable: boolean = false;

  const openMediaUrl = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // Don't open preview if disabled
    if (disablePreview) {
      return;
    }

    if (hotlinkUrl) {
      if (isCreativeEmbeddable) {
        creativeModalStore.open(hotlinkUrl, campaignName);
      } else {
        window.open(hotlinkUrl, '_blank');
      }
    }
  };

  onMount(async () => {
    loading = true;

    if (!mediaUrl) {
      loading = false;
      return;
    }

    try {
      const result = await processMediaUrl(mediaUrl);

      hotlinkUrl = result.hotlinkUrl;
      isCreativeEmbeddable = result.isCreativeEmbeddable;
    } catch (error) {
      alertStore.setError(error);
    } finally {
      loading = false;
    }
  });
</script>

<div>
  {#if loading}
    <SkeletonLoader class="w-[2rem] h-[2rem]" />
  {:else}
    <button
      class="border border-[--palettes-slate-blue-75] rounded w-[2rem] h-[2rem] flex items-center justify-center bg-[--palettes-slate-blue-25]"
      aria-label="Open media"
      disabled={disablePreview}
      on:click={openMediaUrl}
    >
      {#if hotlinkUrl}
        {#if isCreativeEmbeddable}
          <img src={hotlinkUrl} alt="Media" />
        {:else}
          <Icon name="video_file" size="24dp" />
        {/if}
      {:else}
        <Icon
          name="hide_image"
          size="24dp"
          class="text-[--palettes-slate-blue-300]"
        />
      {/if}
    </button>
  {/if}
</div>
