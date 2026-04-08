<script lang="ts">
  import {isMenuAvailable} from 'Components/Common/SideNavigationMenu/menuAvailability/menuAvailabilityStore';
  import DMLogo from 'Components/Common/icons/DMLogo.svelte';
  import Cookies from 'Components/Common/icons/footer/cookies.svelte';
  import Envelope from 'Components/Common/icons/footer/envelope.svelte';
  import Facebook from 'Components/Common/icons/footer/facebook.svelte';
  import Linkedin from 'Components/Common/icons/footer/linkedin.svelte';
  import Policy from 'Components/Common/icons/footer/policy.svelte';
  import Security from 'Components/Common/icons/footer/security.svelte';
  import Terms from 'Components/Common/icons/footer/terms.svelte';
  import X from 'Components/Common/icons/footer/x.svelte';
  import Phone from 'Components/Common/icons/footer/phone.svelte';
  import {onMount} from 'svelte';
  import {inIframe} from 'Store/iframeStore';
  import type {FooterParams} from 'Store/companiesStore';
  import Footer from 'Components/Layouts/v2/Footer.svelte';
  import {getElementById, getEnvironmentVariable} from 'Utility/document';

  export let footerParams: FooterParams = {socialMedia: {}};

  const logo: string = footerParams?.logo || '';
  const email: string = footerParams?.email || 'info@dealmaker.tech';
  const phone: string = footerParams?.phone || '';

  onMount(() => {
    if ($inIframe) {
      const header = getElementById('layout-header');
      const footer = getElementById('layout-footer');
      const bannerWrapper = getElementById('banner-wrapper');
      if (header) header.style.display = 'none';
      if (footer) footer.style.display = 'none';
      if (bannerWrapper) bannerWrapper.style.background = '';
    }
  });
</script>

{#if $isMenuAvailable}
  <Footer {logo} />
{:else}
  <div class="footer-main" data-testid="footer-main" id="layout-footer">
    <div class="footer-cols">
      <div class="footer-content">
        <div class="logo-container">
          {#if logo}
            <img
              src={logo}
              alt="Dealmaker"
              class="logo-footer"
              data-testid="whitelabeling-logo"
            />
          {:else}
            <div data-testid="default-logo">
              <DMLogo />
            </div>
          {/if}
        </div>
        <div class="list">
          <div class="text">NEED HELP?</div>
          <a class="item-btn" href="mailto:{email}" data-testid="email">
            <Envelope />
            {email}
          </a>
          {#if phone}
            <a class="item-btn" href="tel:{phone}" data-testid="phone">
              <Phone />
              {phone}
            </a>
          {/if}
        </div>
        {#if !logo}
          <div class="list" data-testid="social-column">
            <div class="text">Connect with us</div>
            <a
              target="blank"
              rel="noopener noreferrer"
              class="item-btn"
              href="https://linkedin.com/company/dealmakertech"
            >
              <Linkedin />
              LinkedIn
            </a>
            <a
              target="blank"
              rel="noopener noreferrer"
              class="item-btn"
              href="https://x.com/dealmakertech"
            >
              <X />
              X
            </a>
            <a
              target="blank"
              rel="noopener noreferrer"
              class="item-btn"
              href="https://fb.me/dealmakertech"
            >
              <Facebook />
              Facebook
            </a>
          </div>
        {/if}
        <div class="list">
          <div class="text">LEARN</div>
          <a
            class="item-btn"
            href={getEnvironmentVariable('terms_and_conditions')}
          >
            <Terms />
            Terms of Service
          </a>
          <a class="item-btn" href="https://www.dealmaker.tech/privacy">
            <Policy />
            Privacy Policy
          </a>
          <a class="item-btn" href="https://www.dealmaker.tech/cookies">
            <Cookies />
            Cookies
          </a>
          <a class="item-btn" href="https://www.dealmaker.tech/security">
            <Security />
            Security
          </a>
        </div>
      </div>
    </div>
  </div>
{/if}

<style lang="postcss">
  .list {
    width: 100%;
    display: flex;
    flex-direction: column;

    @media screen and (min-width: 992px) {
      display: block;
      min-width: 13rem;
      padding-left: 1rem;
    }

    @media screen and (min-width: 1200px) {
      min-width: 17rem;
    }

    & .item-btn {
      margin-bottom: 0.5rem;
      text-align: left;
      color: #fff;
      padding-left: 0.5rem;
      display: flex;
      & :global(svg) {
        margin-right: 0.3rem;
      }
    }
    & .text {
      text-transform: uppercase;
      font-weight: bold;
      margin-bottom: 1rem;
      color: #857f7a !important;
    }

    align-items: center;
  }

  .logo-container {
    width: 100%;
    min-width: 17rem;
    display: flex;
    justify-content: center;
    flex-direction: unset;
    flex-wrap: wrap;
    align-content: flex-start;
    margin-bottom: 2rem;

    & img {
      max-height: 4.5rem;
      max-width: 12rem;
      height: auto;
      width: auto;
      flex-wrap: wrap;
    }

    & :global(svg) {
      height: 2.6rem;
      width: 17rem;
    }
  }

  .footer-main {
    background-color: #000;
    color: #fff;
    font-style: normal;
    display: flex;
    justify-content: center;
    padding-top: 2rem;
    flex-direction: row;
    padding-bottom: 2rem;
  }

  .footer-content {
    display: flex;
    flex-direction: column;
    justify-content: center;

    @media screen and (min-width: 992px) {
      flex-direction: row;
      margin-left: 1rem;
    }
  }
</style>
