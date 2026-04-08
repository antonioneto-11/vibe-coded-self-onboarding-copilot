<script lang="ts">
  import Badge from 'Components/Common/Badge/Badge.svelte';
  import ViewAllButton from './ViewAllButton.svelte';

  export let uploadCount: number = 0;
  export let showViewAllButton: boolean = true;
</script>

<div
  class="d-flex justify-content-between mt-2 text-lowercase"
  data-testid="upload-info-bar"
>
  <Badge
    text={`${uploadCount} file${uploadCount === 1 ? '' : 's'} uploaded`}
    capitalize={false}
  />
  {#if showViewAllButton}
    <ViewAllButton on:click />
  {/if}
</div>
