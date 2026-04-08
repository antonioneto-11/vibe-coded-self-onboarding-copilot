<script lang="ts">
  import {onMount} from 'svelte';
  import {updateScriptTagEnvironment} from 'Utility/deals/settings/UpdateAppearance';
  import {getHostname} from 'Utility/deals/settings/GetUrlHostName';
  import AddIcon from '../../../Common/icons/LargePlus.svelte';
  import RemoveIcon from '../../../Common/icons/LeftArrowX.svelte';
  import CopyToClipboardBox from 'Components/deals/settings/Common/CopyToClipboardBox.svelte';
  import ToggleButton from 'Components/shared/ToggleButton/ToggleButton.svelte';
  import Select from 'Components/Common/FormManager/Select.svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';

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
  export let destinationSites = [];
  export let issuerSubdomains = [];
  export let currentSubdomain: IssuerSubdomain = null;
  export let quicksightUid = null;
  export let scriptTagProduction: boolean = false;
  export let subdomain = null;
  export let primaryColor: string | null = null;

  export let issuerSubdomainId = null;
  export let redirectUrl = null;
  export let destinationSiteList: Array<DestinationSite> = [];

  export let errors: {[input_name: string]: string} = {};

  let showScriptTagModal: boolean = false;
  const helpText =
    'Please select a subdomain to be used to embed the checkout experience for this offering. This will not be visible to investors in any part of their checkout experience, but is required as part of the technical configuration.';

  onMount(() => {
    destinationSiteList = destinationSites;

    setEmbeddableScriptTag();
  });

  $: {
    setEmbeddableScriptTag();
  }

  const addNewDestinationSite = () => {
    if (destinationSiteList.length === 0) {
      destinationSiteList = [...destinationSiteList, {id: null, url: ''}];
    } else {
      destinationSiteList[0] = {
        ...destinationSiteList[0],
        url: '',
        delete: false,
      };
    }
  };

  const removeDestinationSite = (index: number) => {
    const domain = destinationSiteList[index];
    if (domain.id) {
      destinationSiteList[index] = {
        id: domain.id,
        url: domain.url,
        delete: true,
      };
    } else {
      // no id means it was never saved to db therefore only needs to be removed from the array
      destinationSiteList = [
        ...destinationSiteList.slice(0, index),
        ...destinationSiteList.slice(index + 1),
      ];
    }
  };

  let embeddableScriptTagValue: string;

  const setEmbeddableScriptTag = (): void => {
    const url = destinationSiteList[0]?.url.startsWith('www.')
      ? destinationSiteList[0]?.url.replace('www.', '')
      : destinationSiteList[0]?.url;

    const script: HTMLScriptElement = document.createElement('script');
    const fullUrl = subdomain ? `${subdomain}.${url}` : url;
    if (!fullUrl || !url) {
      return;
    }

    const hostName = scriptTagProduction
      ? getHostname(fullUrl)
      : 'app.dealmaker.tech';

    if (!hostName) {
      return;
    }

    const attributes = {
      src: `https://${hostName}/investor_flow/embedv2.js`,
      crossorigin: 'anonymous',
    };

    Object.entries(attributes).forEach(([attribute, value]) => {
      script.setAttribute(attribute, value);
    });

    embeddableScriptTagValue = script.outerHTML;

    const dmCheckoutAttrs = [
      `deal-id="${quicksightUid}"`,
      'hosted=""',
      'version="v2"',
      'display-logo=""',
      'header-text=""',
    ];

    // Always include brand-color
    const brandColor = primaryColor || '#006a62';
    dmCheckoutAttrs.push(`brand-color="${brandColor}"`);

    dmCheckoutAttrs.push('background-color="#FFFFFF"');
    dmCheckoutAttrs.push('hide-product-details');

    embeddableScriptTagValue += `<dm-checkout ${dmCheckoutAttrs.join(
      ' '
    )}></dm-checkout>`;
  };

  const switchScriptTagEnvironment = (isProduction: boolean) => {
    updateScriptTagEnvironment(isProduction, dealId);

    scriptTagProduction = isProduction;
    setEmbeddableScriptTag();

    if (isProduction) {
      showScriptTagModal = true;
    }
  };
</script>

