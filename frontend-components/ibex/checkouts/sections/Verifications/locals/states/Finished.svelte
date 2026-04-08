<script lang="ts">
  import {VerificationMethod} from 'Types/deals/investors/verification506cRequests';
  import ThirdPartyVerification from '../answers/yes/verificationTypes/externalVerifier/ThirdPartyVerification.svelte';
  import SignedLetterVerification from '../answers/yes/verificationTypes/signedLetter/SignedLetterVerification.svelte';
  import SupportingDocumentsVerification from '../answers/yes/verificationTypes/supportingDocuments/SupportingDocumentsVerification.svelte';
  import AdditionalInformation from '../answers/AdditionalInformation.svelte';
  import {entity} from 'Store/ibex/checkouts/profileStore';
  import {accreditationCategories} from 'Utility/investorCheckout/investorConfirmation/accreditationOptions';
  import {canadianWithUsDealType} from 'Utility/checkoutFlow/contactInformation/regionBlocks/rulesCanada';
  import {getCountryCode} from 'Utility/checkoutFlow/investorProfile';
  import {deal} from 'Store/ibex/checkouts/investorCheckoutStore';
  import type {DealRaiseTypeCodes} from 'Store/ibex/checkouts/investorCheckoutStore';

  export let verificationMethod: VerificationMethod;
  export let onSubmit: () => void = () => {};

  let selectedUsCategoryDescription: string;
  let selectedCaCategoryDescription: string;

  const verificationComponents = {
    [VerificationMethod.EXTERNAL_VERIFIER]: ThirdPartyVerification,
    [VerificationMethod.SIGNED_LETTER]: SignedLetterVerification,
    [VerificationMethod.SUPPORTING_DOCUMENTS]: SupportingDocumentsVerification,
  };

  $: isCanadianEntity = canadianWithUsDealType(
    getCountryCode($entity),
    $deal?.raise_type_code as DealRaiseTypeCodes
  );

  $: usCategoryText = isCanadianEntity
    ? 'USA accreditation'
    : 'Selected category';

  const setSelectedUsCategoryDescription = () => {
    const {usCategories, caCategories} = accreditationCategories($entity.type);
    selectedUsCategoryDescription = usCategories.all.find(
      ({value}) => value === $entity.usAccreditedCategory
    ).description;

    if (isCanadianEntity) {
      selectedCaCategoryDescription = caCategories.all.find(
        ({value}) => value === $entity.caAccreditedCategory
      ).description;
    }
  };

  $: if ($entity.usAccreditedCategory || $entity.caAccreditedCategory) {
    setSelectedUsCategoryDescription();
  }

  $: Component = verificationMethod
    ? verificationComponents[verificationMethod]
    : AdditionalInformation;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  $: ComponentWithProps = Component as any;
</script>

<div data-testid="verifications-section-finished">
  <div
    class="!mt-5 text-sm font-medium text-[var(--palettes-slate-blue-500,_#667085)]"
  >
    <div class="flex justify-between">
      <div>Are you an accredited investor?</div>
      <div class="font-semibold text-[var(--palettes-slate-blue-700,_#344054)]">
        Yes
      </div>
    </div>
    <div class="mt-2 space-y-2">
      {#if isCanadianEntity}
        <div class="flex">
          <div class="flex-1">Canadian accreditation</div>
          <div class="flex-1 text-[var(--palettes-slate-blue-700,_#1D2939)]">
            {selectedCaCategoryDescription}
          </div>
        </div>
      {/if}
      <div class="flex">
        <div class="flex-1">{usCategoryText}</div>
        <div class="flex-1 text-[var(--palettes-slate-blue-700,_#1D2939)]">
          {selectedUsCategoryDescription}
        </div>
      </div>
    </div>
  </div>

  {#if Component === AdditionalInformation}
    <svelte:component this={Component} />
  {:else}
    <svelte:component this={ComponentWithProps} {onSubmit} />
  {/if}
</div>
