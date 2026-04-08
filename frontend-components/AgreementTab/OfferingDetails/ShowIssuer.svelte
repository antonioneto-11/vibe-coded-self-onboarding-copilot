<script lang="ts">
  import Section from './locals/Section.svelte';
  import OverviewField from './locals/OverviewField.svelte';
  import AgreementCustomizationRequestModal from '../OfferingOverview/AgreementCustomizationRequestModal.svelte';
  import DealsAgreementContainer from './DealsAgreement/Container.svelte';
  import type {OfferingDetails} from './types';
  import type {OfferingDetails as OfferingDetailsParams} from 'Store/deals/agreements/offeringDetailsStore';
  import {offeringDetailsStore} from 'Store/deals/agreements/offeringDetailsStore';
  import AdditionalDocumentsUploadContainer from '../AdditionalDocuments/Container.svelte';
  import SectionContainer from './locals/SectionContainer.svelte';
  import {Button} from 'Catalyst/components/Button';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';

  let linkButtonIcon: 'link' | 'check' = 'link';

  export let details: OfferingDetails;
  export let params: OfferingDetailsParams;
  export let shwOnboardingEnabled = false;

  offeringDetailsStore.set(params);
  const fullPageUrl = params.page_url.deal_page_url;

  const showInvestmentProceedsGoal =
    $offeringDetailsStore.kind === 'reg_a' ||
    $offeringDetailsStore.kind === 'reg_cf';

  const copyLink = async () => {
    await navigator.clipboard.writeText(fullPageUrl);

    linkButtonIcon = 'check';

    setTimeout(() => {
      linkButtonIcon = 'link';
    }, 800);
  };
</script>

<div class="outer-container">
  <Section title="Offering Overview">
    <OverviewField label="Offering name" value={details.title} />
    <OverviewField
      label="Security type being offered"
      value={details.security_type}
    />
    <OverviewField label="Security price" value={details.security_price} />
    <OverviewField
      label="Minimum investment amount"
      value={details.minimum_investment_amount || 'N/A'}
    />
    {#if $offeringDetailsStore.show_minimum_raise_amount}
      <OverviewField
        label="Target minimum"
        value={details.minimum_raise_amount || 'N/A'}
      />
    {/if}
    <OverviewField label="Funding goal" value={details.funding_goal} />
    {#if showInvestmentProceedsGoal}
      <OverviewField
        label="Total investment proceeds"
        value={details.investment_proceeds_goal}
      />
    {/if}
    <OverviewField
      label="Ancillary fee"
      value={$offeringDetailsStore.ancillary_fee_settings
        .ancillary_fee_formatted}
    />
    <OverviewField label="Use DealMaker KYC/AML" value={details.kyc_aml} />
    {#if shwOnboardingEnabled && fullPageUrl}
      <OverviewField label="Page URL">
        <CatalystApp slot="value" data-testid="text-input">
          <div class="flex space-x-2 items-center">
            <span data-testid="page-url-span" class="truncate w-fit max-w-sm">
              {fullPageUrl}
            </span>

            <Button
              style="text"
              size="sm"
              label="Copy link"
              leadingIcon={linkButtonIcon}
              on:click={copyLink}
              data-testid="copy-link-button"
            />
          </div>
        </CatalystApp>
      </OverviewField>
    {/if}
    <OverviewField
      label="Accepting investors from"
      value={details.accept_investors_from}
    />
    {#if $offeringDetailsStore.kind === 'reg_cf'}
      <OverviewField
        label="Filing date"
        value={$offeringDetailsStore.filing_date_formatted}
      />
      <OverviewField
        label="Offering deadline"
        value={$offeringDetailsStore.form_c_date_formatted}
      />
    {/if}
  </Section>
  <DealsAgreementContainer dealId={details.id} />
  <SectionContainer title="Additional documents (optional)" closable={true}>
    <div class="inner-container">
      <AdditionalDocumentsUploadContainer />
    </div>
  </SectionContainer>
  <AgreementCustomizationRequestModal />
</div>

<style lang="scss">
  .outer-container {
    & > :global(*) + :global(*) {
      margin-top: 1.5rem;
    }
  }
  .inner-container {
    display: flex;
    justify-content: center;
    align-items: center;
  }
</style>
