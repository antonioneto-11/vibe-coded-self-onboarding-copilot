<script lang="ts">
  import {cn} from 'Catalyst/cn';
  import 'Catalyst/main.css';
  import 'Catalyst/tailwind.css';
  import {
    type CatalystConfig,
    ThemeContext,
  } from 'Catalyst/components/ThemeContext';
  import type {BrandColor, CssColor} from 'Catalyst/utility/theme';
  import {
    type NavigationContext,
    setNavigationContext,
  } from './navigationContext';

  export let brandColors: BrandColor[] = undefined;
  export let brandColor: CssColor = undefined;
  export let backgroundColor: CssColor = undefined;
  export let brandFontFamily: string = undefined;
  export let catalystConfig: CatalystConfig = undefined;
  export let overrideParentTheme: boolean = false;
  export let navigation: Partial<NavigationContext> = undefined;
  $: klass = $$restProps.class;

  setNavigationContext(navigation);
</script>

<ThemeContext
  {brandColors}
  {brandColor}
  {backgroundColor}
  {brandFontFamily}
  {catalystConfig}
  {overrideParentTheme}
>
  <div {...$$restProps} class={cn('catalyst-app', klass)}>
    <slot />
  </div>
</ThemeContext>
