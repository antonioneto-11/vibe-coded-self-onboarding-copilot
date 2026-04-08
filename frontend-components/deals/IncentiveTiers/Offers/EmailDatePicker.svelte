<script lang="ts">
  import TiersDatePicker from 'Components/deals/IncentiveTiers/Offers/TiersDatePicker.svelte';
  import {
    editorStateStore,
    PlatformEmailsKinds,
    platformEmailsStore,
  } from 'Store/deals/settings/PlatformEmails/settingsStore';
  import EditorFlow from 'Components/deals/settings/PlatformEmails/Common/EditorFlow.svelte';
  import {deal} from 'Store/InvestorFlowStore';
  import type {IncentiveTier} from 'Types/incentiveTier/incentiveTierTypes';
  import {
    dateFieldOptions,
    toISO,
  } from 'Utility/tiersDatePicker/tiersDatePicker';
  export let incentiveTier: IncentiveTier;

  let activeAt = incentiveTier.activeAt
    ? new Date(incentiveTier.activeAt)
    : null;

  const editEmail = async (event: Event) => {
    event.preventDefault();
    event.stopPropagation();

    const {platformEmail, mainText} =
      $platformEmailsStore[PlatformEmailsKinds.FreeSharesCodes];

    await editorStateStore.initializeEditor(platformEmail, mainText, {
      hasEditAction: true,
    });
  };

  const datePickerOptions = {
    ...dateFieldOptions(false, incentiveTier),
    enableTime: true,
    altInput: true,
    altFormat: 'd M Y, h:i K',
    dateFormat: 'Z',
    minDate: new Date().setHours(0, 0, 0, 0),
    maxDate: new Date(new Date().setFullYear(new Date().getFullYear() + 10)),
    onChange: selectedDates => {
      const newDate = selectedDates[0] || null;
      incentiveTier.activeAt = toISO(newDate);
    },
  };
</script>

<div class="email-settings mt-[0.5rem]">
  <h3
    class="text-[#667085] font-inter text-[0.875rem] font-normal leading-[1.25rem]"
  >
    Email settings
  </h3>
  <div class="flex flex-row items-center justify-between gap-5">
    <label
      for="date"
      class="text-[#1D2939] font-inter text-[0.875rem] font-normal leading-[1.25rem]"
      >When to share the codes via email</label
    >

    <div class="flex flex-row items-center gap-5">
      <div
        class="flex flex-row items-center custom-datepicker-container flex-1"
        style="flex-basis: 70%; display: flex; justify-content: space-between;"
      >
        <TiersDatePicker
          options={datePickerOptions}
          bind:value={activeAt}
          name="codeActiveAt"
          id="codeActiveAt"
        />
      </div>
      <button
        on:click={editEmail}
        class="flex justify-center items-center gap-2.5 p-2.5 w-1/3 rounded-full bg-[#D5EFEC] text-[#006A62] text-center font-inter text-[0.875rem] font-normal leading-[1.25rem] max-w-[106px]"
      >
        Edit email
      </button>
    </div>
  </div>
  <EditorFlow companyId={$deal.company.id} />
</div>

<style lang="postcss">
  .custom-datepicker-container :global(.flatpickr-input) {
    border-radius: 0.25rem;
    border: 1px solid var(--Gray-300, #d0d5dd);
    background: var(--Base-White, #fff);
    box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
    color: var(--Gray-500, #667085);
    font-family: Inter;
    font-size: 0.875rem !important;
    font-style: normal;
    font-weight: 500;
    line-height: 1.25rem;
  }
</style>
