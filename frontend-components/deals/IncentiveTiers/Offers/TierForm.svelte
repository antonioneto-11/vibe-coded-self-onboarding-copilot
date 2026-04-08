<script lang="ts">
  import FormManager from 'Components/Common/FormManager/Form.svelte';
  import FreeSharesForm from 'Components/deals/IncentiveTiers/Offers/FreeSharesForm.svelte';
  import ConsumableCodesForm from 'Components/deals/IncentiveTiers/Offers/ConsumableCodesForm.svelte';
  import LoyaltyForm from 'Components/deals/IncentiveTiers/Offers/LoyaltyForm.svelte';
  import {
    TierType,
    type IncentiveTier,
  } from 'Types/incentiveTier/incentiveTierTypes';
  import Input from 'Components/Common/FormManager/Input.svelte';
  import TierPreview from 'Components/deals/IncentiveTiers/Offers/TierPreview.svelte';
  import MerchandiseInput from 'Components/deals/IncentiveTiers/Common/MerchandiseInput.svelte';
  import FreeSharesInput from 'Components/deals/IncentiveTiers/Common/FreeSharesInput.svelte';
  import {addDirtyTierForm} from 'Store/incentiveTierStore';
  import DiscountInput from 'Components/deals/IncentiveTiers/Common/DiscountInput.svelte';
  import TimeTierRanges from 'Components/deals/IncentiveTiers/Offers/TimeBased/TimeTierRanges.svelte';
  import {
    isTimeTier,
    isFreeSharesTier,
  } from 'Store/deals/incentiveTiers/tierTypesUtils';
  import {getValidationSchemaForTier} from 'Utility/validations/incentiveTier/incentiveTierSchemas';
  import {Modal} from 'Catalyst/components/Modal';
  import {Button} from 'Catalyst/components/Button';
  import {
    successUpdateTiers,
    hasAnOpenTierForm,
  } from 'Store/incentiveTierStore';
  import {deleteIncentiveTier} from 'Utility/deals/incentive_tier/deleteIncentiveTiers';
  import {createEventDispatcher} from 'svelte';
  import IconButton from 'Catalyst/components/IconButton/IconButton.svelte';
  import MinimumAmountInput from 'Components/deals/IncentiveTiers/Common/MinimumAmountInput.svelte';

  export let incentiveTier: IncentiveTier;
  export let dealId: number;
  export let valid = false;
  export let dirty = false;
  export let isOpen = false;
  export let index = 0;

  const dispatch = createEventDispatcher<{
    tierDeleted: {id: number};
    tierCanceled: {index: number};
  }>();
  let onEditMode = false;
  let showConfirmationDeleteModal = false;
  let formIsValid = false;
  let isDeleting = false;
  let originalTierData: IncentiveTier;
  let canEdit: boolean;
  let canDelete: boolean;

  $: valid = !isOpen || (formIsValid && dirty);
  $: isOpen = !incentiveTier.id || onEditMode;

  const isPast = (dateString: string | undefined): boolean => {
    if (!dateString) return false;
    return new Date(dateString) <= new Date();
  };

  $: hasAnOpenTierForm.set(isOpen);

  $: hasInvestors = incentiveTier.investorTiersCount > 0;
  $: isInactive =
    incentiveTier.tierType === TierType.TIME
      ? isPast(incentiveTier.fundedBy)
      : isPast(incentiveTier.activeAt);

  $: canEditTimeTier = !hasInvestors || !isPast(incentiveTier.fundedBy);
  $: canEditNonTimeTier = !(isInactive || hasInvestors);
  $: canEdit =
    incentiveTier.tierType === TierType.TIME
      ? canEditTimeTier
      : canEditNonTimeTier;

  $: canDelete = incentiveTier.tierType === 'time' ? !hasInvestors : canEdit;

  $: if ($successUpdateTiers.has(incentiveTier.id)) {
    onEditMode = false;
    $successUpdateTiers.delete(incentiveTier.id);
  }

  const tierType = incentiveTier.tierType;
  const validationSchema = getValidationSchemaForTier(tierType);

  const openFormToEdit = () => {
    if ($hasAnOpenTierForm) return;
    originalTierData = structuredClone(incentiveTier);
    onEditMode = true;
  };

  const openFormToDelete = () => {
    showConfirmationDeleteModal = true;
  };

  const handleCancel = () => {
    if (originalTierData && incentiveTier.id) {
      incentiveTier = structuredClone(originalTierData);
      onEditMode = false;
      dirty = false;
    } else {
      hasAnOpenTierForm.set(false);
      dispatch('tierCanceled', {index: index});
    }
  };

  const deleteTier = async () => {
    isDeleting = true;
    try {
      const success = await deleteIncentiveTier(incentiveTier.id, dealId);
      if (success) {
        dispatch('tierDeleted', {id: incentiveTier.id});
        showConfirmationDeleteModal = false;
      }
    } catch (error) {
      console.error('Error deleting tier:', error);
    } finally {
      isDeleting = false;
    }
  };

  $: {
    if (dirty && incentiveTier.id && isOpen) {
      addDirtyTierForm(incentiveTier.id);
    }
  }

  const formatListToText = (list: string[]): string => {
    return list.map(item => '✓ ' + item.trim()).join('\n');
  };

  const merchandiseList = (list: string[] = []) => {
    if (list?.length > 0) {
      return {merchandiseList: formatListToText(list)};
    }
    return {};
  };
