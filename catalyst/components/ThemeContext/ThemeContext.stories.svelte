<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {ThemeContext} from '.';

  export const meta = {
    title: 'Utilities/ThemeContext',
    component: ThemeContext,
  };
</script>

<script lang="ts">
  import {getContext} from 'svelte';
  import {Button} from 'Catalyst/components/Button';
  import type {Writable} from 'svelte/store';
  import type {BrandColor, Background, CssColor} from 'Catalyst/utility/theme';
  import SelectInput from '../SelectInput/SelectInput.svelte';
  import type {CatalystConfig, Size, Style} from '.';

  const themeContext = getContext<Writable<Record<string, string>>>('theme');
  const brandColorStore = getContext<Writable<BrandColor[]>>('brandColors');
  const backgroundColorStore =
    getContext<Writable<Background>>('backgroundColor');
  const brandFontFamilyStore = getContext<Writable<string>>('brandFontFamily');
  const configStore = getContext<Writable<CatalystConfig>>('catalystConfig');

  $: $brandColorStore &&
    window.localStorage.setItem(
      'storybook_brand_color',
      JSON.stringify($brandColorStore)
    );
  $: $backgroundColorStore &&
    window.localStorage.setItem(
      'storybook_background_color',
      $backgroundColorStore
    );
  $: $brandFontFamilyStore &&
    window.localStorage.setItem('storybook_font_family', $brandFontFamilyStore);
  $: $configStore &&
    window.localStorage.setItem(
      'storybook_config',
      JSON.stringify($configStore)
    );

  const handleBrandChange = (e: Event) => {
    const target = e.target as HTMLInputElement;
    brandColorStore.set([
      {key: 'brand-color', value: target.value as CssColor},
    ]);
  };

  const options = [
    {
      value: 'Inter',
      label: 'Inter',
    },
    {
      value: 'Noto Sans',
      label: 'Noto Sans',
    },
    {
      value: 'IBM Plex Sans',
      label: 'IBM Plex Sans',
    },
    {
      value: 'Montserrat',
      label: 'Montserrat',
    },
    {
      value: 'Roboto',
      label: 'Roboto',
    },
    {
      value: 'Roboto Mono',
      label: 'Roboto Mono',
    },
  ];

  const configOptions = [
    {
      value: '40dp | default',
      label: '40dp | default',
    },
    {
      value: '40dp | filled',
      label: '40dp | filled',
    },
    {
      value: '56dp | filled',
      label: '56dp | filled',
    },
  ];

  const handleConfigSelect = (
    event: CustomEvent<{value: string; label: string}>
  ) => {
    configStore.set({
      defaultVariants: {
        size: event.detail.value.split(' | ')[0] as Size,
        style: event.detail.value.split(' | ')[1] as Style,
      },
    });
    window.localStorage.setItem(
      'storybook_config',
      JSON.stringify($configStore)
    );
    window.location.reload();
  };

  const handleSelect = (event: CustomEvent<{value: string; label: string}>) => {
    brandFontFamilyStore.set(event.detail.value);
    window.localStorage.setItem('storybook_font_family', event.detail.value);
    // reload the page to apply the new font family
    window.location.reload();
  };

  $: selectedConfig =
    $configStore &&
    $configStore?.defaultVariants?.size &&
    $configStore?.defaultVariants?.style
      ? {
          value: `${$configStore?.defaultVariants?.size} | ${$configStore?.defaultVariants?.style}`,
          label: `${$configStore?.defaultVariants?.size} | ${$configStore?.defaultVariants?.style}`,
        }
      : undefined;
</script>

<Template>
  <div class="flex flex-col gap-4 text-[--palettes-neutral-900]">
    <h2 class="text-lg font-medium">
      Select a Brand Color to set a custom theme
    </h2>
    <div class="py-4 flex flex-row gap-4">
      <div class="flex flex-row items-center gap-4">
        <label class="text-sm font-medium" for="brandColor">Brand Color:</label>
        <input
          type="color"
          value={$brandColorStore?.[0]?.value || '#000000'}
          on:change={handleBrandChange}
        />
      </div>
      <div class="flex flex-row items-center gap-4">
        <label class="text-sm font-medium" for="brandColor"
          >Background Color:</label
        >
        <button
          class="bg-white text-black p-2 border border-black"
          on:click={() => backgroundColorStore.set('light')}>Light</button
        >
        <button
          class="bg-black text-white p-2 border border-white"
          on:click={() => backgroundColorStore.set('dark')}>Dark</button
        >
      </div>

      {#if ($brandColorStore && $brandColorStore.length > 0) || $brandFontFamilyStore}
        <Button
          label="Remove Custom Theme"
          on:click={() => {
            $themeContext = null;
            $brandColorStore = null;
            $backgroundColorStore = null;
            $brandFontFamilyStore = null;
            window.localStorage.removeItem('storybook_brand_color');
            window.localStorage.removeItem('storybook_background_color');
            window.localStorage.removeItem('storybook_font_family');
          }}
        />
      {/if}
    </div>
  </div>

  {#if $themeContext}
    <SelectInput
      {options}
      value={{
        value: $brandFontFamilyStore,
        label: $brandFontFamilyStore,
      }}
      labelText="Select a font family"
      on:select={handleSelect}
    />
    <SelectInput
      class="my-4"
      options={configOptions}
      value={selectedConfig}
      labelText="Select a config"
      on:select={handleConfigSelect}
    />
    {#each Object.entries($themeContext) as [name, color]}
      {#if name.includes('brand')}
        <div class="color-item" style="background-color: {color}">
          <div class="color-square" />
          <span class="color-name">{name}: {color}</span>
        </div>
      {/if}
    {/each}
  {/if}
</Template>

<Story name="Overview" />
