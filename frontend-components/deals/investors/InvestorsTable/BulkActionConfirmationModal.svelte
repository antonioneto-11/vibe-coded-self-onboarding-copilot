<script lang="ts">
  import {Modal} from 'Catalyst/components/Modal';
  import {Button} from 'Catalyst/components/Button';

  export let open: boolean = false;
  export let title: string = 'Confirm action';
  export let confirmationText: string = '';
  export let confirmButtonLabel: string = 'Confirm';
  export let confirmButtonDisabled: boolean = false;
  export let cancelButtonDisabled: boolean = false;
  export let onConfirm: () => void;
  export let onClose: () => void;
</script>

<Modal bind:open on:close={onClose} {title} size="sm">
  <div
    slot="body"
    class="flex flex-col gap-4 p-6 text-[var(--palettes-neutral-600)] font-normal"
  >
    <p class="text-sm leading-6">{@html confirmationText}</p>
  </div>
  <div slot="footer">
    <Button
      label="Cancel"
      style="outlined"
      on:click={onClose}
      disabled={cancelButtonDisabled}
      data-testid="bulk-action-cancel-button"
    />
    <Button
      label={confirmButtonLabel}
      style="filled"
      disabled={confirmButtonDisabled}
      on:click={onConfirm}
      data-testid="bulk-action-confirm-button"
    />
  </div>
</Modal>
