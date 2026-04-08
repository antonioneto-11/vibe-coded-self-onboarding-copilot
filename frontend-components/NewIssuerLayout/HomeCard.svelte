<script lang="ts">
  import Generic from 'Components/NewIssuerLayout/HomeCard/Generic.svelte';
  import Banner from 'Components/NewIssuerLayout/HomeCard/Banner.svelte';
  import type {HomeCardResponse} from 'Types/UnifiedNav/homeCards';

  export let card: HomeCardResponse;

  const {kind} = card;

  const openLink = (link: string, openInNewTab: boolean): void => {
    window.open(link, openInNewTab ? '_blank' : '_self');
  };

  const handleAction = (
    e: CustomEvent<{link: string; openInNewTab: boolean}>
  ) => {
    if (e.detail.link) {
      openLink(e.detail.link, e.detail.openInNewTab);
    }
  };

  const KIND_COMPONENTS = {
    generic: Generic,
    banner: Banner,
  };
</script>

<svelte:component
  this={KIND_COMPONENTS[kind]}
  {card}
  on:action={e => handleAction(e)}
/>
