<svelte:options
  customElement={{
    tag: null,
    props: {
      campaignId: {reflect: true, type: 'String', attribute: 'campaign-id'},
      reservationUuid: {
        reflect: true,
        type: 'String',
        attribute: 'reservation-uuid',
      },
      companyBrandColor: {
        reflect: true,
        type: 'String',
        attribute: 'company_brand_color',
      },
      host: {reflect: true, type: 'String'},
    },
  }}
/>

<script lang="ts">
  import Container from 'Components/Ttw/Reservation/Container.svelte';
  import EmbeddedBase from 'Components/WebComponent/EmbeddedBase.svelte';
  import {
    campaignId as campaignIdStore,
    reservationUuid as reservationUuidStore,
  } from 'Store/ttwStore';
  import ApplicationLoader from 'Components/WebComponent/ApplicationLoader.svelte';

  export let campaignId: string;
  export let reservationUuid: string;
  export let companyBrandColor: string = '#29a39b';
  export let host: string = 'https://app.dealmaker.tech';

  const reservationUuidParam = new URLSearchParams(window.location.search).get(
    'uuid'
  );

  campaignIdStore.set(campaignId);
  reservationUuidStore.set(reservationUuid || reservationUuidParam);
</script>

<ApplicationLoader {host}>
  <EmbeddedBase>
    <div
      slot="component"
      class="embedded-container"
      style="--key-colors-brand-color: {companyBrandColor};--disabled-brand-color:#d3d3d3;"
      data-testid="embedded-container"
    >
      <Container />
    </div>
  </EmbeddedBase>
</ApplicationLoader>

<style lang="scss">
  .embedded-container {
    background-color: transparent;
  }
</style>
