<script lang="ts">
  import {Modal} from 'Catalyst/components/Modal';
  import {Button} from 'Catalyst/components/Button';
  import type {ConfirmationModalProps} from '.';

  export let open: ConfirmationModalProps['open'] = false;
  export let title: ConfirmationModalProps['title'] = '';
  export let message: ConfirmationModalProps['message'] = '';
  export let textBody: ConfirmationModalProps['textBody'] = '';
  export let onConfirm: ConfirmationModalProps['onConfirm'];
  export let onClose: ConfirmationModalProps['onClose'];
  export let confirmButtonLabel: ConfirmationModalProps['confirmButtonLabel'] =
    '';
  export let cancelButtonLabel: ConfirmationModalProps['cancelButtonLabel'] =
    'Cancel';
  export let size: ConfirmationModalProps['size'] = 'sm';
</script>

<Modal
  bind:open
  on:close={onClose}
  {title}
  {size}
  data-testid={$$restProps['data-testid'] || 'confirmation-modal'}
>
  <div
    slot="body"
    class="flex flex-col gap-4 p-6 text-[var(--palettes-neutral-600)] font-normal"
  >
    <p class="text-base leading-6">{message}</p>
    {#if textBody}
      <p class="text-xs leading-5">{textBody}</p>
    {/if}
  </div>
  <div slot="footer">
    <Button
      label={cancelButtonLabel}
      style="outlined"
      on:click={onClose}
      data-testid={`${
        $$restProps['data-testid'] || 'confirmation-modal'
      }-cancel-button`}
    />
    <Button
      label={confirmButtonLabel}
      style="filled"
      on:click={onConfirm}
      data-testid={`${
        $$restProps['data-testid'] || 'confirmation-modal'
      }-confirm-button`}
    />
  </div>
</Modal>
