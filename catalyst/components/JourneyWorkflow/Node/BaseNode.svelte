<script lang="ts">
  import {cn} from 'Catalyst/cn';
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import Tooltip from 'Catalyst/components/Tooltip/Tooltip.svelte';
  import {baseNodeTvProps, type BaseNodeProps} from '.';

  export let title: BaseNodeProps['title'] = '';
  export let subject: BaseNodeProps['subject'] = '';
  export let leadingIcon: BaseNodeProps['leadingIcon'] = '';
  export let type: BaseNodeProps['type'] = baseNodeTvProps.defaultVariants.type;
  export let onEdit: BaseNodeProps['onEdit'] = () => {};
  export let onPreview: BaseNodeProps['onPreview'] = () => {};
  export let isEditable: BaseNodeProps['isEditable'] = false;
  export let showActionButton: BaseNodeProps['showActionButton'] = false;
  export let warningTooltip: string = '';

  $: baseNodeTvSlots = baseNodeTvProps({
    type: type || baseNodeTvProps.defaultVariants.type,
  });

  $: klass = $$restProps.class;

  const warningIconId = `warning-icon-${Math.random()
    .toString(36)
    .slice(2, 9)}`;
</script>

<div {...$$restProps} class={cn(baseNodeTvSlots.mainContainer(), klass)}>
  {#if leadingIcon}
    <div class={baseNodeTvSlots.iconContainer()}>
      <Icon name={leadingIcon} size="20dp" />
    </div>
  {/if}
  <div class={baseNodeTvSlots.contentContainer()}>
    <div class="flex items-center gap-2">
      <span class={baseNodeTvSlots.subject()}>{subject}</span>
      {#if warningTooltip}
        <span id={warningIconId} class="flex items-center">
          <Icon
            name="info"
            size="16dp"
            class="text-[var(--palettes-info-500)]"
          />
        </span>
        <Tooltip triggeredBy="#{warningIconId}" label={warningTooltip} />
      {/if}
    </div>
    <span class={baseNodeTvSlots.title()}>
      {title}
    </span>
  </div>
  {#if showActionButton}
    <div class={baseNodeTvSlots.trailingIconContainer()}>
      {#if isEditable}
        <button
          class={baseNodeTvSlots.trailingIconButton()}
          on:click={onEdit}
          data-testid="edit-journey-node-action"
        >
          <Icon name="edit" size="24dp" />
        </button>
      {:else}
        <button
          class={baseNodeTvSlots.trailingIconButton()}
          on:click={onPreview}
          data-testid="preview-journey-node-action"
        >
          <Icon name="visibility" size="24dp" />
        </button>
      {/if}
    </div>
  {/if}
</div>
