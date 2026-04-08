<script lang="ts">
  import {getContext, onMount} from 'svelte';
  import type {AppContext} from 'Store/sveltekit/store';
  import CustomTooltip from 'Components/Common/CustomTooltip.svelte';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import InfoCircle from 'Components/Common/icons/InfoCircle.svelte';
  import Input from 'Components/Common/FormManager/Input.svelte';
  import InputGroup from 'Components/Common/FormManager/InputGroup.svelte';
  import ReadonlyCopy from 'Components/Common/FormManager/ReadonlyCopy.svelte';
  import TagInput from 'Components/Common/FormManager/TagInput.svelte';
  import Select from 'Components/Common/FormManager/Select.svelte';
  import {settingsStore} from 'Store/ttw/settingSteps';
  import {selectSection} from 'Store/launchChecklistStore';
  import {overviewValidationSchema} from 'Store/ttwStore';
  import {
    campaignTitle,
    currentCampaign,
    currentCompanyId,
    updateCampaign,
  } from 'Store/ttw/campaignStore';
  import Checkbox from 'Components/Common/Form/Checkbox.svelte';
  import FloatingFormActions from 'Catalyst/components/FloatingFormActions/FloatingFormActions.svelte';
  import {CampaignState, type TtwCampaign} from 'Types/Ttw/TtwTypes';
  import {dealMakerUrl} from 'Store/embedded/embeddedFlowStore';

  export let edit: boolean = false;

  const {redirectTo}: AppContext = getContext('sveltekit');
  const emailDomainsLink: string = `/companies/${$currentCompanyId}/settings?subtab=email_domains`;
  const campaignStored: TtwCampaign = {...$currentCampaign};
  const surveyEnabled: boolean = $currentCampaign.surveyEnabled;
  const titleContent = `${
    surveyEnabled ? '' : 'Reservation '
  }Campaign Settings`;
  let isValid: boolean = false;
  let isLoading: boolean = false;
  let errorList;

  const handleChange = () => {
    settingsStore.initialize($errorList);
  };

  const redirectToCorrectSubStep = (): void => {
    const nextStep =
      $currentCampaign.kind === 'survey' ? 'survey' : 'landing-page';
    const path = `/v2/ttw/${$currentCompanyId}/campaigns/${$currentCampaign.id}/settings/${nextStep}`;

    if ($currentCampaign.pageId && nextStep === 'landing-page') {
      selectSection($settingsStore, 'select');
      redirectTo(`${path}/${$currentCampaign.pageId}/select`);
    } else {
      selectSection($settingsStore, nextStep);
      redirectTo(path);
    }
  };

  const onHandleSaveCampaign = async () => {
    isLoading = true;
    if (isValid) {
      await updateCampaign($currentCampaign);
      campaignTitle.set($currentCampaign.name);

      if ($currentCampaign.state === CampaignState.LAUNCHED && edit) {
        edit = false;
      }
      if ($currentCampaign.state === CampaignState.DRAFT) {
        redirectToCorrectSubStep();
      }
    }
    isLoading = false;
  };

  const onHandleCancel = (): void => {
    $currentCampaign = {...campaignStored};
    edit = false;
  };

  onMount(() => {
    campaignTitle.set($currentCampaign.name);
  });

  const scriptContent = `<${'script'} src="${$dealMakerUrl}/ttw/reservation.js" crossorigin="anonymous">
  </${'script'}><dm-reservation campaign-id="${
    $currentCampaign.id
  }"> </dm-reservation>`;
</script>

