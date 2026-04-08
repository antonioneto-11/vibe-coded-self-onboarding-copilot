<!--
  @component
  @name EmbeddedBase
  @description Base component to load static assets
-->
<script lang="ts">
  import {onMount} from 'svelte';
  import {
    hostUrl,
    webComponentRoot,
    embeddedSessionId,
  } from 'Store/embedded/embeddedFlowStore';
  import GlobalAlert from 'Components/GlobalAlert.svelte';
  import {environmentVariables, getStaticAssetsUrl} from 'Store/environment';
  import {initDatadog} from 'Utility/DataDogTracking/datadog';
  import {intlTelInputCssLoaded} from 'Store/embedded/embeddedFlowStore';
  import {getSessionId} from 'Utility/experiments';

  let applicationRoot: HTMLElement;

  onMount(() => {
    webComponentRoot.set(applicationRoot);
    initDatadog();
    embeddedSessionId.set(getSessionId());
  });

  const google_geocoder_api_key = $environmentVariables.GOOGLE_GEOCODER_API_KEY;
</script>

<svelte:head>
  <script
    src="https://maps.googleapis.com/maps/api/js?v=3&libraries=places&key={google_geocoder_api_key}&loading=async"
  ></script>
  <link
    href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:FILL@0..1"
    rel="stylesheet"
  />
  <link
    href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:FILL@0..1"
    rel="stylesheet"
  />
  <link
    href="https://fonts.googleapis.com/css2?family=Material+Symbols+Sharp:FILL@0..1"
    rel="stylesheet"
  />
  <link
    href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap"
    rel="stylesheet"
  />
</svelte:head>

<slot name="stylesheet">
  <div>
    <link
      on:load={() => {
        intlTelInputCssLoaded.set(true);
      }}
      rel="stylesheet"
      href="https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/19.5.7/css/intlTelInput.css"
    />
    <link rel="stylesheet" href={getStaticAssetsUrl('pdf_viewer.css')} />
    <link rel="stylesheet" href={getStaticAssetsUrl('font_awesome.css')} />
    <link
      rel="stylesheet"
      media="all"
      href={getStaticAssetsUrl('application.css')}
    />
    <link
      rel="stylesheet"
      href="{$hostUrl}/catalyst/catalyst.css"
      referrerpolicy="no-referrer"
    />
    <style>
      /* allow overriding of font family via CSS variable */
      * {
        font-family: var(
          --theme-font-family,
          var(--dm-font-family, 'Inter', sans-serif)
        );
      }
    </style>
  </div>
</slot>

<div bind:this={applicationRoot}>
  <GlobalAlert />
  <slot name="component">not component load</slot>
</div>
