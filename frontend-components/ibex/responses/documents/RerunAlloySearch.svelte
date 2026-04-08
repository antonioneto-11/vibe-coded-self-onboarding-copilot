<script lang="ts">
  import {onMount, tick} from 'svelte';
  import {debounce} from 'lodash';
  import {get} from 'svelte/store';
  import type {EntityTab} from 'Store/rerunAlloySearchStore';
  import {
    emptyFields,
    investorProfile,
    isDocumentReviewPending,
    searchEntitiesStatus,
    validateEntityFields,
  } from 'Store/rerunAlloySearchStore';
  import {investor} from 'Store/deals/investors/investorStore';
  import {currentUserId as currentUserIdStore} from 'Store/currentUserIdStore';
  import type {ValidationSchema} from 'Utility/validations/types';
  import {SearchEntityTypeCodes} from 'Utility/commons/searchEntityUtility';
  import {create as validate} from 'Utility/validations/validations';
  import {investorSearchEntityStatusMap} from 'Utility/deals/investors/searchEntity';
  import {getInvestor} from 'Utility/deals/investors/getInvestor';
  import Accordion from 'Components/Common/Accordion/Accordion.svelte';
  import IdentityVerificationTitle from 'Components/ibex/responses/documents/RerunAlloyTitle.svelte';
  import SearchEntityTabs from 'Components/ibex/responses/documents/SearchEntityTabs.svelte';
  import VerificationForm from 'Components/ibex/responses/documents/VerificationForm.svelte';
  import {isDocumentUploadPending} from 'Store/rerunAlloySearchStore';
  import type {SearchEntities} from 'Types/searchEntity/searchEntitiesType';
  import {InvestorCheckoutState} from 'Store/ibex/checkouts/sectionsStore';

  import Button from 'Catalyst/components/Button/Button.svelte';
  import waitForAml from 'Utility/checkoutFlow/documentUpload/waitForAml';

  export let dealId: number;
  export let investorId: number;
  export let investorProfileId: number;
  export let currentUserId: number = null;
  export let searchEntities: SearchEntities;
  export let showAccordions: boolean = false;
  export let onSubmit: () => void = () => {};

  let isSubmitEnabled: boolean = false;
  let isLoading: boolean = false;
  let activeTabValue: number;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let activeHolderStore: any;
  let entitiesTabs: EntityTab[] = [];
  let validationSchema: ValidationSchema = {};
  let openAccordion: number;

  const setEntity = (entityType: string, typeNum: number = null) => {
    const {
      jointHolder,
      signingOfficer,
      trustees,
      beneficialOwners,
      beneficiary,
    } = $investorProfile;

    switch (entityType) {
      case SearchEntityTypeCodes.INDIVIDUAL:
        return investorProfile;
      case SearchEntityTypeCodes.CORPORATION:
        return investorProfile;
      case SearchEntityTypeCodes.JOINT:
        return jointHolder;
      case SearchEntityTypeCodes.SIGNING_OFFICER:
        return signingOfficer;
      case SearchEntityTypeCodes.TRUSTEE:
        return get(trustees)[typeNum];
      case SearchEntityTypeCodes.BENEFICIAL_OWNER:
        return get(beneficialOwners)[typeNum];
      case SearchEntityTypeCodes.BENEFICIARY:
        return beneficiary;
      default:
        return null;
    }
  };

  onMount(() => {
    getInvestor(dealId, investorId).then(data => investor.set(data));
    currentUserIdStore.set(currentUserId);

    entitiesTabs = getTabs(searchEntities.entities);
    const activeIndex = entitiesTabs.findIndex(entity =>
      isDocumentUploadPending(entity.searchEntity)
    );
    const index = activeIndex === -1 ? 0 : activeIndex;
    activeTabValue = entitiesTabs[index]?.id;
    activeHolderStore = entitiesTabs[index]?.profileHolderStore;
  });

  const getTabs = (entities): EntityTab[] => {
    return entities.map(entity => {
      return {
        id: entity.id,
        label: entity.name,
        profileHolderStore: setEntity(entity.type, entity.typeNum),
        searchEntity: entity,
      };
    });
  };

  const handleValidate = (): void => {
    isSubmitEnabled = validateEntityFields(entitiesTabs);
  };

  const validateForm = () => {
    Object.keys(validationSchema).forEach(key => {
      validate(validationSchema[key], key, $activeHolderStore[key]).validate();
    });
  };

  const submit = async () => {
    if (validateEntityFields(entitiesTabs)) {
      isLoading = true;

      // for entities that had documents uploaded, remove any fields that may have been modified
      entitiesTabs.forEach(entityTab => {
        const {searchEntity} = entityTab;
        if (isDocumentReviewPending(searchEntity)) {
          const fields = emptyFields(searchEntity);

          entityTab.profileHolderStore.update(val => {
            Object.keys(fields).forEach(field => {
              delete val[field];
            });
            return val;
          });
        }
      });

      const updateResult =
        await investorProfile.updateProfile(investorProfileId);

      if (updateResult) {
        await investorProfile.rerunSearch(
          dealId,
          investorId,
          entitiesTabs
            .filter(entity => !isDocumentReviewPending(entity.searchEntity))
            .map(entity => entity.id)
        );

        await waitForAml(InvestorCheckoutState.CHECKOUT_COMPLETE);
      }

      onSubmit();
    } else {
      validateForm();
    }
    isLoading = false;
  };

  const setAccordion = async (index: number, tabId: number): Promise<void> => {
    await tick();
    openAccordion = index;
    activeTabValue = tabId;
  };

  $: entitiesTabs = getTabs(searchEntities.entities);
  $: activeSearchEntity = searchEntities?.entities?.find(
    entity => entity.id === activeTabValue
  );
