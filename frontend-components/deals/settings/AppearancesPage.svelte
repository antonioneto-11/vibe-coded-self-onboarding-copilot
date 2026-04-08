<script lang="ts">
  import {onMount} from 'svelte';
  import {validateSubdomain, validateURL} from 'Utility/validation';
  import {update} from 'Utility/deals/settings/UpdateAppearance';
  import {alerts} from 'Store/globalStore';
  import FileInput from './Common/FileInput.svelte';
  import ToggleSwitch from 'Components/Common/ToggleSwitch.svelte';

  import ThankYou from 'Components/deals/settings/Appearances/ThankYou.svelte';
  import EmbeddableFlowSetting from 'Components/deals/settings/Appearances/EmbeddableFlowSetting.svelte';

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
  export let logoTypes = null;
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

  const errors: {[input_name: string]: string} = {};
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const formData: {[input_name: string]: any} = {};
  let destinationSiteList: Array<DestinationSite> = [];
  let issuerSubdomainId = null;
  let isDisabled: boolean;
  let thankYouPage = dealSettings.thank_you_page;
  let phoneNumberRequired = dealSettings.landing_page_phone_number_required;
  let requireNameFields = dealSettings.require_name_fields;
  let separateNameFields = dealSettings.separate_name_fields;
  let collectSmsMarketingConsent = dealSettings.collect_sms_marketing_consent;

  onMount(() => {
    Object.assign(formData, whitelabelingSettings);
    destinationSiteList = destinationSites;
    issuerSubdomainId = currentSubdomain?.id || null;
  });

  $: {
    isDisabled =
      Object.values(formData).every(v => v === null) &&
      destinationSiteList.length === 0;
  }

  const handleSubmit = async (): Promise<void> => {
    isDisabled = true;
    if (formData.subdomain && !validateSubdomain(formData.subdomain)) {
      errors['subdomain'] = 'Please enter a valid subdomain';
    }

    destinationSiteList.forEach((domain, index) => {
      if (!domain.url || !validateURL(domain.url)) {
        destinationSiteList[index].error =
          'Please enter a valid URL (ie. example.com)';
      }
    });

    if (redirectUrl && !validateURL(redirectUrl)) {
      errors['redirectUrl'] = 'Please enter a valid URL';
    }

    if (!hasErrors()) {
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
        if (response.message) window.location.reload();
      } catch (error) {
        alerts.add('danger', error.message, true, true);
      }
    }
    isDisabled = false;
  };

  const hasErrors = (): boolean => {
    return (
      Object.keys(errors).length > 0 ||
      destinationSiteList.some(domain => domain.error)
    );
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const resetErrors = (e: any) => {
    if (hasErrors()) {
      if (errors[e.target.name]) {
        delete errors[e.target.name];
      }
      destinationSiteList.forEach((domain, index) => {
        if (domain.error && domain.url && validateURL(domain.url)) {
          destinationSiteList[index].error = '';
        }
      });
    }
  };
</script>

<div>
  <form on:submit|preventDefault={handleSubmit} on:input={resetErrors}>
    <div class="container">
      <div class="card text-muted mb-5">
        <div class="card-body">
          <div>
            <h4>Appearance</h4>
            <p>
              Customize the appearance of this portal to display desired logos
              and subdomain. For more detailed information about what each logo
              affects, with visual examples, click <a
                href="https://help.dealmaker.tech/logo-white-labeling">here.</a
              >
            </p>
          </div>
          <div class="mb-4">
            <div class="form-group">
              <label for="subdomain">Subdomain</label>
              <p>
                Indicate the subdomain that visitors will use for portal access.
                The subdomain will appear in portal URLs as "https://<u
                  >subdomain</u
                >.dealmaker.tech/..."
              </p>
              <input
                type="text"
                name="subdomain"
                id="subdomain"
                placeholder="e.g. company-name"
                class="form-control"
                class:is-invalid={errors['subdomain']}
                bind:value={formData.subdomain}
                data-testid="subdomain-input"
              />
              <div class="invalid-feedback">{errors['subdomain']}</div>
            </div>
          </div>
          <FileInput
            label="Primary Logo"
            name="primaryLogo"
            bind:files={formData.primary_logo}
            toggleName="removePrimaryLogo"
            toggleLabel="Delete current primary logo"
            bind:checked={formData.remove_primary_logo}
            previewURL={formData.primary_logo_url}
            acceptedTypes={logoTypes}
            subText="The primary logo goes in the progress indicator throughout the question flow for an investor, on an investor's sign-in page, and the top left of emails. This also goes in the top left (header) for the admin (issuer) view. Images of size 227x50 px (or similar proportions) are recommended."
          />
          <FileInput
            label="Header Logo"
            name="headerLogo"
            bind:files={formData.header_logo}
            toggleName="removeHeaderLogo"
            toggleLabel="Delete current header logo"
            bind:checked={formData.remove_header_logo}
            previewURL={formData.header_logo_url}
            acceptedTypes={logoTypes}
            subText="The header logo appears at the top-left of the screen for visitors of this portal, as well as any collaborators on your team. This logo also appears in emails."
          />
          <FileInput
            label="Footer Logo"
            name="footerLogo"
            bind:files={formData.footer_logo}
            toggleName="removeFooterLogo"
            toggleLabel="Delete current footer logo"
            bind:checked={formData.remove_footer_logo}
            previewURL={formData.footer_logo_url}
            acceptedTypes={logoTypes}
            subText="The footer logo will appear in the footer at the bottom of the screen, for both investors and team members."
          />
          <ToggleSwitch
            name="showFooterLogo"
            label="Show footer logo"
            bind:checked={formData.show_footer_logo}
          />
          <FileInput
            label="Set Custom Favicon for Investors"
            name="customFavicon"
            bind:files={formData.custom_favicon}
            toggleName="removeCustomFavicon"
            toggleLabel="Delete current favicon"
            bind:checked={formData.remove_custom_favicon}
            previewURL={formData.custom_favicon_url}
            acceptedTypes="image/png"
            subText="Favicons are custom icons that label browser tabs and bookmarks. By default, tabs will be labelled with the DealMaker 'M' logo. Uploaded images must be png format with dimensions 32x32."
          />
          <FileInput
            label="Banner Image"
            name="bannerImage"
            bind:files={formData.banner_image}
            toggleName="removeBannerImage"
            toggleLabel="Delete current banner image"
            bind:checked={formData.remove_banner_image}
            previewURL={formData.banner_image_url}
            acceptedTypes={logoTypes}
            subText="The banner image will appear behind the information box on deal pages (Questionnaire, Payment, Document Upload, and Summary). Images will scale with browser window size. Images of size 1000x160 px (or similar proportion) are recommended."
          />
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
              {errors}
              bind:issuerSubdomainId
              bind:redirectUrl
              bind:destinationSiteList
            />
          {/if}
          <div class="mb-4">
            <label for="phoneNumberRequired">
              Investor Checkout Fields Configuration
            </label>
            <p>
              Tailor the fields presented to investors for data collection and
              compliance.
            </p>
            <ToggleSwitch
              name="phoneNumberRequired"
              label="Require Phone Number"
              bind:checked={phoneNumberRequired}
            />
            <div class="mt-3">
              <ToggleSwitch
                name="requireNameFields"
                label="Require Full Name Input"
                bind:checked={requireNameFields}
              />
            </div>
            <div class="mt-3">
              <ToggleSwitch
                name="separateNameFields"
                label="Use Separate Fields for First & Last Name"
                bind:checked={separateNameFields}
              />
            </div>
            {#if checkoutSmsConsentEnabled}
              <div class="mt-3">
                <ToggleSwitch
                  name="collectSmsMarketingConsent"
                  label="Collect Explicit Promotional SMS Consent"
                  bind:checked={collectSmsMarketingConsent}
                />
              </div>
            {/if}
          </div>
          <ThankYou bind:thankYouPage />
          <div class="card-footer text-right">
            <button class="btn btn-link" type="reset" data-testid="reset-button"
              >Discard Changes</button
            >
            <button
              class="btn btn-primary"
              type="submit"
              disabled={isDisabled}
              data-testid="submit-button">Save Changes</button
            >
          </div>
        </div>
      </div>
    </div>
  </form>
</div>
