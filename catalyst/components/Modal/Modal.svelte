<script lang="ts">
  import {Modal} from 'flowbite-svelte';
  import {createEventDispatcher} from 'svelte';
  import {cn} from 'Catalyst/cn';
  import {IconButton} from 'Catalyst/components/IconButton';
  import {
    modalSlotsCloseButtonGlyph,
    modalSlotsCloseButtonSize,
    modalSlotsCloseButtonStyle,
  } from 'Catalyst/tokens/output/modal/modal';
  import {type ModalProps, modalTvProps} from '.';

  export let open: ModalProps['open'] = false;
  export let size: ModalProps['size'] = modalTvProps.defaultVariants.size;
  export let overflow: ModalProps['overflow'] =
    modalTvProps.defaultVariants.overflow;
  export let title: string = 'Modal Title';
  export let bodyClass: string = 'overflow-y-auto';

  $: modalTvSlots = modalTvProps({size, overflow});

  $: klass = $$restProps.class;

  $: isFooterPresent = $$slots.footer;

  const dispatchEvent = createEventDispatcher();
</script>

<Modal
  {...$$restProps}
  bind:open
  backdropClass={cn(modalTvSlots.backdrop())}
  {bodyClass}
  class={cn(modalTvSlots.base())}
  dialogClass={cn(modalTvSlots.dialog(), klass)}
  footerClass={cn(isFooterPresent && modalTvSlots.footer())}
  headerClass={cn(modalTvSlots.header())}
  outsideclose
  data-testid={$$restProps['data-testid'] || 'modal-base'}
  on:close
>
  <svelte:fragment slot="header">
    <span class={modalTvSlots.title()}>
      <span class="title-modal">
        {title}
      </span>
    </span>
    <IconButton
      icon={modalSlotsCloseButtonGlyph}
      size={modalSlotsCloseButtonSize}
      style={modalSlotsCloseButtonStyle}
      on:click={() => {
        open = false;
        dispatchEvent('close');
      }}
    />

    {#if $$slots.sub_header}
      <div class="m-0 basis-full pr-[--modal-slots-header-content-pr]">
        <slot name="sub_header" />
      </div>
    {/if}
  </svelte:fragment>
  <slot name="body" />
  <svelte:fragment slot="footer">
    {#if isFooterPresent}
      <slot name="footer" />
    {/if}
  </svelte:fragment>
</Modal>
