<script lang="ts">
  import {number} from 'yup';

  import {Checkbox} from 'Catalyst/components/Checkbox';
  import {Button} from 'Catalyst/components/Button';
  import {Modal} from 'Catalyst/components/Modal';
  import {TextInput} from 'Catalyst/components/TextInput';
  import SwitchBanner from 'Components/deals/IncentiveTiers/Common/SwitchBanner.svelte';

  import {alertStore} from 'Store/LocalAlertStore';
  import {
    incentiveOptionsStore,
    freeSharesEnabledStore,
  } from 'Store/deals/incentiveTiers/optionsStore';
  import {maximumFreeSharesStore} from 'Store/deals/incentiveTiers/maximumFreeSharesStore';
  import {groupedIncentiveTiers} from 'Store/incentiveTierStore';
  let enabled = $freeSharesEnabledStore;
  let showModal = false;

  const totalFreeSharesSchema = number()
    .required('Total number of free shares is required')
    .min(1, 'Total number of free shares must be greater than 0')
    .typeError('Please enter a valid number for total free shares');

  let isTotalNumberFreeSharesValid = false;
  let hasAttemptedValidation = false;

  $: valid = !hasAttemptedValidation || isTotalNumberFreeSharesValid;

  export const validateFreeShares = () => {
    hasAttemptedValidation = true;
    try {
      totalFreeSharesSchema.validateSync(
        $maximumFreeSharesStore.maximumFreeShares
      );
      isTotalNumberFreeSharesValid = true;
      return true;
    } catch (error) {
      alertStore.setAlert({
        message: error.message,
        type: 'danger',
      });
      isTotalNumberFreeSharesValid = false;
      return false;
    }
  };

  const handleSwitchChange = (event: CustomEvent) => {
    const {checked} = event.detail;

    enabled = false;

    if (checked) {
      showModal = true;
    } else {
      $freeSharesEnabledStore = false;
      groupedIncentiveTiers.set([]);
      incentiveOptionsStore.setDefault();
    }
  };

  const convertToFreeShares = () => {
    $freeSharesEnabledStore = true;
    groupedIncentiveTiers.set([]);
    incentiveOptionsStore.setDefault();

    enabled = true;
    showModal = false;
  };

  const cancelConversion = () => {
    showModal = false;
  };

  const handleMaximumFreeSharesInput = () => {
    $maximumFreeSharesStore.isDirty = true;
  };
</script>

<SwitchBanner
  label="Offer free shares to your investors"
  bind:checked={enabled}
  on:change={handleSwitchChange}
>
  <div class="flex flex-col justify-center items-start gap-3 self-stretch">
    <div class="flex flex-col items-start gap-1.5 self-stretch">
      <label for="total-freeshares" class="text-[#344054] text-sm font-medium">
        Total number of free shares you are offering
      </label>

      <TextInput
        id="total-freeshares"
        type="number"
        invalid={!valid}
        min={0}
        bind:value={$maximumFreeSharesStore.maximumFreeShares}
        on:input={handleMaximumFreeSharesInput}
        name="total-freeshares-text-input"
        class="w-full"
        placeholder="Enter the number of shares you want to offer"
      />
    </div>

    <Checkbox
      label="Allow existing investors to avail free shares"
      bind:checked={$maximumFreeSharesStore.allowExistingFreeShares}
      data-testid="allow-existing-investors-checkbox"
      on:change={handleMaximumFreeSharesInput}
    />
  </div>
</SwitchBanner>

<Modal bind:open={showModal} title="Convert to free shares deal">
  <div slot="body" class="p-6 justify-center items-center gap-2">
    This will convert your deal to a free shares deal. Are you sure you want to
    change your deal type?
  </div>
  <div slot="footer" class="flex justify-end gap-2">
    <Button
      label="Cancel"
      size="md"
      style="outlined"
      on:click={cancelConversion}
    />
    <Button
      label="Convert to free shares deal"
      size="md"
      style="filled"
      on:click={convertToFreeShares}
    />
  </div>
</Modal>
