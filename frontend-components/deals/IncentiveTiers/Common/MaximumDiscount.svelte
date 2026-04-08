<script lang="ts">
  import * as yup from 'yup';

  import FormManager from 'Components/Common/FormManager/Form.svelte';
  import Switch from 'Catalyst/components/Switch/Switch.svelte';
  import BonusPercentageInput from 'Components/deals/IncentiveTiers/Common/BonusPercentageInput.svelte';

  import {alertStore} from 'Store/LocalAlertStore';
  import SlideWrapper from 'Components/Common/Transitions/SlideWrapper.svelte';

  import {patchMaximumDiscount} from 'Utility/deals/settings/incentiveTiers/patchMaximumDiscount';

  export let maxDiscountPercentage: number = null;
  export let dirty = false;

  let displayValue: string;
  let formManager: FormManager;

  const handleSwitchChange = () => {
    if (!open) {
      maxDiscountPercentage = null;
      displayValue = null;
    }
    dirty = true;
  };

  let open = !!maxDiscountPercentage;

  const schema = yup.object().shape({
    maximumDiscountPercentage: yup
      .number()
      .nullable()
      .min(1, 'Maximum bonus percentage must be at least 1%')
      .max(500, 'Maximum bonus percentage must be less than 500%'),
  });

  export const validateMaxDiscount = () => {
    try {
      schema.validateSync({maximumDiscountPercentage: displayValue});
      return true;
    } catch (error) {
      alertStore.setAlert({
        message: error.message,
        type: 'danger',
      });
      return false;
    }
  };

  export const saveMaximumDiscount = async (dealId: number) => {
    try {
      await patchMaximumDiscount(dealId, maxDiscountPercentage);
      return true;
    } catch (error) {
      console.error(error);
      return false;
    } finally {
      dirty = false;
      if (open) formManager.cleanDirty();
    }
  };
</script>

<div class={'border p-3 rounded-2xl bg-[#f9fafb] !mt-[0.25rem] self-stretch'}>
  <div class="flex justify-between text-center items-center">
    <div class="flex text-center content-center gap-2">
      <div>
        <h2
          class="font-inter font-medium self-center leading-[1.25rem] text-left text-gray-700"
        >
          Set maximum allowable limits
        </h2>
        <p class="text-gray-600 text-left">
          Maximum allowable limits let you set the highest bonus percentage an
          investor may receive.
        </p>
      </div>
    </div>
    <Switch
      bind:checked={open}
      name="maximumDiscountSwitch"
      on:change={handleSwitchChange}
    />
  </div>

  {#if open}
    <SlideWrapper>
      <div class="pt-3">
        <div class="border px-3 py-2 rounded-2xl bg-[#f9fafb] flex flex-col">
          <FormManager
            bind:this={formManager}
            formId="maximum-discount-percentage-form"
            {schema}
            bind:dirty
          >
            <BonusPercentageInput
              label="Maximum bonus percentage"
              bind:value={maxDiscountPercentage}
              bind:displayValue
              id="maximumDiscountPercentage"
              name="maximumDiscountPercentage"
            />
          </FormManager>
        </div>
      </div>
    </SlideWrapper>
  {/if}
</div>
