<script lang="ts">
  import type {VideoPayload} from 'Types/ai/Elements/VideoElement';

  export let dfPayload: VideoPayload = null;
</script>

{#if dfPayload}
  <iframe
    height="315"
    src={dfPayload.url}
    title="YouTube video player"
    frameborder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowfullscreen
  />
{/if}
