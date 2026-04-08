<script lang="ts">
  import {onMount} from 'svelte';
  import {uid} from 'uid';
  import {Button} from 'Catalyst/components/Button';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import NewThankYou from 'Components/deals/settings/Appearances/NewThankYou.svelte';
  import {alerts} from 'Store/globalStore';
  import {update} from 'Utility/deals/settings/UpdateAppearance';
  import NewFileInput from './Common/NewFileInput.svelte';
  import EmbeddableFlowSetting from './Appearances/EmbeddableFlowSetting.svelte';
  import ToggleSwitch from 'Components/Common/ToggleSwitch.svelte';

  type DestinationSite = {
    id: number;
    url: string;
    delete?: boolean;
    error?: string;
  };

  type IssuerSubdomain = {
    id: number;
    name: string;
  };

  export let dealId: number = null;
  export let whitelabelingSettings = {};
  export let destinationSites = [];
  export let issuerSubdomains = [];
  export let currentSubdomain: IssuerSubdomain = null;
  export let quicksightUid = null;
  export let subdomain = null;
  export let redirectUrl = '';
  export let scriptTagProduction: boolean = false;
  export let primaryColor: string | null = null;
  export let dealSettings = {
    thank_you_page: 'champagne',
    landing_page_phone_number_required: false,
    require_name_fields: false,
    separate_name_fields: false,
    collect_sms_marketing_consent: false,
  };
  export let checkoutSmsConsentEnabled: boolean = false;

  let destinationSiteList: Array<DestinationSite> = [];
  let issuerSubdomainId = null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let formData: {[input_name: string]: any} = {};
  let formKey = uid();
  let isDisabled: boolean;
  let thankYouPage = dealSettings.thank_you_page;
  let phoneNumberRequired = dealSettings.landing_page_phone_number_required;
  let requireNameFields = dealSettings.require_name_fields;
  let separateNameFields = dealSettings.separate_name_fields;
  let collectSmsMarketingConsent = dealSettings.collect_sms_marketing_consent;

  onMount(() => {
    formData = {...whitelabelingSettings};
    destinationSiteList = destinationSites;
    issuerSubdomainId = currentSubdomain?.id || '';
  });

  $: {
    isDisabled = Object.values(formData).every(v => v === null);
  }

  const handleSubmit = async (): Promise<void> => {
    isDisabled = true;

    const body = new FormData();

    Object.entries(formData).forEach(element => {
      const [key, value] = element;
      if (value !== null)
        body.append(key, value?.[0] instanceof File ? value?.[0] : value);
    });

    body.append('destination_sites', JSON.stringify(destinationSiteList));
    body.append('redirect_url', redirectUrl);
    body.append('issuer_subdomain_id', issuerSubdomainId);
    body.append('thank_you_page', thankYouPage);
    body.append(
      'landing_page_phone_number_required',
      phoneNumberRequired ? '1' : '0'
    );
    body.append('require_name_fields', requireNameFields ? '1' : '0');
    body.append('separate_name_fields', separateNameFields ? '1' : '0');
    body.append(
      'collect_sms_marketing_consent',
      collectSmsMarketingConsent ? '1' : '0'
    );

    try {
      const response = await update(body);

      if (response.message) {
        window.location.reload();
      }
    } catch (error) {
      alerts.add('danger', error.message, true, true);
    }

    isDisabled = false;
  };

  const handleReset = () => {
    formData = {...whitelabelingSettings};
    formKey = uid();
    thankYouPage = dealSettings.thank_you_page;
    phoneNumberRequired = dealSettings.landing_page_phone_number_required;
    requireNameFields = dealSettings.require_name_fields;
    separateNameFields = dealSettings.separate_name_fields;
    collectSmsMarketingConsent = dealSettings.collect_sms_marketing_consent;
  };
</script>

