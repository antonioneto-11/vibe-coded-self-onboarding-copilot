<script lang="ts">
  import {Modal} from 'Catalyst/components/Modal';
  import {creativeModalStore} from 'Store/deals/cpt/creativeModalStore';

  export let open: boolean = false;
  export let imageUrl: string = '';
  export let campaignName: string = '';

  const handleClose = () => {
    creativeModalStore.reset();
  };
</script>

<Modal
  bind:open
  size="md"
  on:close={handleClose}
  title={campaignName}
  data-testid="creative-modal"
>
  <div slot="body" class="flex justify-center items-center p-6">
    {#if imageUrl}
      <img src={imageUrl} alt={campaignName} class="max-w-full max-h-full" />
    {/if}
  </div>
</Modal>