<div class="overview-settings-container" data-testid="overview-settings">
  <Form schema={overviewValidationSchema} bind:errorList bind:valid={isValid}>
    <h2 class="item" data-testid="overview-campaign-title">{titleContent}</h2>
    {#if surveyEnabled}
      <div class="item">
        <label for="campaign-kind">Campaign type</label>
        <div class="input-container">
          <Select
            class="w-full"
            id="campaignKind"
            name="campaignKind"
            bind:value={$currentCampaign.kind}
            placeholder="Select campaign type"
            selectedLabel={$currentCampaign.kind.charAt(0).toUpperCase() +
              $currentCampaign.kind.slice(1)}
            on:blur={handleChange}
            labelField="label"
            valueField="value"
            items={[
              {label: 'Reservation', value: 'reservation'},
              {label: 'Survey', value: 'survey'},
            ]}
          />
        </div>
      </div>
    {/if}
    <div class="item">
      <label for="campaign-name">Reservation campaign name*</label>
      <div class="input-container">
        <Input
          id="campaignName"
          name="campaignName"
          bind:value={$currentCampaign.name}
          placeholder="Insert campaign name"
          on:blur={handleChange}
        />
      </div>
    </div>
    <div class="item">
      <div>
        <label for="campaign-tags">Tag</label>
        <CustomTooltip>
          <InfoCircle slot="source" />
          <p class="info-text" slot="htmlMarkup">
            These tags will be added to any user profiles participating in this
            reservation campaign so you can identify them later.
          </p>
        </CustomTooltip>
      </div>
      <div class="input-container">
        <TagInput
          id="campaign-tags"
          bind:values={$currentCampaign.tags}
          selectName="campaign-tags"
          on:valuesChange={handleChange}
        />
      </div>
    </div>
    <div class="item">
      <div>
        <label for="campaign-tags">Add GTM</label>
        <CustomTooltip>
          <InfoCircle slot="source" />
          <p class="info-text" slot="htmlMarkup">
            By providing a GTM account ID you will be able to see session
            analytics in Google Analytics. To learn more about setting up a GTM
            account visit our help centre
            <a
              href="https://help.dealmaker.tech/create-a-google-tag-manager-account"
              target="_blank"
              class="tooltip-link">here.</a
            >
          </p>
        </CustomTooltip>
      </div>
      <div class="input-container gtm-tag-input">
        <Input
          id="gtmTag"
          name="gtmTag"
          placeholder="GTM-XXXXXXX"
          bind:value={$currentCampaign.gtmTag}
          on:blur={handleChange}
        />
        <Checkbox name="enableServerGtm" label="Enable server side tagging" />
      </div>
    </div>
    <div class="item">
      <div>
        <label for="redirect-url">
          Redirect link after reservation closes
        </label>
        <CustomTooltip>
          <InfoCircle slot="source" />
          <p class="info-text" slot="htmlMarkup">
            Once the reservation campaign closes, the users visiting this page
            will be redirected to this link.
          </p>
        </CustomTooltip>
      </div>
      <div class="input-container">
        <Input
          id="redirectLink"
          name="redirectLink"
          placeholder="Paste url here redirect link"
          bind:value={$currentCampaign.redirectLink}
          on:blur={handleChange}
        />
      </div>
    </div>
    <div class="item edit-page-link-item">
      <InputGroup
        name="editPageLink"
        title="Edit page URL"
        label="reserve.website.com"
      >
        <div slot="tooltipText">
          A custom domain link with your branding is often more effective. Set
          up your custom domain in company settings and use this field to
          customize the reservation link to market your reservation round.
        </div>
        <div slot="subtitle">
          <a href={emailDomainsLink} target="_blank" class="subtitle-link"
            >Click here</a
          > if you want to customize your domain.
        </div>
        <div slot="input" class="input edit-page-link-input">
          <Input
            id="editPageLink"
            name="editPageLink"
            placeholder="Edit page here"
            bind:value={$currentCampaign.editPageLink}
            validationMessage={false}
            on:blur={handleChange}
            disabled={!$currentCampaign.subdomainEnabled}
          />
        </div>
      </InputGroup>
    </div>
    {#if !$currentCampaign.subdomainEnabled}
      <div class="item reservation-link-item">
        <div>
          <label for="campaign-url-readonly"> Reservation link </label>
          <CustomTooltip>
            <InfoCircle slot="source" />
            <p class="info-text" slot="htmlMarkup">
              Copy this link to market your reservation round.
            </p>
          </CustomTooltip>
        </div>
        <div class="input-container reservation-link-input">
          <ReadonlyCopy
            id="campaign-url-readonly"
            name="reservationLink"
            value={$currentCampaign.reservationLink}
            disabled
          />
        </div>
      </div>
    {/if}
    <div class="item destination-site-item">
      <div>
        <label for="destination-site"> Destination site </label>
        <CustomTooltip>
          <InfoCircle slot="source" />
          <p class="info-text" slot="htmlMarkup">
            Insert the URL of the landing page which is embedding the
            reservation campaign checkout.
          </p>
        </CustomTooltip>
      </div>
      <div class="input-container destination-site-input">
        <Input
          id="destinationSite"
          name="destinationSite"
          placeholder="Paste url here destination site"
          bind:value={$currentCampaign.destinationSite}
          on:blur={handleChange}
        />
      </div>
    </div>
    <div class="item copy-script-item">
      <div>
        <label for="campaign-url-readonly"> Embeddable checkout script </label>
        <CustomTooltip>
          <InfoCircle slot="source" />
          <p class="info-text" slot="htmlMarkup">
            Copy this script to embed the reservation campaign checkout on your
            website.
          </p>
        </CustomTooltip>
      </div>
      <div class="input-container copy-script-input">
        <ReadonlyCopy
          id="copy-script-readonly"
          name="copyScript"
          value={scriptContent}
          disabled
        />
      </div>
    </div>
    <div class="item">
      <div class="input-container">
        <Checkbox
          name="makeNameRequired"
          label="Make name field required"
          bind:isChecked={$currentCampaign.nameRequired}
        />
      </div>
    </div>
    <div class="item">
      <div class="input-container">
        <Checkbox
          name="makePhoneNumberRequired"
          label="Make phone number field required"
          bind:isChecked={$currentCampaign.phoneRequired}
        />
      </div>
    </div>
  </Form>
  {#if $currentCampaign.state === CampaignState.LAUNCHED}
    <FloatingFormActions
      class="fixed bottom-6"
      primaryLabel="Save"
      primaryType="submit"
      secondaryAction
      on:primary-action={onHandleSaveCampaign}
      on:secondary-action={onHandleCancel}
      secondaryLabel="Cancel"
      disabled={!isValid}
    />
  {:else}
    <FloatingFormActions
      class="fixed bottom-10"
      primaryLabel="Save & Next"
      disabled={isLoading || !isValid}
      on:primary-action={onHandleSaveCampaign}
    />
  {/if}
</div>

<style lang="scss">
  .overview-settings-container {
    max-width: 720px;
    border-radius: 16px;
    border: #eaecf5 solid 1px;
    padding: 1.5rem;

    & h2 {
      font-size: 1.125rem;
      font-weight: 500;
      line-height: 1.75rem;
    }
    & .item {
      border-bottom: #eaecf5 solid 1px;
      padding: 1rem 0;
      display: flex;
      flex-direction: column;
      align-items: start;
      justify-content: space-between;
      @media screen and (min-width: 768px) {
        align-items: center;
        flex-direction: row;
      }
      & .input-container {
        width: 100%;
        @media screen and (min-width: 768px) {
          max-width: 20.25rem;
        }
      }
      & :global(.form-group) {
        margin-bottom: 0;
      }
      & :global(.custom-tooltip) {
        & :global(svg) {
          max-height: 1rem;
          max-width: 1rem;
          vertical-align: text-bottom;
        }
        & :global(path) {
          stroke: #98a2b3;
        }
      }
      &:first-child {
        padding-top: 0;
      }
      &:last-child {
        border-bottom: none;
        padding-bottom: 0;
      }
      & label {
        font-size: 0.875rem;
        font-weight: 500;
        line-height: 1.25rem;
      }
      & p.info-text {
        font-size: 0.75rem;
        font-weight: 400rem;
        color: #ffffff;
      }
    }
    .input {
      width: 100%;
    }

    & :global(.tooltip-markup) {
      max-width: 250px;
    }

    .edit-page-link-item {
      & :global(.inner-label) {
        height: 2.75rem;
      }
    }

    .copy-script-input {
      & :global(.copy-button) {
        height: 2.75rem;
      }
    }

    .reservation-link-item {
      & .reservation-link-input {
        & :global(.copy-button) {
          height: 2.75rem;
        }
      }
    }
  }
  .subtitle-link {
    color: #257a73;
    font-weight: 500;
  }

  .tooltip-link {
    font-weight: 500;
    text-decoration: underline;
  }

  .gtm-tag-input {
    & :global(.checkbox-container) {
      margin-top: 0.5rem;
    }
  }
</style>
