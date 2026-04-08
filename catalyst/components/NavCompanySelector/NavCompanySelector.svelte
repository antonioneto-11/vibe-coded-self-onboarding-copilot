<script lang="ts">
  import {cn} from 'Catalyst/cn';
  import {Avatar} from 'Catalyst/components/Avatar';
  import {Icon} from 'Catalyst/components/Icon';
  import {
    navCompanySelectorSlotsAvatarRounded,
    navCompanySelectorSlotsAvatarSize,
    navCompanySelectorSlotsTrailingIconDensity,
    navCompanySelectorSlotsTrailingIconSize,
    navCompanySelectorVariantsTypeButtonTrailingIconGlyph,
    navCompanySelectorVariantsTypeDropdownTrailingIconGlyph,
  } from 'Catalyst/tokens/output/navigation/nav-company-selector';
  import {type NavCompanySelectorProps, navCompanySelectorTvProps} from '.';

  type $$Props = NavCompanySelectorProps;

  export let collapse: NavCompanySelectorProps['collapse'] = false;
  export let type: NavCompanySelectorProps['type'] = 'button';
  export let selectedContext: NavCompanySelectorProps['selectedContext'] = {};

  $: navCompanySelectorTvSlots = navCompanySelectorTvProps({collapse});

  $: klass = $$restProps.class;
</script>

<!-- svelte-ignore a11y-no-static-element-interactions -->
<div>
  <button
    class={cn(
      navCompanySelectorTvSlots.base(),
      collapse
        ? `
        px-[--nav-company-selector-variants-collapse-true-base-px]
        py-[--nav-company-selector-variants-collapse-true-base-py]
      `
        : 'w-[15.5rem]',
      klass
    )}
    on:blur
    on:change
    on:click
    on:focus
    on:keydown
    on:keyup
    on:mouseenter
    on:mouseleave
    data-testid="nav-context-switcher-button"
  >
    <Avatar
      class="shrink-0"
      rounded={!!JSON.parse(navCompanySelectorSlotsAvatarRounded)}
      size={navCompanySelectorSlotsAvatarSize}
      src={selectedContext.logo}
    />
    {#if !collapse}
      <div class={navCompanySelectorTvSlots.content()}>
        <div class={navCompanySelectorTvSlots.header()}>
          <span>{selectedContext.type}</span>
        </div>
        <div class={navCompanySelectorTvSlots.label()}>
          <span>{selectedContext.name}</span>
        </div>
      </div>
      <div class={navCompanySelectorTvSlots.iconWrapper()}>
        <Icon
          density={navCompanySelectorSlotsTrailingIconDensity}
          name={type === 'button'
            ? navCompanySelectorVariantsTypeButtonTrailingIconGlyph
            : navCompanySelectorVariantsTypeDropdownTrailingIconGlyph}
          size={navCompanySelectorSlotsTrailingIconSize}
        />
      </div>
    {/if}
  </button>

  <slot />
</div>
