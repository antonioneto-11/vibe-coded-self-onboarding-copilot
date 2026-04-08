<script lang="ts">
  import type {Writable} from 'svelte/store';
  import {writable} from 'svelte/store';
  import {setContext, getContext} from 'svelte';
  import {generatePalette, formatStyleString} from 'Catalyst/utility/theme';
  import type {CssColor, BrandColor, Background} from 'Catalyst/utility/theme';
  import type {CatalystConfig, ThemeContextProps} from '.';
  import {isEqual} from 'lodash';

  export let brandColor: ThemeContextProps['brandColor'] = undefined;
  export let brandColors: ThemeContextProps['brandColors'] = [];
  export let backgroundColor: ThemeContextProps['backgroundColor'] = undefined;
  export let brandFontFamily: ThemeContextProps['brandFontFamily'] = undefined;
  export let overrideParentTheme: boolean = false;
  export let catalystConfig: ThemeContextProps['catalystConfig'] = undefined;

  $: formattedBrandColors = brandColor
    ? [
        {
          key: 'brand-color',
          value: brandColor,
        },
      ]
    : brandColors;

  const brandColorsStore = writable<BrandColor[]>([]);
  const backgroundColorStore = writable<Background>();
  const brandFontFamilyStore = writable<string>();
  const configStore = writable<CatalystConfig>();
  const theme = writable<Record<string, CssColor>>({});

  let palette: Record<string, CssColor> | undefined;

  const parentTheme = getContext<Writable<Record<string, CssColor>>>('theme');
  const parentBrandFontFamily = getContext<Writable<string>>('brandFontFamily');
  const parentConfig = getContext<Writable<CatalystConfig>>('catalystConfig');

  $: hasParentTheme = !!parentTheme;
  $: emptyParentTheme = parentTheme && Object.keys($parentTheme).length === 0;
  $: hasParentBrandFontFamily = !!parentBrandFontFamily;
  $: emptyParentBrandFontFamily =
    parentBrandFontFamily && $parentBrandFontFamily === '';
  $: hasParentConfig = !!parentConfig;
  $: emptyParentConfig =
    parentConfig && (!$parentConfig || Object.keys($parentConfig).length === 0);

  $: if (!hasParentBrandFontFamily || emptyParentBrandFontFamily) {
    brandFontFamilyStore.set(brandFontFamily || '');
  }

  $: if (catalystConfig && (!hasParentConfig || emptyParentConfig)) {
    configStore.set(catalystConfig);
  }

  // if there is no parent theme in context, or the parent theme is empty, or we are overriding the parent theme
  // attempt to generate a new theme and set it in the theme store
  $: if (!hasParentTheme || emptyParentTheme || overrideParentTheme) {
    // if the brand colors are passed as props and the brand colors store is empty, or the brand colors are different, set the brand colors store
    if (
      formattedBrandColors.length > 0 &&
      ($brandColorsStore?.length === 0 ||
        !isEqual(formattedBrandColors, $brandColorsStore))
    ) {
      backgroundColorStore.set(backgroundColor);
      brandColorsStore.set(formattedBrandColors);
    }

    // generate a new theme and set in the theme store
    palette =
      $brandColorsStore?.length > 0 &&
      generatePalette($brandColorsStore, $backgroundColorStore);
    theme.set(palette || {});
  }

  // if there is no parent theme in context or we are overriding the parent theme or the palette is generated and the parent theme is empty
  // set the context
  $: if (
    !hasParentTheme ||
    overrideParentTheme ||
    (palette && emptyParentTheme)
  ) {
    setContext('brandColors', brandColorsStore);
    setContext('backgroundColor', backgroundColorStore);
    setContext('theme', theme);
  }

  $: if (
    !hasParentBrandFontFamily ||
    overrideParentTheme ||
    (hasValidFontFamily && emptyParentBrandFontFamily)
  ) {
    setContext('brandFontFamily', brandFontFamilyStore);
  }

  $: if (!hasParentConfig || overrideParentTheme || hasValidConfig) {
    setContext('catalystConfig', configStore);
  }

  $: hasValidConfig = $configStore && Object.keys($configStore).length > 0;
  $: hasValidFontFamily =
    $brandFontFamilyStore && $brandFontFamilyStore.trim() !== '';
  $: shouldRenderThemeDiv = palette || hasValidFontFamily;
  $: themeFontFamily = hasValidFontFamily ? $brandFontFamilyStore : undefined;
</script>

{#if shouldRenderThemeDiv}
  <div
    style={formatStyleString(palette)}
    style:--theme-font-family={themeFontFamily}
  >
    <slot />
  </div>
{:else}
  <slot />
{/if}

<style lang="postcss">
  :global(.gap-40dp) {
    gap: 1rem;
  }
  :global(.gap-56dp) {
    gap: 2rem;
  }

  :global(.padding-40dp) {
    padding-top: 0.5rem;
    padding-bottom: 1rem;
  }
  :global(.padding-56dp) {
    padding-top: 0.5rem;
    padding-bottom: 1rem;
  }
</style>
