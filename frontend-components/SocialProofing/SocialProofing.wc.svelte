<svelte:options
  customElement={{
    tag: null,
    props: {
      dealId: {reflect: true, type: 'String', attribute: 'deal-id'},
      host: {reflect: true, type: 'String', attribute: 'host'},
      brandColor: {reflect: true, type: 'String', attribute: 'brand-color'},
      backgroundColor: {
        reflect: true,
        type: 'String',
        attribute: 'background-color',
      },
      engagedInvestorsText: {
        reflect: true,
        type: 'String',
        attribute: 'engaged-investors-text',
      },
      recentInvestorsText: {
        reflect: true,
        type: 'String',
        attribute: 'recent-investors-text',
      },
      totalInvestorsText: {
        reflect: true,
        type: 'String',
        attribute: 'total-investors-text',
      },
      fontFamily: {
        reflect: true,
        type: 'String',
        attribute: 'font-family',
      },
      size: {
        reflect: true,
        type: 'String',
        attribute: 'size',
      },
    },
  }}
/>

<script lang="ts">
  import ApplicationLoader from 'Components/WebComponent/ApplicationLoader.svelte';
  import SocialProofingHost from 'Components/SocialProofing/SocialProofingHost.svelte';
  import EmbeddedBase from 'Components/WebComponent/EmbeddedBase.svelte';
  import ThemeContext from 'Catalyst/components/ThemeContext/ThemeContext.svelte';
  import type {Background, CssColor} from 'Catalyst/utility/theme';

  export let dealId: string;
  export let host: string = 'https://app.dealmaker.tech';
  export let brandColor: CssColor = undefined;
  export let backgroundColor: Background = undefined;
  export let engagedInvestorsText: string | undefined = undefined;
  export let recentInvestorsText: string | undefined = undefined;
  export let totalInvestorsText: string | undefined = undefined;
  export let fontFamily: string = undefined;
  export let size: '20dp' | '24dp' | '32dp' | '40dp' | undefined = undefined;
  $: brandColors = brandColor ? [{key: 'brand-color', value: brandColor}] : [];
</script>

<ApplicationLoader {host}>
  <ThemeContext
    {brandColors}
    backgroundColor={backgroundColor || 'light'}
    brandFontFamily={fontFamily}
  >
    <EmbeddedBase>
      <div
        slot="component"
        class="catalyst-app"
        data-testid="social-proofing-container"
      >
        <SocialProofingHost
          {dealId}
          {engagedInvestorsText}
          {recentInvestorsText}
          {totalInvestorsText}
          {size}
        />
      </div>
    </EmbeddedBase>
  </ThemeContext>
</ApplicationLoader>
