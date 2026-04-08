<!--
@component This component is only used for embedding Looker/compass dashboards.

@prop embedUrl: string - The URL of the iframe to embed.
@prop classNames: string - The class names to apply to the iframe.
@prop legacyIframe: boolean - Whether to apply a min-height to the iframe. This is only used if compass_v2 flipper is disabled. It loads data from Metabase.
-->
<script lang="ts">
  export let embedUrl: string = '';
  let classNames: string = '';
  export let legacyIframe: boolean = false;
  export {classNames as class};
</script>

<div data-testid="analytics-container">
  <div class="row">
    <div class="col">
      <iframe
        style={legacyIframe ? 'min-height: 100vh;' : ''}
        data-testid="iframe"
        title="AnalyticsIframe"
        src={embedUrl}
        class={classNames}
      />
    </div>
  </div>
</div>

<style lang="postcss">
  iframe {
    width: 100%;
  }
</style>
