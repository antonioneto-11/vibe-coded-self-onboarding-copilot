<script lang="ts">
  import type {FooterParams} from 'Store/companiesStore';
  import Phone from 'Components/Common/icons/footer/phone.svelte';
  import DMPoweredLogoLight from 'Components/Common/icons/DMPoweredLogoLight.svelte';
  import SocialMediaIcon from 'Components/Company/Common/icons/SocialMediaIcon.svelte';
  import {isSocialMediaPresent} from 'Utility/companies/memberFooter/isSocialMediaPresent';
  import {addSchemeToUrl} from 'Utility/addSchemeToUrl';
  import {getEnvironmentVariable} from 'Utility/document';

  export let footerParams: FooterParams;

  const {issuerName, logo, phone} = footerParams;
  const email = footerParams.email || 'info@dealmaker.tech';
  const currentYear: number = new Date().getFullYear();
</script>

<div class="footer">
  <div
    class="footer-container container"
    data-testid="footer-main"
    id="layout-footer"
  >
    <div class="footer-top">
      {#if logo}
        <div class="logo-container">
          <img
            src={logo}
            alt="Dealmaker"
            class="logo-footer"
            data-testid="whitelabeling-logo"
          />
        </div>
      {/if}
      <div class="need-help">
        <a class="link-item" href="mailto:{email}" data-testid="email">
          <i class="fas fa-info-circle" />
          {email}
        </a>
        {#if phone}
          <a class="link-item" href="tel:{phone}" data-testid="phone">
            <Phone />
            {phone}
          </a>
        {/if}
      </div>
    </div>
    <div class="footer-middle">
      <div class="powered-by-container" data-testid="powered-by-container">
        <DMPoweredLogoLight />
      </div>
      <p class="disclaimer" data-testid="legal-disclaimer">
        DealMaker is a white-labeled platform for capital raising. We are not
        affiliated with the issuer of any offering, and do not participate in or
        facilitate the offerings beyond providing our technology stack.
        DealMaker does not offer legal or investment advice, nor do we have
        insight into the operational or management decisions of companies
        utilizing our platform.
      </p>
    </div>
    <div class="footer-bottom">
      <div class="name-container">
        {`© ${currentYear}, ${issuerName}`}
      </div>
      <div class="links-container">
        <a class="link-item" href="https://www.dealmaker.tech/privacy">
          Privacy
        </a>
        <a class="link-item" href="https://www.dealmaker.tech/cookies">
          Cookies
        </a>
        <a class="link-item" href="https://www.dealmaker.tech/security">
          Security
        </a>
        <a
          class="link-item"
          href={getEnvironmentVariable('terms_and_conditions')}
        >
          Terms
        </a>
      </div>
      {#if isSocialMediaPresent(footerParams.socialMedia)}
        <div class="social-media">
          {#each Object.entries(footerParams.socialMedia) as [key, value]}
            {#if value}
              <a
                class="link-item"
                target="_blank"
                href={addSchemeToUrl(value)}
                data-testid={key}
              >
                <SocialMediaIcon icon={key} />
              </a>
            {/if}
          {/each}
        </div>
      {/if}
    </div>
  </div>
</div>

<style lang="postcss">
  .footer {
    background-color: #000000;
  }

  .logo-container {
    display: flex;
    justify-content: center;
    flex-direction: unset;
    align-content: flex-start;
    margin-bottom: 2rem;

    & :global(svg) {
      height: 2.6rem;
      width: 17rem;
    }

    & img {
      max-height: 4.5rem;
      max-width: 12rem;
      height: auto;
      width: auto;
      flex-wrap: wrap;
    }

    @media screen and (min-width: 830px) {
      margin-bottom: 0;
      margin-right: 2.5rem;
    }
  }

  .footer-container {
    background-color: #000;
    color: #fff;
    font-style: normal;
    display: flex;
    padding-top: 2rem;
    flex-direction: column;
    padding-bottom: 3.5rem;
    max-width: 960px;
  }

  .footer-top {
    display: flex;
    justify-content: center;
    margin-bottom: 2.5rem;
    padding-left: 1rem;
    padding-right: 1rem;
    align-items: flex-start;
    flex-direction: column;
    width: 100%;

    @media screen and (min-width: 830px) {
      align-items: unset;
      flex-direction: row;
    }
  }

  .need-help {
    display: flex;
    flex-direction: column;
    align-items: flex-start;

    & .link-item {
      margin-bottom: 0.3rem;
    }
  }

  .footer-middle {
    border-top: 1px solid #eaecf07d;
    padding: 0.75rem 1rem 1.5rem 1rem;
  }

  .powered-by-container {
    display: flex;
    justify-content: flex-start;

    & :global(svg) {
      width: 14.125rem;
    }

    @media screen and (min-width: 830px) {
      justify-content: center;
    }
  }

  .disclaimer {
    color: #d0d5dd;
    font-size: 0.75rem;
    line-height: 1.25rem;
    font-style: normal;
    font-weight: 400;
    text-align: left;
    margin-top: 0.75rem;
    margin-bottom: 0;

    @media screen and (min-width: 830px) {
      text-align: center;
    }
  }

  .links-container {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    order: 1;
    flex-direction: column;
    margin-bottom: 1.7rem;

    @media screen and (min-width: 830px) {
      order: 2;
      flex-direction: row;
      margin-bottom: 0;
    }
  }

  .name-container {
    order: 3;
    margin-top: 1.7rem;

    @media screen and (min-width: 830px) {
      order: 1;
      margin-top: 0;
    }
  }

  .social-media {
    display: flex;
    gap: 0.5rem;
    order: 2;

    @media screen and (min-width: 830px) {
      justify-content: space-between;
      order: 3;
    }
  }

  .link-item {
    display: flex;
    align-items: center;
    color: #ffffff;
    transition: all 0.2s ease-in;

    &:hover {
      color: #d9d9d9;
      text-decoration: underline;
    }

    & :global(svg) {
      margin-right: 5px;
      margin-bottom: 3px;
    }
  }

  .footer-bottom {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    border-top: 1px solid #eaecf07d;
    padding: 2rem 1rem 0;

    @media screen and (min-width: 830px) {
      flex-direction: row;
    }
  }
</style>