<div class="outer-container">
  <form on:submit|preventDefault={handleSubmit}>
    {#key formKey}
      <div class="form-field">
        <div>
          <label class="label-text" for="primaryLogo">Primary logo</label>
          <div class="description-text">
            The primary logo goes in the progress indicator throughout the
            question flow for an investor, on an investor's sign-in page, and
            the top left of emails. This also goes in the top left (header) for
            the admin (issuer) view. Images of size 227x50 px (or similar
            proportions) are recommended.
          </div>
        </div>
        <NewFileInput
          id="primaryLogo"
          name="primaryLogo"
          placeholderFileName="Primary logo"
          previewUrl={formData.primary_logo_url}
          data-testid="primaryLogo-file-input"
          on:update={event => {
            const removed = !event.detail.file;

            formData.remove_primary_logo = removed;

            if (removed) {
              delete formData.primary_logo;
            } else {
              formData.primary_logo = event.detail.file;
            }
          }}
        />
      </div>
      <div class="form-field">
        <div>
          <label class="label-text" for="headerLogo">Header logo</label>
          <div class="description-text">
            The header logo appears at the top-left of the screen for visitors
            of this portal, as well as any collaborators on your team. This logo
            also appears in emails.
          </div>
        </div>
        <NewFileInput
          id="headerLogo"
          name="headerLogo"
          placeholderFileName="Header logo"
          previewUrl={formData.header_logo_url}
          data-testid="headerLogo-file-input"
          on:update={event => {
            const removed = !event.detail.file;

            formData.remove_header_logo = removed;

            if (removed) {
              delete formData.header_logo;
            } else {
              formData.header_logo = event.detail.file;
            }
          }}
        />
      </div>
      <div class="form-field">
        <div>
          <label class="label-text" for="footerLogo">Footer logo</label>
          <div class="description-text">
            The footer logo will appear in the footer at the bottom of the
            screen, for both investors and team members.
          </div>
        </div>
        <NewFileInput
          id="footerLogo"
          name="footerLogo"
          placeholderFileName="Footer logo"
          previewUrl={formData.footer_logo_url}
          data-testid="footerLogo-file-input"
          on:update={event => {
            const removed = !event.detail.file;

            formData.remove_footer_logo = removed;

            if (removed) {
              delete formData.footer_logo;
            } else {
              formData.footer_logo = event.detail.file;
            }
          }}
        />
      </div>
      <div class="form-field">
        <div>
          <label class="label-text" for="customFavicon">Favicon</label>
          <div class="description-text">
            Favicons are custom icons that label browser tabs and bookmarks. By
            default, tabs will be labelled with the DealMaker 'M' logo. Uploaded
            images must be png format with dimensions 32x32.
          </div>
        </div>
        <NewFileInput
          id="customFavicon"
          name="customFavicon"
          placeholderFileName="Favicon"
          previewUrl={formData.custom_favicon_url}
          data-testid="customFavicon-file-input"
          on:update={event => {
            const removed = !event.detail.file;

            formData.remove_custom_favicon = removed;

            if (removed) {
              delete formData.custom_favicon;
            } else {
              formData.custom_favicon = event.detail.file;
            }
          }}
        />
      </div>
      <div class="form-field">
        <div>
          <label class="label-text" for="bannerImage">Banner image</label>
          <div class="description-text">
            The banner image will appear behind the information box on deal
            pages (Questionnaire, Payment, Document Upload, and Summary). Images
            will scale with browser window size. Images of size 1000x160 px (or
            similar proportion) are recommended.
          </div>
        </div>
        <NewFileInput
          id="bannerImage"
          name="bannerImage"
          placeholderFileName="Banner image"
          previewUrl={formData.banner_image_url}
          data-testid="bannerImage-file-input"
          on:update={event => {
            const removed = !event.detail.file;

            formData.remove_banner_image = removed;

            if (removed) {
              delete formData.banner_image;
            } else {
              formData.banner_image = event.detail.file;
            }
          }}
        />
      </div>
      {#if quicksightUid}
        <EmbeddableFlowSetting
          {dealId}
          {destinationSites}
          {issuerSubdomains}
          {currentSubdomain}
          {quicksightUid}
          {subdomain}
          {scriptTagProduction}
          {primaryColor}
          bind:issuerSubdomainId
          bind:redirectUrl
          bind:destinationSiteList
        />
      {/if}
      <div class="form-field">
        <div>
          <label class="label-text" for="phoneNumberRequired">
            Investor Checkout Fields Configuration
          </label>
          <div class="description-text">
            Tailor the fields presented to investors for data collection and
            compliance.
          </div>
        </div>
        <div class="settings-controls">
          <div class="setting-control">
            <ToggleSwitch
              name="phoneNumberRequired"
              label="Require Phone Number"
              bind:checked={phoneNumberRequired}
            />
          </div>
          <div class="setting-control">
            <ToggleSwitch
              name="requireNameFields"
              label="Require Full Name Input"
              bind:checked={requireNameFields}
            />
          </div>
          <div class="setting-control">
            <ToggleSwitch
              name="separateNameFields"
              label="Use Separate Fields for First & Last Name"
              bind:checked={separateNameFields}
            />
          </div>
          {#if checkoutSmsConsentEnabled}
            <div class="setting-control">
              <ToggleSwitch
                name="collectSmsMarketingConsent"
                label="Collect Explicit Promotional SMS Consent"
                bind:checked={collectSmsMarketingConsent}
              />
            </div>
          {/if}
        </div>
      </div>
      <div class="form-field">
        <div>
          <label class="label-text" for="bannerImage">Thank You Page</label>
          <div class="description-text">
            Please choose the emoji to display on the thank you page.
          </div>
        </div>
        <NewThankYou bind:thankYouPage />
      </div>
      <CatalystApp>
        <footer>
          <Button
            disabled={isDisabled}
            label="Discard changes"
            size="md"
            style="tonal"
            on:click={handleReset}
          />
          <Button
            disabled={isDisabled}
            label="Save changes"
            size="md"
            type="submit"
          />
        </footer>
      </CatalystApp>
    {/key}
  </form>
</div>

<style lang="postcss">
  .outer-container {
    border: 1px solid #eaecf0;
    border-radius: 16px;
    padding: 1.5rem;
  }

  .form-field {
    align-items: flex-start;
    display: flex;
    gap: 1rem;
    margin-bottom: 1.5rem;

    & > :global(*) {
      width: 50% !important;
    }
  }

  .label-text {
    color: #1d2939;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.42857;
    margin: 0;
  }

  .description-text {
    color: #667085;
    font-size: 0.875rem;
    line-height: 1.42857;
  }

  footer {
    display: flex;
    gap: 0.5rem;
    justify-content: center;
  }

  .settings-controls {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .setting-control :global(.toggle-container .switch) {
    flex-shrink: 0;
  }
</style>
