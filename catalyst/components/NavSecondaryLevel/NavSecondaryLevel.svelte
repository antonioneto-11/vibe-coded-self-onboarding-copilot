<script lang="ts">
  import {cn} from 'Catalyst/cn';
  import {type NavSecondaryLevelProps, navSecondaryLevelTvProps} from '.';

  type $$Props = NavSecondaryLevelProps;

  export let collapse: NavSecondaryLevelProps['collapse'] =
    navSecondaryLevelTvProps.defaultVariants.collapse;

  $: navSecondaryLevelTvSlots = navSecondaryLevelTvProps({collapse});

  $: klass = $$restProps.class;
</script>

<section
  {...$$restProps}
  class={cn(navSecondaryLevelTvSlots.base(), klass)}
  data-name="nav-secondary-level"
>
  <header
    class={navSecondaryLevelTvSlots.header()}
    data-testid="nav-secondary-level-header"
  >
    <slot name="header" />
  </header>
  {#if !collapse}
    <div
      class="resizing-h-fill styled-scrollbar overflow-y-scroll"
      data-testid="nav-secondary-level-content"
    >
      <slot />
    </div>
    <footer
      class={navSecondaryLevelTvSlots.footer()}
      data-testid="nav-secondary-level-footer"
    >
      <slot name="footer" />
    </footer>
  {/if}
</section>
