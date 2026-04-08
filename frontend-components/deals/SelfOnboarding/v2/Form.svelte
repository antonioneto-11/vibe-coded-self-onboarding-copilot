<script lang="ts">
  import OfferingDetails from './components/OfferingDetails.svelte';
  import IssuerDetails from './components/IssuerDetails.svelte';
  import {
    dealSetupStore,
    hubspotIdStore,
    initialCompanyAttributes,
  } from 'Store/deals/setupStore';
  import {userCompaniesStore} from 'Store/deals/setup/userCompaniesStore';
  import type {
    OfferingType,
    OfferingQuestions,
    CompanyAttributes,
  } from 'Store/deals/setupStore';
  import Accordion from './components/Accordion.svelte';
  import Header from './components/Header.svelte';
  import GetInTouchBanner from './components/GetInTouchBanner.svelte';
  import Layout from './components/Layout.svelte';
  import type {Company} from 'Store/deals/setup/userCompaniesStore';
  import {newStyleStore} from 'Store/newStyleStore';
  import {onMount} from 'svelte';
  import {selectedContext} from 'Store/selectedContextStore';

  export let newStyle: boolean = false;
  export let dealSetup = null;
  export let userAccessibleCompanies: Company[];
  export let offeringTypes: OfferingType[];
  export let offeringQuestions: OfferingQuestions;
  export let hubspotId: string;
  export let companyAttributes: CompanyAttributes = initialCompanyAttributes;

  let hideCompanySelection: boolean;

  onMount(() => {
    newStyleStore.set(newStyle);
    hideCompanySelection =
      $newStyleStore && $selectedContext.type === 'Company';

    if (hideCompanySelection) {
      if (dealSetup) {
        dealSetupStore.set({...dealSetup});
      } else {
        dealSetupStore.updateValues({
          company_id: $selectedContext.id,
          countryCode: companyAttributes.countryAbbreviate,
          city: companyAttributes.city,
          regionCode: companyAttributes.stateAbbreviate,
          addressLine1: companyAttributes.street,
          postalCode: companyAttributes.postalCode,
          industries: companyAttributes.industries,
        });
      }
    } else {
      userCompaniesStore.set(userAccessibleCompanies);
      if (dealSetup) {
        // when editing an existing setup
        dealSetupStore.set({...dealSetup, currentStep: 2});
      }
    }

    if (hubspotId) hubspotIdStore.set(hubspotId);
  });

  const onAccordionClick = () => {
    if ($dealSetupStore.currentStep === 1) return;
    dealSetupStore.updateValues({currentStep: 1});
  };
</script>

<Layout>
  {#if hideCompanySelection}
    <div class="header">Offering details</div>
    <OfferingDetails
      {offeringTypes}
      raiseKindOptions={offeringQuestions.raise_kind_options}
      raiseConstituentOptions={offeringQuestions.raise_constituent_options}
      raiseThresholdOptions={offeringQuestions.raise_threshold_options}
      additionalJurisdictionOptions={offeringQuestions.additional_jurisdiction_options}
    />
  {:else}
    <Header />
    <Accordion
      step={1}
      title="Issuer Details"
      isOpen={$dealSetupStore.currentStep === 1}
      on:click={onAccordionClick}
      value={$dealSetupStore.currentStep === 2
        ? $dealSetupStore.company_name
        : ''}
    >
      <IssuerDetails />
    </Accordion>
    <Accordion
      step={2}
      title="Offering Details"
      isOpen={$dealSetupStore.currentStep === 2}
      isDisabled={$dealSetupStore.currentStep === 1}
    >
      <OfferingDetails
        {offeringTypes}
        raiseKindOptions={offeringQuestions.raise_kind_options}
        raiseConstituentOptions={offeringQuestions.raise_constituent_options}
        raiseThresholdOptions={offeringQuestions.raise_threshold_options}
        additionalJurisdictionOptions={offeringQuestions.additional_jurisdiction_options}
      />
    </Accordion>
    <GetInTouchBanner />
  {/if}
</Layout>

<style>
  .header {
    color: #60728e;
    font-size: 1.125rem;
    font-weight: 500;
    line-height: 1.75rem;
    margin-bottom: 1.5rem;
    margin-left: 1.5rem;
  }
</style>