</script>

<div
  class="rounded-2xl border border-[#EAECF0] bg-white p-[1.25rem] mt-[0.75rem]"
>
  <div class="flex items-center justify-between mb-[1.25rem] w-full">
    <div class="flex gap-[0.5rem] items-center">
      <span
        class="flex items-center justify-center w-[1.75rem] h-[1.75rem] bg-[#EAF5F4] text-[#2E9990] rounded-full font-inter text-xs font-medium leading-[18px] text-center"
      >
        {index + 1}
      </span>

      <span
        class="text-[#2E9990] font-inter text-[0.875rem] font-medium leading-[1.25rem] text-left"
      >
        {incentiveTier.name}
      </span>
    </div>
    <div class="flex justify-center">
      {#if incentiveTier.id && canEdit}
        <IconButton
          icon="edit"
          size="sm"
          style="standard"
          on:click={openFormToEdit}
          data-testid="update-tier-button"
          class="w-10 h-10 rounded-full hover:bg-[rgba(76,76,76,0.08)] !p-0"
        />
      {/if}

      {#if incentiveTier.id && canDelete}
        <IconButton
          icon="delete"
          size="sm"
          style="standard"
          on:click={openFormToDelete}
          data-testid="delete-tier-button"
          class="w-10 h-10 rounded-full hover:bg-[rgba(76,76,76,0.08)]"
        />

        <Modal bind:open={showConfirmationDeleteModal} title="Delete Tier">
          <div slot="body" class="p-6 justify-center items-center gap-2">
            Are you sure you want to delete this tier? This action cannot be
            undone.
          </div>
          <div slot="footer" class="flex justify-end gap-2">
            <Button
              label="Cancel"
              size="md"
              style="outlined"
              on:click={() => (showConfirmationDeleteModal = false)}
            />
            <Button
              label="Continue"
              size="md"
              style="filled"
              disabled={isDeleting}
              on:click={deleteTier}
              data-testid="confirm-delete-tier-button"
            />
          </div>
        </Modal>
      {/if}
      {#if $hasAnOpenTierForm && isOpen}
        <IconButton
          icon="cancel"
          size="sm"
          style="standard"
          on:click={handleCancel}
          data-testid="cancel-tier-button"
          class="w-10 h-10 rounded-full hover:bg-[rgba(76,76,76,0.08)]"
        />
      {/if}
    </div>
  </div>
  {#if isOpen}
    <FormManager
      formId="free-shares-tier-form"
      {incentiveTier}
      initialValues={merchandiseList(incentiveTier.merchandiseList)}
      schema={validationSchema}
      bind:valid={formIsValid}
      bind:dirty
    >
      <div class="space-y-4">
        <div class="flex flex-col">
          <label
            for="name"
            class="mb-[0.38rem] font-inter text-[0.875rem] font-medium leading-[1.25rem] text-left text-[#344054]"
            >Tier name</label
          >
          <Input
            newLayout={false}
            containerClass="flex flex-col mb-[1rem] "
            name="name"
            bind:value={incentiveTier.name}
          >
            <input
              type="text"
              id="name"
              name="name"
              class="px-[0.88rem] py-[0.59rem] rounded-[0.25rem] border border-[#D0D5DD] shadow-[0px_1px_2px_0px_#1018280D] text-gray-900 font-inter text-base font-medium leading-6 focus:border-[#D0D5DD]"
              data-testid="name-input"
              slot="input"
              bind:value={incentiveTier.name}
            />
          </Input>

          {#if tierType === TierType.VOLUME}
            <MinimumAmountInput bind:incentiveTier />
          {/if}

          {#if isTimeTier(tierType)}
            <TimeTierRanges bind:incentiveTier />
          {/if}

          {#if tierType === TierType.FREE_SHARES}
            <FreeSharesForm bind:incentiveTier />
          {:else if tierType === TierType.FREE_SHARES_CODES}
            <ConsumableCodesForm bind:incentiveTier />
          {:else if tierType === TierType.LOYALTY}
            <LoyaltyForm bind:incentiveTier />
          {/if}
        </div>

        <h5
          class="!mb-[0.5rem] !mt-[0px] text-[#344054] font-inter text-[0.875rem] font-medium leading-[1.25rem]"
        >
          Select offer type
        </h5>

        {#if isFreeSharesTier(tierType)}
          <FreeSharesInput bind:incentiveTier />
        {:else}
          <DiscountInput bind:incentiveTier />
        {/if}

        <MerchandiseInput bind:incentiveTier />
      </div>
    </FormManager>
  {:else}
    <TierPreview {incentiveTier} />
  {/if}
</div>
