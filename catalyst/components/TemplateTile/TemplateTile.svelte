<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import {cn} from 'Catalyst/cn';
  import {Icon} from 'Catalyst/components/Icon';
  import {Button} from 'Catalyst/components/Button';
  import {
    type TemplateTileProps,
    templateTileTvProps,
    buildYourOwnTileLabels,
  } from '.';
  import {
    templateTileSlotsButtonPrimarySize,
    templateTileSlotsButtonSecondarySize,
    templateTileSlotsButtonPrimaryStyle,
    templateTileSlotsButtonSecondaryStyle,
    templateTileSlotsEmptyIconSize,
    templateTileSlotsEmptyIconDensity,
    templateTileSlotsEmptyIconGlyph,
  } from 'Catalyst/tokens/output/template-tile';

  type $$Props = TemplateTileProps;

  export let id: TemplateTileProps['id'];
  export let title: TemplateTileProps['title'] = 'Empty page';

  $: templateTileTvStyles = templateTileTvProps();
  $: klass = $$restProps.class;

  $: primaryButtonLabelText = $$slots.default ? 'Select' : 'Start Fresh';
  $: primaryButtonWidthStyles = $$slots.default
    ? 'w-full'
    : 'w-[--template-tile-slots-button-empty-width]';

  const dispatch = createEventDispatcher();

  const handleOnSelectButtonClick = () => {
    dispatch('selectClick', {id});
  };

  const handleOnPreviewButtonClick = () => {
    dispatch('previewClick', {id});
  };
</script>

<div
  class={cn(templateTileTvStyles.base(), klass)}
  data-testid="template-tile-base"
>
  <div class={cn(templateTileTvStyles.content())}>
    <slot>
      <div
        class={cn(templateTileTvStyles.emptyState())}
        data-testid="template-tile-empty-state"
      >
        <div class={cn(templateTileTvStyles.emptyIcon())}>
          <Icon
            name={templateTileSlotsEmptyIconGlyph}
            size={templateTileSlotsEmptyIconSize}
            density={templateTileSlotsEmptyIconDensity}
          />
        </div>
        <p class={cn(templateTileTvStyles.emptyTitle())}>
          <span>{$buildYourOwnTileLabels.title}</span>
        </p>
        <p class={cn(templateTileTvStyles.emptyDescription())}>
          {$buildYourOwnTileLabels.subtitle}
        </p>
      </div>
    </slot>
  </div>
  <p class={cn(templateTileTvStyles.title())}>
    <span>{title}</span>
  </p>

  <div class={cn(templateTileTvStyles.hoverActions())}>
    {#if $$slots.default}
      <Button
        data-testid="template-tile-preview-button"
        size={templateTileSlotsButtonSecondarySize}
        style={templateTileSlotsButtonSecondaryStyle}
        label="Preview"
        class="w-full"
        on:click={handleOnPreviewButtonClick}
      />
    {/if}
    <Button
      data-testid="template-tile-select-button"
      size={templateTileSlotsButtonPrimarySize}
      style={templateTileSlotsButtonPrimaryStyle}
      label={primaryButtonLabelText}
      class={primaryButtonWidthStyles}
      on:click={handleOnSelectButtonClick}
    />
  </div>
</div>