{#if quicksightUid}
  <div class="mb-4" data-testid="destination-site-section">
    <div class="form-group">
      <label for="destination-sites">Destination Site</label>
      <p>
        Please enter the exact url of the site on which the checkout experience
        will be Embedded. This will be used to appropriately set permissions, as
        well as to redirect investors to from their reminder emails.
      </p>
      {#each destinationSiteList as domain, index}
        {#if !domain.delete}
          <div class="input-group">
            <div class="input-group-prepend">
              <div class="no-color input-group-text">https://</div>
            </div>
            <input
              class="domain-url-input"
              data-testid="destination-site-input-{index}"
              bind:value={destinationSiteList[0].url}
            />
            <button
              type="button"
              class="remove-destination-site-btn"
              class:is-invalid={domain.error}
              on:click={() => removeDestinationSite(index)}
            >
              <div class="remove-btn-icon">
                <RemoveIcon /> Remove
              </div>
            </button>
            {#if domain.error}
              <br />
              <div
                class="invalid-feedback"
                data-testid="destination-site-error-{index}"
              >
                {domain.error}
              </div>
            {/if}
          </div>
        {/if}
      {/each}
      {#if !destinationSiteList.find(domain => !domain.delete)}
        <button
          type="button"
          class="add-destination-site-btn"
          on:click={addNewDestinationSite}
          data-testid="add-destination-site-btn"
        >
          <div class="add-btn-icon">
            <AddIcon /> Add destination site
          </div>
        </button>
      {/if}
    </div>
  </div>
  <div class="mb-4">
    <div class="form-group">
      <label for="redirectUrl">Redirect URL</label>
      <p>Enter a URL to redirect investor to post-checkout</p>
      <input
        type="text"
        name="redirectUrl"
        id="redirectUrl"
        placeholder="e.g. https://example.com"
        class="form-control"
        class:is-invalid={errors['redirectUrl']}
        data-testid="redirect-url-input"
        bind:value={redirectUrl}
      />
      <div class="invalid-feedback">{errors['redirectUrl']}</div>
    </div>
  </div>
  {#if Boolean(destinationSiteList[0]?.url) && !destinationSiteList[0]?.delete}
    <Select
      emitChange
      {helpText}
      name="embeddable-flow-subdomain"
      items={issuerSubdomains}
      label="Embeddable Flow Subdomain"
      placeholder="Select a subdomain"
      valueField="id"
      labelField="name"
      bind:value={issuerSubdomainId}
      selectedLabel={currentSubdomain?.name}
    />
    <CopyToClipboardBox
      label="Embeddable Script Tag"
      subText="Copy this tag and paste it in the body of a page of your website to render the Deal's investor flow"
      name="scriptTag"
      value={embeddableScriptTagValue}
    >
      <div slot="additional-section">
        <ToggleButton
          activeLabel="Sandbox"
          inactiveLabel="Production"
          defaultValue={!scriptTagProduction}
          on:toggle={e => switchScriptTagEnvironment(!e.detail.value)}
        />
      </div>
    </CopyToClipboardBox>
    <div class="alert alert-primary mb-4" role="alert">
      Please note that the script will update if you change the destination
      site.
    </div>
  {:else}
    <div class="alert alert-danger mb-4" role="alert">
      You must add a destination site to see the Embeddable Script Tag
    </div>
  {/if}
{/if}

<Modal
  centered
  showHeader={false}
  isOpen={showScriptTagModal}
  close={() => (showScriptTagModal = false)}
  newLayout
>
  <div slot="content">
    Please make sure to contact your DealMaker account representative to
    complete DNS Record configuration for your destination site.
    <div class="d-flex justify-content-end">
      <button
        type="button"
        class="btn btn-primary"
        on:click={() => (showScriptTagModal = false)}
      >
        Ok
      </button>
    </div>
  </div>
</Modal>

<style lang="postcss">
  .domain-url-input {
    box-sizing: border-box;
    align-items: center;
    padding: 0.5rem 0.75rem;
    margin-right: 0.5rem;
    width: 25.688rem;
    height: 2.5rem;
    background: #ffffff;
    border: 0.063rem solid #d0d5dd;
    border-radius: 0 0.25rem 0.25rem 0;
    color: #667085;
  }
  .remove-destination-site-btn {
    width: 6.563rem;
    height: 2.5rem;
    background: #ffffff;
    border: 0.063rem solid #fda29b;
    box-shadow: 0 0.063rem 0.125rem rgba(16, 24, 40, 0.05);
    border-radius: 0.25rem;
    font-style: normal;
    font-weight: 500;
    font-size: 0.875rem;
    line-height: 1.25rem;
    color: #b42318;
  }
  .add-destination-site-btn {
    font-style: normal;
    font-weight: 500;
    font-size: 0.875rem;
    line-height: 1.25rem;
    color: #257a73;
    background: #ffffff;
    justify-content: center;
    padding: 0.5rem 0.875rem;
    width: 13.188rem;
    height: 2.25rem;
    border: none;
  }
  .input-group {
    margin-bottom: 0.5rem;
  }
  .input-group-text {
    color: #667085;
    background: #ffffff;
    border: 0.063rem solid #d0d5dd;
    box-shadow: 0 0.063rem 0.125rem rgba(16, 24, 40, 0.05);
    border-radius: 0.25rem;
  }
  .no-color {
    background-color: white;
    color: #667085;
  }
  .remove-btn-icon {
    & :global(svg) {
      margin-right: 0.25rem;
    }

    & :global(path) {
      stroke: #b42318;
    }
  }

  .add-btn-icon {
    & :global(path) {
      stroke: #257a73;
    }
  }
</style>