</script>

<div
  class="rerun-alloy-search-container"
  data-testid="rerun-alloy-search-container"
>
  {#if showAccordions}
    <IdentityVerificationTitle
      title="Identity Verification"
      statusTxt={investorSearchEntityStatusMap[$searchEntitiesStatus]?.title}
      color={investorSearchEntityStatusMap[$searchEntitiesStatus]?.color}
    />

    {#each entitiesTabs as tab, index}
      {@const status = investorSearchEntityStatusMap[tab?.searchEntity?.status]}

      <Accordion
        isOpen={index === openAccordion}
        on:open={() => setAccordion(index, tab.id)}
      >
        <div slot="header" class="flex-grow-1 mr-2">
          <IdentityVerificationTitle
            title={tab.label}
            statusTxt={status?.title}
            color={status?.color}
          />
        </div>

        <VerificationForm
          slot="content"
          bind:profileHolderStore={tab.profileHolderStore}
          bind:validationSchema
          on:entityUpdate={debounce(handleValidate, 250)}
          bind:searchEntity={tab.searchEntity}
          showTitle={false}
          subscriptionId={$investor?.subscriptionId}
          {dealId}
          {investorId}
        />
      </Accordion>
    {/each}
  {:else}
    <SearchEntityTabs
      bind:entitiesTabs
      bind:activeTabValue
      bind:activeHolderStore
    />

    <VerificationForm
      bind:profileHolderStore={activeHolderStore}
      bind:validationSchema
      on:entityUpdate={debounce(handleValidate, 250)}
      bind:searchEntity={activeSearchEntity}
      subscriptionId={$investor?.subscriptionId}
      {dealId}
      {investorId}
    />
  {/if}

  <div class="mt-3 buttons-container">
    <slot name="left-button" />
    <Button
      type="submit"
      class="w-full"
      data-testid="button-submit"
      id="submit"
      label="Submit"
      disabled={!isSubmitEnabled || isLoading}
      on:click={submit}
    />
  </div>
</div>

<style lang="postcss">
  .rerun-alloy-search-container {
    & :global(.name-fields) {
      gap: 0.5rem;
    }

    & :global(.form-group) {
      margin-bottom: 0.5rem;
    }

    & :global(.no-color) {
      background-color: white;
      color: #667085;
    }

    & :global(.accordion) {
      border-radius: 4px;
      border: 1px solid #eaecf0;
    }

    & > :global(form) {
      scroll-margin: 11rem;

      & > :global(.form-group) {
        margin-bottom: 0rem;
      }
    }

    & > :global(.rerun-alloy-title) {
      padding-bottom: 1rem;
      border-bottom: 1px solid #eaecf0;
      margin-bottom: 1rem;
    }
  }

  .buttons-container {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    gap: 1rem;
  }
</style>
