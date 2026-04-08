<script lang="ts">
  import {Button} from 'Catalyst/components/Button';
  import {entity} from 'Store/ibex/checkouts/profileStore';
  import {accreditationCategories} from 'Utility/investorCheckout/investorConfirmation/accreditationOptions';
  import AnswerComponentContainer from '../AnswerComponentContainer.svelte';
  import ThirdPartyVerification from './verificationTypes/externalVerifier/ThirdPartyVerification.svelte';
  import SupportingDocumentsVerification from './verificationTypes/supportingDocuments/SupportingDocumentsVerification.svelte';
  import SignedLetterVerification from './verificationTypes/signedLetter/SignedLetterVerification.svelte';
  import {withoutSubcategories as withoutSubcategoriesConfig} from 'Utility/investorCheckout/investorConfirmation/accreditationOptions/replacementConfigs';
  import YesAnswerAccordion from './YesAnswerAccordion.svelte';
  import {selectedVerificationMethod} from '../../stores/isSectionFinished';
  import {VerificationMethod} from 'Types/deals/investors/verification506cRequests';
  import Select from './snowflakes/Select/Select.svelte';
  import {getCountryCode} from 'Utility/checkoutFlow/investorProfile';
  import {deal, investor} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {canadianWithUsDealType} from 'Utility/checkoutFlow/contactInformation/regionBlocks/rulesCanada';
  import type {DealRaiseTypeCodes} from 'Store/ibex/checkouts/investorCheckoutStore';
  import type {CaAccreditedOptionValue} from 'Types/investorProfile/accreditedOptionTypes';
  import {defaultCaAccreditedCategory} from 'Utility/investorCheckout/investorConfirmation/accreditationOptions/caCategories';
  import {defaultUsAccreditedCategory} from 'Utility/investorCheckout/investorConfirmation/accreditationOptions/usCategories';
  import {isSkipped} from '../../stores/isSkipped';
  import SectionStatusBadge from '../../SectionStatusBadge.svelte';
  import {
    closeVerificationSection,
    updateAccreditedOption,
  } from 'Store/ibex/checkouts/sections/verificationsStore';
  import {isInvestorAtLeastSigned} from 'Utility/investorFlow/investorState';
  import {onMount} from 'svelte';

  let selectedUSCategory: string = $entity.usAccreditedCategory;
  let selectedCACategory: CaAccreditedOptionValue =
    $entity.caAccreditedCategory;
  let selectedAccordionPosition: number;
  let isCategorySelectDisable: boolean = false;

  $: entityType = $entity.type;
  $: defaultUSCategory = defaultUsAccreditedCategory(entityType);
  $: defaultCACategory = defaultCaAccreditedCategory(entityType);

  const isCanadianEntity = canadianWithUsDealType(
    getCountryCode($entity),
    $deal?.raise_type_code as DealRaiseTypeCodes
  );

  const usAccreditationLabel: string = isCanadianEntity
    ? 'USA accreditation:'
    : 'I qualify based on my:';

  const handleToggle = (event: {detail: {position: number}}) => {
    selectedAccordionPosition = event.detail.position;
  };

  $: if (selectedUSCategory && selectedUSCategory !== 'not_accredited') {
    entity.update(entity => {
      entity.usAccreditedCategory = selectedUSCategory;

      return entity;
    });
  } else {
    selectedUSCategory = defaultUSCategory;

    entity.update(entity => {
      entity.usAccreditedCategory = defaultUSCategory;
      return entity;
    });
  }

  $: if (selectedCACategory) {
    entity.update(entity => {
      entity.caAccreditedCategory = selectedCACategory;

      return entity;
    });
  } else if (isCanadianEntity) {
    selectedCACategory = defaultCACategory;

    entity.update(entity => {
      entity.caAccreditedCategory = defaultCACategory;
      return entity;
    });
  }

  $: ({usCategories, caCategories} = accreditationCategories(
    $entity.type,
    withoutSubcategoriesConfig
  ));

  $: isAccordionOpen = (method: VerificationMethod, position: number) => {
    if (selectedAccordionPosition) {
      return selectedAccordionPosition === position;
    } else if ($selectedVerificationMethod) {
      return $selectedVerificationMethod === method;
    }

    return false;
  };

  let onSubmit = () => {
    entity.update(entity => {
      entity.usAccreditedCategory = selectedUSCategory;
      entity.caAccreditedCategory = selectedCACategory;
      return entity;
    });
  };

  const skipVerification = () => {
    closeVerificationSection();

    updateAccreditedOption($deal, $investor);

    isSkipped.set(true);
  };

  onMount(() => {
    if (isInvestorAtLeastSigned($investor.state)) {
      isCategorySelectDisable = true;
    }
  });
</script>

<AnswerComponentContainer>
  <div class="space-y-4 !mb-4">
    {#if isCanadianEntity}
      <Select
        bind:value={selectedCACategory}
        label="Canadian accreditation:"
        options={caCategories.main}
        additionalOptions={caCategories.additional}
        id="ca"
        disabled={isCategorySelectDisable}
      />
    {/if}
    <Select
      bind:value={selectedUSCategory}
      label={usAccreditationLabel}
      options={usCategories.main}
      additionalOptions={usCategories.additional}
      id="us"
      disabled={isCategorySelectDisable}
    />
  </div>
  <YesAnswerAccordion
    isOpen={isAccordionOpen(VerificationMethod.EXTERNAL_VERIFIER, 1)}
    position={1}
    heading="Third-party verification (Easiest)"
    on:toggle={handleToggle}
  >
    <SectionStatusBadge slot="header-decoration" class="!mt-1" size="sm" />
    <ThirdPartyVerification slot="body" bind:onSubmit />
  </YesAnswerAccordion>
  <div
    class="text-sm text-[var(--palettes-neutral-700,_#475467)] !my-4 text-center"
  >
    Or
  </div>
  <div class="space-y-2">
    <YesAnswerAccordion
      isOpen={isAccordionOpen(VerificationMethod.SIGNED_LETTER, 2)}
      position={2}
      heading="Upload signed letter"
      on:toggle={handleToggle}
    >
      <SectionStatusBadge slot="header-decoration" class="!mt-1" size="sm" />
      <SignedLetterVerification slot="body" bind:onSubmit />
    </YesAnswerAccordion>
    <YesAnswerAccordion
      isOpen={isAccordionOpen(VerificationMethod.SUPPORTING_DOCUMENTS, 3)}
      position={3}
      heading="Upload supporting documents"
      on:toggle={handleToggle}
    >
      <SectionStatusBadge slot="header-decoration" class="!mt-1" size="sm" />
      <SupportingDocumentsVerification slot="body" bind:onSubmit />
    </YesAnswerAccordion>
  </div>
  <Button
    class="w-full *:font-medium !mt-4"
    label="Skip verifications, I'll do it later"
    size="sm"
    style="text"
    on:click={() => skipVerification()}
  />
</AnswerComponentContainer>
