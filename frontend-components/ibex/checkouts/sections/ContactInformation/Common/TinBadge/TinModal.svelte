<script lang="ts">
  import Modal from 'Catalyst/components/Modal/Modal.svelte';
  import TinHelpText from 'Components/ibex/checkouts/sections/ContactInformation/Common/TinBadge/TinHelpText.svelte';
  export let open: boolean = false;
  export let collectingTin: boolean;
  export let nationalId: string;
</script>

<Modal
  data-testid="data-collection-policy-modal"
  size="xs"
  title="Data Collection Policy"
  bind:open
  class="mt-12"
  on:close
>
  <svelte:fragment slot="body">
    <div class="modal-content">
      <div>
        <p><strong>About our data security</strong></p>
        <p>
          All information is privately sent and stored using highly secure
          methods (AES-256 encryption) and will be used for documentation
          completion and identity verification.
        </p>
      </div>

      {#if collectingTin}
        <div>
          <p class="font-semibold">
            We are required by law to collect this information.
          </p>
          <TinHelpText {nationalId} />
        </div>
      {/if}
    </div>
  </svelte:fragment>
</Modal>

<style lang="postcss">
  p {
    padding-top: 0.5rem;
    padding-bottom: 0.5rem;
  }

  .modal-content {
    font-family: Inter;
    font-weight: 400;
    font-size: 12px;
    line-height: 14.52px;
    letter-spacing: 0%;

    padding: 1rem;
    color: var(--palettes-neutral-775, #344054);
  }
</style>
