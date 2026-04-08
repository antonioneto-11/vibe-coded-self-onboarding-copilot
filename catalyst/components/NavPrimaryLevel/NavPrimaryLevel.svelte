<script lang="ts">
  import {cn} from 'Catalyst/cn';
  import {type NavPrimaryLevelProps, navPrimaryLevelTvProps} from '.';

  type $$Props = NavPrimaryLevelProps;

  export let collapse: NavPrimaryLevelProps['collapse'] = false;

  $: navPrimaryLevelTvSlots = navPrimaryLevelTvProps();

  $: klass = $$restProps.class;
</script>

<section
  {...$$restProps}
  class={cn(navPrimaryLevelTvSlots.base(), klass)}
  data-name="nav-primary-level"
>
  <header
    class={cn(
      navPrimaryLevelTvSlots.header(),
      collapse && 'px-[--nav-primary-level-variants-collapse-true-header-px]'
    )}
    data-testid="nav-primary-level-header"
  >
    <slot name="header" />
  </header>
  <nav
    data-testid="nav-primary-level-content"
    class="styled-scrollbar overflow-y-scroll"
  >
    <slot />
  </nav>
  <footer
    class={cn(
      navPrimaryLevelTvSlots.footer(),
      collapse && 'px-[--nav-primary-level-variants-collapse-true-footer-px]'
    )}
    data-testid="nav-primary-level-footer"
  >
    <slot name="footer" />
  </footer>
</section>
