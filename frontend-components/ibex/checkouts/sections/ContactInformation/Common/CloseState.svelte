<script lang="ts">
  import {get} from 'svelte/store';
  import {EntityTypes} from 'Store/investorProfile/profilesStore';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';
  import {entity} from 'Store/ibex/checkouts/profileStore';
  import {dateIsEmpty} from 'Utility/commons/dateField';
  import {countryRequiresPostalCode} from 'Utility/commons/countries/postalCodeRequirement';
  import {dealFlags} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {dealExperiments} from 'Store/InvestorFlowStore';
  import type {BaseEntity} from 'Store/investorProfile/entityStore';

  import CloseStateDetails from 'Components/ibex/checkouts/sections/ContactInformation/Common/CloseStateDetails.svelte';
  import JointHolderBadge from 'Components/ibex/checkouts/sections/ContactInformation/JointHolderBadge.svelte';
  import SummaryV2 from 'Components/ibex/checkouts/SectionsV2/ContactInformation/Summary.svelte';

  export let openSection: Function;

  // It needs to be recomputed every time the entity changes, so that in case the type changes, we are also updating the UI
  $: entityType = $entity.type;

  const beneficialOwners = $entity.beneficialOwners;
  const jointHolder = $entity.jointHolder;
  const signingOfficer = $entity.signingOfficer;
  const beneficiary = $entity.beneficiary;
  const trustees = $entity.trustees;

  const containsSummaryInfo = (store: BaseEntity): boolean => {
    if (!store) return false;

    const addressFields = countryRequiresPostalCode(store.countryCode ?? '')
      ? 'addressLine1 city regionCode postalCode'
      : 'addressLine1 city regionCode';

    const summaryFields = [
      'title',
      'firstName',
      'lastName',
      addressFields,
      'phoneNumber',
      'dateOfBirth',
      'tin',
    ];

    return summaryFields.some(fields => {
      return fields
        .split(' ')
        .every(
          field =>
            !!store[field] &&
            (field === 'dateOfBirth' ? !dateIsEmpty(store[field]) : true)
        );
    });
  };

  const entityHasInfo = {
    mainEntity: containsSummaryInfo($entity),
    jointHolder: containsSummaryInfo($jointHolder),
    signingOfficer: containsSummaryInfo($signingOfficer),
    beneficiary: containsSummaryInfo($beneficiary),
    beneficialOwners: !$beneficialOwners
      ? []
      : $beneficialOwners.map(owner => containsSummaryInfo(get(owner))),
    trustees: !$trustees
      ? []
      : $trustees.map(trustee => containsSummaryInfo(get(trustee))),
  };

  const separator = {
    jointHolder: entityHasInfo.mainEntity,
    signingOfficer: entityHasInfo.mainEntity,
    beneficiary: entityHasInfo.beneficiary,
    beneficialOwners: entityHasInfo.mainEntity || entityHasInfo.signingOfficer,
    trustees: entityHasInfo.mainEntity || entityHasInfo.signingOfficer,
  };

  $: summaryCardsV2 =
    $dealExperiments.displaySteppedNavigation &&
    $dealFlags.investor_conversion_new_summary_cards;
</script>

<div
  use:accessibilityClick={() => openSection()}
  data-testid="contact-info-close-state-container"
