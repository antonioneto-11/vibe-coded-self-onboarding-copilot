<script lang="ts">
  import DMLogoLight from 'Components/Common/icons/DMLogoLight.svelte';
  import Facebook from 'Components/Common/icons/footer/facebook.svelte';
  import Linkedin from 'Components/Common/icons/footer/linkedin.svelte';
  import X from 'Components/Common/icons/footer/x.svelte';

  export let logo: string = '';

  const links = [
    {
      url: 'https://www.dealmaker.tech/terms',
      text: 'Terms of Service',
    },
    {
      url: 'https://www.dealmaker.tech/privacy',
      text: 'Privacy Policy',
    },
    {
      url: 'https://www.dealmaker.tech/cookies',
      text: 'Cookies',
    },
    {
      url: 'https://www.dealmaker.tech/security',
      text: 'Security',
    },
  ];

  const socials = [
    {
      url: 'https://linkedin.com/company/dealmakertech',
      icon: Linkedin,
    },
    {
      url: 'https://x.com/dealmakertech',
      icon: X,
    },
    {
      url: 'https://fb.me/dealmakertech',
      icon: Facebook,
    },
  ];
</script>

<footer class="footer-main" data-testid="footer-v2">
  <div class="logo-container">
    {#if logo}
      <img src={logo} alt="Dealmaker" data-testid="whitelabeling-logo" />
    {:else}
      <div data-testid="default-logo">
        <DMLogoLight />
      </div>
    {/if}
  </div>
  <div class="links-container">
    <ul class="links" data-testid="footer-links">
      {#each links as link}
        <li>
          <a href={link.url}>{link.text}</a>
        </li>
      {/each}
    </ul>

    <div class="social-links" data-testid="socials">
      {#each socials as social}
        <a target="blank" rel="noopener noreferrer" href={social.url}>
          <svelte:component this={social.icon} />
        </a>
      {/each}
    </div>
  </div>
</footer>

<style lang="scss">
  .footer-main {
    font-style: normal;
    display: flex;
    justify-content: space-between;
    padding: 1.2rem 1rem;
  }

  .logo-container {
    min-width: 15rem;

    & img {
      max-height: 4.5rem;
      max-width: 12rem;
      height: auto;
      width: auto;
      flex-wrap: wrap;
    }

    & :global(svg) {
      height: auto;
      width: 14rem;
    }
  }

  .links-container {
    display: flex;
    justify-content: end;
    align-items: center;
    width: 100%;

    & .social-links {
      margin-left: 1rem;

      & a {
        color: black;
      }
    }
  }

  .links {
    display: flex;
    list-style: none;
    padding: 0;
    margin: 0;

    & li {
      padding: 0 1rem;
      line-height: 1.5rem;

      & a {
        color: black;
        text-decoration: none;
        font-size: 1rem;
      }
    }
  }

  @media screen and (max-width: 767px) {
    .footer-main {
      flex-direction: column;
      gap: 1.5rem;
    }

    .logo-container {
      display: flex;
      justify-content: center;
    }

    .links-container {
      flex-direction: column;
      gap: 1.5rem;
    }
  }
</style>
