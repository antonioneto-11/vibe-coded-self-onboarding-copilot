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
  import EmbeddedBase from 'Components/WebComponent/EmbeddedBase.svelte';
  import ProgressTextComponent from 'Components/ProgressText/ProgressTextComponent.svelte';
  import ThemeContext from 'Catalyst/components/ThemeContext/ThemeContext.svelte';
  import type {Background, CssColor} from 'Catalyst/utility/theme';

  export let dealId: string;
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
        data-testid="progress-text-container"
        class="catalyst-app"
      >
        <ProgressTextComponent {dealId} />
      </div>
    </EmbeddedBase>
  </ThemeContext>
</ApplicationLoader>
