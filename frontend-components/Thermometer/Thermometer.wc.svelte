<svelte:options
  customElement={{
    tag: null,
    props: {
      dealId: {reflect: true, type: 'String', attribute: 'deal-id'},
      brandColor: {reflect: true, type: 'String', attribute: 'brand-color'},
      backgroundColor: {
        reflect: true,
        type: 'String',
        attribute: 'background-color',
      },
    },
  }}
/>

<script lang="ts">
  import ApplicationLoader from 'Components/WebComponent/ApplicationLoader.svelte';
  import DealProgressBar from 'Components/Thermometer/DealProgressBar.svelte';
  import EmbeddedBase from 'Components/WebComponent/EmbeddedBase.svelte';
  import ThemeContext from 'Catalyst/components/ThemeContext/ThemeContext.svelte';
  import type {Background, CssColor} from 'Catalyst/utility/theme';

  export let dealId: string;
  export let label: string = 'Limited Shares Remaining';
  export let host: string = 'https://app.dealmaker.tech';
  export let brandColor: CssColor = undefined;
  export let backgroundColor: Background = undefined;
  $: brandColors = brandColor ? [{key: 'brand-color', value: brandColor}] : [];
</script>

<ApplicationLoader {host}>
  <ThemeContext {brandColors} backgroundColor={backgroundColor || 'light'}>
    <EmbeddedBase>
      <div
        slot="component"
        class="catalyst-app"
        data-testid="thermometer-container"
      >
        <DealProgressBar {dealId} {label} />
      </div>
    </EmbeddedBase>
  </ThemeContext>
</ApplicationLoader>
