<script lang="ts">
  import {Modal} from 'Catalyst/components/Modal';
  import {Button} from 'Catalyst/components/Button';

  export let open: boolean = false;
  export let title: string = '';
  export let message: string = '';
  export let textBody: string = '';
  export let confirmButtonLabel: string = '';
  export let testId: string = '';
  export let onConfirm: () => void;
  export let onClose: () => void;
</script>

<Modal bind:open on:close={onClose} {title} size="sm" data-testid={testId}>
  <div
    slot="body"
    class="flex flex-col gap-4 p-6 text-[var(--palettes-neutral-600)] font-normal"
  >
    <p class="text-base leading-6">{message}</p>
    <p class="text-xs leading-5">{textBody}</p>
  </div>
  <div slot="footer">
    <Button
      label="Cancel"
      style="outlined"
      on:click={onClose}
      data-testid={`${testId}-cancel-button`}
    />
    <Button
      label={confirmButtonLabel}
      style="filled"
      on:click={onConfirm}
      data-testid={`${testId}-confirm-button`}
    />
  </div>
</Modal>
