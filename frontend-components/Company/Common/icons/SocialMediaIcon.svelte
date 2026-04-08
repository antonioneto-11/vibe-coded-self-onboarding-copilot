<script lang="ts">
  import Facebook from 'Components/Common/icons/footer/FacebookThin.svelte';
  import Instagram from 'Components/Common/icons/footer/Instagram.svelte';
  import Youtube from 'Components/Common/icons/footer/Youtube.svelte';
  import Twitter from 'Components/Common/icons/footer/TwitterThin.svelte';
  import Linkedin from 'Components/Common/icons/footer/linkedin.svelte';
  import Spotify from 'Components/Common/icons/footer/Spotify.svelte';
  import X from 'Components/Common/icons/footer/x.svelte';

  const icons = {
    facebook: Facebook,
    instagram: Instagram,
    youtube: Youtube,
    twitter: Twitter,
    linkedin: Linkedin,
    spotify: Spotify,
    x: X,
  };

  export let icon: string;

  $: activeIcon = icons[icon];
</script>

{#if activeIcon}
  <svelte:component this={activeIcon} />
{/if}
