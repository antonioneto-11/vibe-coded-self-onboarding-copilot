<script lang="ts">
  import {
    entity,
    unsupportedProfileId,
    invalidProfileId,
  } from 'Store/ibex/checkouts/profileStore';
  import {EntityTypes} from 'Store/investorProfile/profilesStore';
  import {
    updateSmsMarketingConsent,
    collectSmsMarketingConsent,
  } from 'Store/ibex/checkouts/investorCheckoutStore';
  import {userEmail} from 'Store/investorProfile/userEmailStore';

  import {holdingTypes} from 'Utility/investorProfile/investorProfileForm';
  import {jointTypeTooltipText} from 'Utility/checkoutFlow/contactInformation/selectEntity';

  import Form from 'Components/Common/Form/Form.svelte';
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import JointProfileForm from 'Components/ibex/checkouts/sections/ContactInformation/JointProfile/JointProfileForm.svelte';
  import SelectInput from 'Catalyst/components/SelectInput/SelectInput.svelte';
  import Tooltip from 'Catalyst/components/Tooltip/Tooltip.svelte';

  export let onFinish: () => void;

  let rootElement: HTMLElement;
  let selectValue = {
    value: $entity.subTypeCode,
    label: $entity.subType,
  };
  let trigger;

  const onSubmit = async () => {
    // This change follows the approach on individual profile of not sending value
    // for us_accredited_category. So that the profile won't be completed yet before passing
    // through step 3 (Investor confirmation)
    if (!$entity.usAccreditedCategory) {
      $entity.usAccreditedCategory = null;
    }
    if (!$entity.caAccreditedCategory) {
      $entity.caAccreditedCategory = null;
    }
    $entity.email = $userEmail;

    const isCompleted = await entity.createProfileAndUpdateStore();

    if ($collectSmsMarketingConsent) {
      await updateSmsMarketingConsent();
    }

    const moveToNextStep =
      isCompleted && !$unsupportedProfileId && !$invalidProfileId;
    if (moveToNextStep) {
      onFinish();
    }
  };

  const _options = holdingTypes.map(item => ({
    value: item.code,
    label: item.label,
  }));

  const handleSelect = (e: CustomEvent) => {
    $entity.subTypeCode = e.detail.value;
  };
</script>

<div data-testid="joint-profile-form-container">
  {#if $entity.type === EntityTypes.JOINT}
    <Form>
      <div class="form-group">
        <div class="group mt-2">
          <div class="flex items-center gap-1">
            <span
              class="text-sm leading-5 text-[var(--dm-text-primary-color, var(--palettes-neutral-775, #344054))]"
            >
              Joint holding type
            </span>
            <Icon
              class="cursor-pointer"
              name="help"
              density="default"
              bind:this={trigger}
            />
            <Tooltip
              class="inline-block relative z-10"
              trigger="click"
              triggeredBy={trigger}
              data-testid="select-entity-popover-content"
            >
              <p
                class="font-inter font-normal text-sm leading-6 tracking-normal max-w-[15rem]"
                data-testid="select-entity-popover-content"
              >
                {jointTypeTooltipText}
              </p>
            </Tooltip>
          </div>
        </div>
        <SelectInput
          class="my-1"
          name="jointHolderType"
          placeholder="Select"
          bind:value={selectValue}
          options={_options}
          {rootElement}
          on:select={handleSelect}
        />
      </div>
    </Form>
  {/if}

  <div class="mt-4">
    <JointProfileForm
      on:click={onSubmit}
      collectSmsMarketingConsent={$collectSmsMarketingConsent}
    />
  </div>
</div>
