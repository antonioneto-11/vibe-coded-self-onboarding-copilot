<script lang="ts">
  import SectionContainer from 'Components/AgreementTab/OfferingDetails/locals/SectionContainer.svelte';
  import Form from 'Components/Common/Form/Form.svelte';
  import UploadTermsAndConditions from 'Components/AgreementTab/TermsAndConditions.svelte';
  import AgreementCustomizationRequestModal from 'Components/AgreementTab/OfferingOverview/AgreementCustomizationRequestModal.svelte';
  import Jurisdiction from 'Components/AgreementTab/OfferingOverview/locals/Jurisdiction.svelte';
  import AlloyVerification from 'Components/AgreementTab/OfferingOverview/locals/AlloyVerification.svelte';
  import MaximumInvestment from 'Components/AgreementTab/OfferingOverview/locals/MaximumInvestment.svelte';
  import MinimumInvestment from 'Components/AgreementTab/OfferingOverview/locals/MinimumInvestment.svelte';
  import FundingGoal from 'Components/AgreementTab/OfferingOverview/locals/FundingGoal.svelte';
  import InvestmentProceedsGoal from 'Components/AgreementTab/OfferingOverview/locals/InvestmentProceedsGoal.svelte';
  import MinimumRaiseAmount from 'Components/AgreementTab/OfferingOverview/locals/MinimumRaiseAmount.svelte';
  import SecurityPrice from 'Components/AgreementTab/OfferingOverview/locals/SecurityPrice.svelte';
  import SecurityType from 'Components/AgreementTab/OfferingOverview/locals/SecurityType.svelte';
  import PageUrl from 'Components/AgreementTab/OfferingOverview/locals/PageUrl.svelte';
  import OfferingName from 'Components/AgreementTab/OfferingOverview/locals/OfferingName.svelte';
  import IssuerCompany from 'Components/AgreementTab/OfferingOverview/locals/IssuerCompany.svelte';
  import IssuerType from 'Components/AgreementTab/OfferingOverview/locals/IssuerType.svelte';
  import SaveButton from 'Components/AgreementTab/OfferingOverview/locals/SaveButton.svelte';
  import PublishButton from 'Components/AgreementTab/OfferingOverview/locals/PublishButton.svelte';
  import type {OfferingDetails} from 'Store/deals/agreements/offeringDetailsStore';
  import {offeringDetailsStore} from 'Store/deals/agreements/offeringDetailsStore';
  import {debounce} from 'lodash';
  import AdditionalDocuments from '../AdditionalDocuments/Section.svelte';
  import {isDealReadyForLaunchStore} from 'Components/Common/SideNavigationMenu/LaunchDeal/launchDealStore';

  export let params: OfferingDetails;
  export let show_agreement_customization: boolean = false;
  export let user_id: number = undefined;
  export let shw_onboarding_enabled: boolean = false;

  offeringDetailsStore.set(params);

  let isSaveButtonEnabled = false;
  const dealIsAmending = params.state === 'amending';

  const handleInput = debounce(() => {
    isSaveButtonEnabled = true;
    isDealReadyForLaunchStore.set(false);
  }, 500);
</script>

<div class="content">
  <SectionContainer title="Offering Overview">
    <Form on:input={handleInput}>
      <IssuerCompany />
      <IssuerType />
      <OfferingName />
      <SecurityType />
      <SecurityPrice />
      {#if shw_onboarding_enabled}
        <PageUrl />
      {/if}
      {#if $offeringDetailsStore.show_minimum_raise_amount}
        <MinimumRaiseAmount />
      {/if}
      <FundingGoal />
      {#if $offeringDetailsStore.kind === 'reg_a' || $offeringDetailsStore.kind === 'reg_cf'}
        <InvestmentProceedsGoal />
      {/if}
      <MinimumInvestment />
      <MaximumInvestment />
      {#if $offeringDetailsStore.kind === 'reg_d_506_c'}
        <AlloyVerification />
      {/if}
      <Jurisdiction />
    </Form>
  </SectionContainer>
  <UploadTermsAndConditions />
  <AdditionalDocuments />
  {#if show_agreement_customization}
    <AgreementCustomizationRequestModal />
  {/if}

  {#if isSaveButtonEnabled}
    <SaveButton bind:isSaveButtonEnabled />
  {:else if dealIsAmending}
    <PublishButton userId={user_id} />
  {/if}
</div>

<style lang="scss">
  .content {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 44rem;
    margin-bottom: 2.5rem;
  }
</style>
