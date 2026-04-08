<script lang="ts">
  import {type ComponentProps} from 'svelte';

  import {createCollapsingElement} from 'Utility/element/collapseElement';

  import Badge from 'Catalyst/components/Badge/Badge.svelte';
  import {IconButton} from 'Catalyst/components/IconButton';
  import {Modal} from 'Catalyst/components/Modal';
  import {Button} from 'Catalyst/components/Button';

  export let name: string;
  export let newMemberLabel: string;
  export let badgeLabel: ComponentProps<Badge>['label'];
  export let badgeSemantic: ComponentProps<Badge>['semantic'];
  export let canCollapse: boolean;
  export let canRemove: boolean;
  export let onRemove: Function;
  export let removalTitle: string;
  export let removalDescription: string;
  export let removalConfirmation: string;
  export let dataTestId: string = 'collapsible-item';

  let isPersisted = false;
  let isRemovalModalOpen = false;

  const {elementState, collapseElement, openElement} = createCollapsingElement(
    () => (isPersisted = true)
  );

  const closeElement = () => elementState.close();

  const remove = () => {
    onRemove();
    isRemovalModalOpen = false;
    closeElement();
  };
</script>

<div
  class="rounded-2xl w-full !border !border-[#eaecf0]"
  use:collapseElement={canCollapse && !isRemovalModalOpen}
>
  <div class="p-6 gap-6 flex flex-col">
    {#if isPersisted}
      <div class="flex justify-between items-center">
        <div class="flex items-center" data-testid="name-block">
          <span
            class="font-medium text-[#1d2939] text-sm mr-3"
            data-testid="name-block-name">{name}</span
          >
          <Badge label={badgeLabel} semantic={badgeSemantic} />
        </div>
        <IconButton
          data-testid="collapse-button"
          icon={$elementState.open
            ? 'keyboard_arrow_up'
            : 'keyboard_arrow_down'}
          size="sm"
          on:click={() => ($elementState.open ? closeElement() : openElement())}
        />
      </div>
    {/if}

    <div
      class={$elementState.open ? 'gap-6 flex flex-col' : 'hidden'}
      data-testid="{dataTestId}-open-container"
    >
      {#if !isPersisted}
        <div class="flex justify-between items-center">
          <h2
            class="font-medium text-[#1d2939] text-base leading-5"
            data-testid="new-member-title"
          >
            {newMemberLabel}
          </h2>
          {#if canRemove}
            <IconButton
              data-testid="close-button"
              icon="close"
              size="sm"
              on:click={() => remove()}
            />
          {/if}
        </div>
      {/if}

      <h2 class="font-medium text-[#1d2939] text-base leading-5">
        General information
      </h2>

      <slot />
    </div>
  </div>

  {#if $elementState.open}
    {#if isPersisted && canRemove}
      <div
        class="flex justify-between items-center p-6 !border-t !border-[#eaecf0]"
        data-testid="removal-block"
      >
        <div class="flex flex-col">
          <span class="font-medium text-[#D92D20] text-sm mb-2">
            {removalTitle}
          </span>
          <span class="font-normal text-[#475467] text-xs leading-5">
            {removalDescription}
          </span>
        </div>
        <IconButton
          data-testid="remove-button"
          icon="keyboard_arrow_right"
          size="sm"
          on:click={() => (isRemovalModalOpen = true)}
        />
      </div>
    {/if}
  {/if}
</div>

<Modal bind:open={isRemovalModalOpen} title={removalTitle} size="xs">
  <svelte:fragment slot="body">
    <p class="text-base leading-6 py-4 px-10">
      {removalConfirmation}
    </p>
  </svelte:fragment>

  <svelte:fragment slot="footer">
    <Button
      data-testid="cancel-removal-button"
      style="outlined"
      label="Cancel"
      size="md"
      on:click={() => (isRemovalModalOpen = false)}
    />
    <Button
      data-testid="confirm-removal-button"
      style="filled"
      label={removalTitle}
      size="md"
      on:click={() => remove()}
    />
  </svelte:fragment>
</Modal>
