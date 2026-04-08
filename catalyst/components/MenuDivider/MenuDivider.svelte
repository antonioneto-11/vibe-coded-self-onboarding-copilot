<script lang="ts">
  import {cn} from 'Catalyst/cn';
  import {menuDividerTvProps} from '.';

  const menuDividerTvSlots = menuDividerTvProps();

  const klass = $$restProps.class;
</script>

<li class={cn(menuDividerTvSlots.base(), klass)} data-testid="menu-divider" />