>
  {#if entityType === EntityTypes.INDIVIDUAL && entityHasInfo.mainEntity}
    {#if summaryCardsV2}
      <div class="mt-1">
        <SummaryV2 {entity} label="Individual" />
      </div>
    {:else}
      <CloseStateDetails store={entity} title={'Individual Investor'} />
    {/if}
  {/if}

  {#if entityType === EntityTypes.JOINT}
    {#if summaryCardsV2}
      {#if entityHasInfo.mainEntity}
        <div class="mt-1">
          <SummaryV2 {entity} label="Primary Holder" />
        </div>
      {/if}

      {#if entityHasInfo.jointHolder}
        <div class="mt-4">
          <SummaryV2 entity={$entity.jointHolder} label="Joint Holder" />
        </div>
      {/if}
    {:else}
      <JointHolderBadge entityStore={$entity} />
      {#if entityHasInfo.mainEntity}
        <CloseStateDetails store={entity} title={'Primary Holder'} />
      {/if}
      {#if entityHasInfo.jointHolder}
        {#if separator.jointHolder}<div class="separator" />{/if}
        <CloseStateDetails store={$entity.jointHolder} title="Joint Holder" />
      {/if}
    {/if}
  {/if}

  {#if entityType === EntityTypes.CORPORATION}
    {#if summaryCardsV2}
      {#if entityHasInfo.mainEntity}
        <div class="mt-1">
          <SummaryV2 {entity} label="Corporation" />
        </div>
      {/if}

      {#if entityHasInfo.signingOfficer}
        <div class="mt-4">
          <SummaryV2 entity={$entity.signingOfficer} label="Signing Officer" />
        </div>
      {/if}

      {#each $beneficialOwners as beneficialOwner, i}
        {#if entityHasInfo.beneficialOwners[i]}
          <div class="mt-4">
            <SummaryV2 entity={beneficialOwner} label="Beneficial Owner" />
          </div>
        {/if}
      {/each}
    {:else}
      {#if entityHasInfo.mainEntity}
        <CloseStateDetails store={entity} title={'Corporation Information'} />
      {/if}
      {#if entityHasInfo.signingOfficer}
        {#if separator.signingOfficer}<div class="separator" />{/if}
        <CloseStateDetails
          store={$entity.signingOfficer}
          title="Signing Officer"
        />
      {/if}

      {#each $beneficialOwners as beneficialOwner, i}
        {#if entityHasInfo.beneficialOwners[i]}
          {#if i !== 0 || separator.beneficialOwners}
            <div class="separator" />
          {/if}
          <CloseStateDetails store={beneficialOwner} title="Beneficial Owner" />
        {/if}
      {/each}
    {/if}
  {/if}

  {#if entityType === EntityTypes.TRUST}
    {#if summaryCardsV2}
      {#if entityHasInfo.mainEntity}
        <div class="mt-1">
          <SummaryV2 {entity} label="Trust" />
        </div>
      {/if}

      {#each $trustees as trustee, i}
        {#if entityHasInfo.trustees[i]}
          <div class="mt-4">
            <SummaryV2
              entity={trustee}
              label={i === 0 ? 'Signing Trustee' : 'Trustee'}
            />
          </div>
        {/if}
      {/each}
    {:else}
      {#if entityHasInfo.mainEntity}
        <CloseStateDetails store={entity} title={'Trust Information'} />
      {/if}

      {#each $trustees as trustee, i}
        {#if entityHasInfo.trustees[i]}
          <div class="separator" />
          <CloseStateDetails store={trustee} title="Trustee" />
        {/if}
      {/each}
    {/if}
  {/if}

  {#if entityType === EntityTypes.MANAGED}
    {#if summaryCardsV2}
      {#if entityHasInfo.mainEntity}
        <div class="mt-1">
          <SummaryV2 {entity} label="IRA" />
        </div>
      {/if}
      {#if entityHasInfo.beneficiary}
        <div class="mt-4">
          <SummaryV2 entity={$entity.beneficiary} label="Individual" />
        </div>
      {/if}
    {:else}
      {#if entityHasInfo.mainEntity}
        <CloseStateDetails store={entity} title={'IRA account'} />
      {/if}
      {#if entityHasInfo.beneficiary}
        {#if separator.beneficiary}<div class="separator" />{/if}
        <CloseStateDetails
          store={$entity.beneficiary}
          title="Individual Information"
        />
      {/if}
    {/if}
  {/if}
</div>

<style lang="postcss">
  .separator {
    border-bottom: 1px solid #e6e6e6;
    margin: 0.5rem;
  }
</style>
