<script lang="ts">
  import {DateTime} from 'luxon';
  import {onMount} from 'svelte';
  import Header from './components/Header.svelte';
  import CurrencyIcon from 'Components/Common/icons/CurrencyIcon.svelte';
  import Label from './components/Label.svelte';
  import Button from 'Components/shared/Button/Button.svelte';
  import {alerts} from 'Store/globalStore';
  import {ButtonColorScheme, ButtonVariant} from 'Types/shared/Button';
  import {updateDealClosingInformation} from 'Utility/deals/settings/DealClosing';
  import type {HookProps} from 'svelte-flatpickr';
  import type {DealClosingInformation} from 'Utility/deals/settings/DealClosing';
  import 'flatpickr/dist/flatpickr.css';
  import Confirmation from 'Components/Common/Modal/Confirmation.svelte';
  import DateTimePicker from 'Components/Common/Form/DateTimePicker.svelte';
  import {dateWithZone} from 'Utility/dateWithZone';
  import {stringToDateTime} from 'Utility/stringToDateTime';
  import {newStyleStore} from 'Store/newStyleStore';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {Button as CatalystButton} from 'Catalyst/components/Button';
  import {Icon} from 'Catalyst/components/Icon';

  const FORM_ID = Math.random().toString(36);
  const FORMAT = 'MMM dd, yyyy - hh:mm a';
  const MINUTE_INCREMENT = 30;
  const ZONE = 'America/New_York';

  export let dealId: number;
  export let deal = {} as DealClosingInformation;
  export let newStyle = false;

  newStyleStore.set(newStyle);

  let prevent_document_uploads = deal.prevent_document_uploads;
  let prevent_payments = deal.prevent_payments;

  let scheduled_close_date = deal.scheduled_close_date;
  let scheduled_disable_payment_date = deal.scheduled_disable_payment_date;
  let expiry_date = deal.expiry_date;

  let target_raise_amount = deal.target_raise_amount;

  let scheduled_close_date_in_et: string;
  let scheduled_disable_payment_date_in_et: string;
  let expiry_date_in_et: string;

  let showPaymentsConfirmation = false;
  let showDocumentsConfirmation = false;
  let isRequestPending: boolean = false;

  $: documentsDisabled =
    deal.is_toggle_btn_disabled || prevent_document_uploads;
  $: isSaveBtnDisabled = false;

  let now = DateTime.now().setZone(ZONE);
  const currentMinutes = now.toObject().minute;
  now = now.plus({
    minutes:
      Math.ceil(currentMinutes / MINUTE_INCREMENT) * MINUTE_INCREMENT -
      currentMinutes,
  });

  const baseFieldOptions = {
    allowInvalidPreload: true,
    dateFormat: 'M d, Y - h:i K (ET)',
    enableTime: true,
    minuteIncrement: MINUTE_INCREMENT,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onReady: (_a: any, _b: any, {input}: any) => {
      input.onkeydown = function (e: KeyboardEvent) {
        if (['Delete', 'Escape'].includes(e.code)) {
          this._flatpickr.clear();
        }
      };
    },
  };

  const getDatePickerOptions = (date: string | null) => ({
    ...baseFieldOptions,
    ...(date ? {minDate: date} : {minDate: now.toFormat(FORMAT)}),
  });

  const expiryDateOptions = getDatePickerOptions(expiry_date);
  const scheduledCloseDateOptions = getDatePickerOptions(scheduled_close_date);
  const scheduledDisablePaymentDateOptions = getDatePickerOptions(
    scheduled_disable_payment_date
  );

  const handleScheduleCloseDateChange = (event?: CustomEvent<HookProps>) => {
    if (!event.detail[0].length) {
      scheduled_close_date_in_et = null;
      return;
    }
    const [rawDate, convertedDate] = dateWithZone(event.detail[0][0], ZONE);

    scheduled_close_date = rawDate;
    scheduled_close_date_in_et = convertedDate;
  };

  const handlePaymentDateChange = (event?: CustomEvent<HookProps>) => {
    if (!event.detail[0].length) {
      scheduled_disable_payment_date_in_et = null;
      return;
    }
    const [rawDate, convertedDate] = dateWithZone(event.detail[0][0], ZONE);

    scheduled_disable_payment_date = rawDate;
    scheduled_disable_payment_date_in_et = convertedDate;
  };

  const handleExpiryDateChange = (event?: CustomEvent<HookProps>) => {
    if (!event.detail[0].length) {
      expiry_date_in_et = null;
      return;
    }
    const [rawDate, convertedDate] = dateWithZone(event.detail[0][0], ZONE);

    expiry_date = rawDate;
    expiry_date_in_et = convertedDate;
  };

  const checkScheduledCloseDateForPaymentDate = () => {
    if (scheduled_disable_payment_date && !scheduled_close_date) {
      throw new Error(
        'A scheduled close date is required in order to save changes to disable payments.'
      );
    }
  };

  const checkDateConsistency = () => {
    if (scheduled_close_date_in_et > scheduled_disable_payment_date_in_et) {
      throw new Error('Date must be after the scheduled close date.');
    }
  };

  const handleSubmit = async (): Promise<void> => {
    isSaveBtnDisabled = true;

    try {
      checkDateConsistency();
      checkScheduledCloseDateForPaymentDate();

      await updateDealClosingInformation(dealId, {
        prevent_document_uploads,
        prevent_payments,
        scheduled_close_date: scheduled_close_date_in_et,
        scheduled_disable_payment_date: scheduled_disable_payment_date_in_et,
        expiry_date: expiry_date_in_et,
        target_raise_amount,
      });

      alerts.add(
        'success',
        'Successfully updated deal closing information',
        true,
        true
      );

      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } catch (error) {
      console.error(error);
      alerts.add('danger', error, true, true);
      isSaveBtnDisabled = false;
    }
  };

  const handleDisablePayments = async (): Promise<void> => {
    isRequestPending = true;
    prevent_payments = true;
    showPaymentsConfirmation = false;
    isRequestPending = false;
  };

  const handleDisableDocumentUploads = async (): Promise<void> => {
    isRequestPending = true;
    prevent_document_uploads = true;
    showDocumentsConfirmation = false;
    isRequestPending = false;
  };

  const reset = () => {
    prevent_document_uploads = deal.prevent_document_uploads;
    prevent_payments = deal.prevent_payments;
    target_raise_amount = deal.target_raise_amount;

    if (deal.scheduled_close_date) {
      const [dateInLocalTime, dateInEt] = stringToDateTime(
        deal.scheduled_close_date,
        ZONE,
        FORMAT
      );

      scheduled_close_date = dateInLocalTime;
      scheduled_close_date_in_et = dateInEt;
    } else {
      scheduled_close_date = null;
      scheduled_close_date_in_et = null;
    }

    if (deal.expiry_date) {
      const [dateInLocalTime, dateInEt] = stringToDateTime(
        deal.expiry_date,
        ZONE,
        FORMAT
      );

      expiry_date = dateInLocalTime;
      expiry_date_in_et = dateInEt;
    } else {
      expiry_date = null;
      expiry_date_in_et = null;
    }
  };

  const isPaymentDateDisabled = () => {
    return deal.scheduled_close_date && deal.prevent_payments;
  };

  onMount(() => {
    if (scheduled_close_date) {
      const date = DateTime.fromISO(scheduled_close_date).setZone(ZONE);

      scheduled_close_date = date.toFormat(FORMAT);
      scheduled_close_date_in_et = date.toISO();
    }

    if (scheduled_disable_payment_date) {
      const [dateInLocalTime, dateInEt] = stringToDateTime(
        deal.scheduled_disable_payment_date,
        ZONE,
        FORMAT
      );

      scheduled_disable_payment_date = dateInLocalTime;
      scheduled_disable_payment_date_in_et = dateInEt;
    }

    if (expiry_date) {
      const [dateInLocalTime, dateInEt] = stringToDateTime(
        deal.expiry_date,
        ZONE,
        FORMAT
      );

      expiry_date = dateInLocalTime;
      expiry_date_in_et = dateInEt;
    }

    if (!Number(target_raise_amount)) {
      target_raise_amount = 0.0;
    }
  });
</script>

<CatalystApp>
  <section class="container">
    <div class="card" class:new-card-container={$newStyleStore}>
      <div class="card-content" class:p-4={$newStyleStore}>
        {#if !$newStyleStore}
          <Header
            title="Deal Closing"
            description="Set parameters to automate the closing of your deal."
          />
        {/if}
        <form
          id={FORM_ID}
          on:submit|preventDefault={handleSubmit}
          class:mt-0={$newStyleStore}
        >
          <fieldset>
            <div class="separator">
              <div class="column field" class:new-style={$newStyleStore}>
                <Label
                  text="Magic Link (optional)"
                  description="Choose a date and time to prevent new investors from joining your deal"
                />
                <div class="datepicker-wrapper">
                  <DateTimePicker
                    name="expiry_date"
                    options={expiryDateOptions}
                    handleDateChange={handleExpiryDateChange}
                    bind:value={expiry_date}
                  />
                  <button
                    type="button"
                    class="clear-button"
                    class:clear-button-legacy={!$newStyleStore}
                    data-testid="clear-expiry_date"
                    on:click={() => (expiry_date = null)}
                  >
                    <Icon name="delete" class="text-[#667085]" />
                  </button>
                </div>
              </div>
              <div class="column field" class:new-style={$newStyleStore}>
                <Label
                  text="Signing Deadline"
                  description="Choose a date and time for investor signatures to be completed. Investors that have not signed or funded will be unable to continue their investments"
                />
                <div class="datepicker-wrapper">
                  <DateTimePicker
                    name="scheduled_close_date"
                    options={scheduledCloseDateOptions}
                    handleDateChange={handleScheduleCloseDateChange}
                    bind:value={scheduled_close_date}
                  />
                  <button
                    type="button"
                    class="clear-button"
                    class:clear-button-legacy={!$newStyleStore}
                    data-testid="clear-scheduled_close_date"
                    on:click={() => (scheduled_close_date = null)}
                  >
                    <Icon name="delete" class="text-[#667085] custom-icon" />
                  </button>
                </div>
              </div>
              <div class="column field" class:new-style={$newStyleStore}>
                <Label
                  text="Target amount"
                  description="Input the target amount, including ancillary fees, for your deal. All unfunded investors will be unable to continue once this value has been reached"
                />
                <div class="input-container">
                  {#if !$newStyleStore}
                    <div class="icon-container">
                      <CurrencyIcon />
                    </div>
                  {/if}
                  <input
                    bind:value={target_raise_amount}
                    placeholder="Target Raise Amount"
                    type="number"
                    min="0"
                    data-testid="input-target_raise_amount"
                    required
                    class:new-style={$newStyleStore}
                  />
                </div>
              </div>
            </div>
          </fieldset>
          {#if !$newStyleStore}
            <div class="divider" />
          {/if}
          <fieldset class:mt-4={$newStyleStore}>
            {#if !$newStyleStore}
              <Header
                title="Advanced closing settings"
                description="Use these controls to bring your deal to a close. Payments and document upload can only be disabled after the scheduled close date has passed."
                isMediumSize
                style="margin-bottom: 36px;"
              />
            {/if}
            <div class="separator">
              <div
                class="field short-field-wrapper"
                class:column={$newStyleStore}
                class:new-style={$newStyleStore}
              >
                <Label
                  text="Payments"
                  description="Choose a date and time to disable payments. Investors that are unfunded and do not have pending transactions will be unable to continue"
                  isShort
                />
                <div class="datepicker-wrapper datepicker-payment-wrapper">
                  <DateTimePicker
                    name="scheduled_disable_payment_date"
                    options={scheduledDisablePaymentDateOptions}
                    disabled={isPaymentDateDisabled()}
                    handleDateChange={handlePaymentDateChange}
                    bind:value={scheduled_disable_payment_date}
                    style={`${!$newStyleStore ? 'max-width: 18rem;' : ''}`}
                  />
                  <button
                    type="button"
                    class="clear-button"
                    class:clear-button-legacy={!$newStyleStore}
                    data-testid="clear-scheduled_disable_payment_date"
                    on:click={() => (scheduled_disable_payment_date = null)}
                  >
                    <Icon name="delete" class="text-[#667085]" />
                  </button>
                </div>
              </div>
              <div
                class="field short-field-wrapper"
                class:column={$newStyleStore}
                class:new-style={$newStyleStore}
              >
                <Label
                  text="Document uploads"
                  description={$newStyleStore
                    ? 'Having document uploads disabled helps reduce processing efforts'
                    : 'Prevent document uploads to reduce processing efforts'}
                  isShort
                />
                {#if $newStyleStore}
                  <CatalystApp>
                    <CatalystButton
                      type="button"
                      disabled={documentsDisabled}
                      label={documentsDisabled
                        ? 'Uploads Disabled'
                        : 'Disable Uploads'}
                      size="md"
                      on:click={() => {
                        showDocumentsConfirmation = true;
                      }}
                    />
                  </CatalystApp>
                {:else}
                  <Button
                    type="button"
                    disabled={documentsDisabled}
                    colorScheme={documentsDisabled
                      ? ButtonColorScheme.GRAY
                      : ButtonColorScheme.DANGER}
                    variant={ButtonVariant.OUTLINE}
                    style="min-width: 10rem;"
                    on:click={() => {
                      showDocumentsConfirmation = true;
                    }}
                  >
                    {documentsDisabled ? 'Uploads Disabled' : 'Disable Uploads'}
                  </Button>
                {/if}
              </div>
            </div>
          </fieldset>
        </form>
      </div>
      <footer class:new-style={$newStyleStore}>
        {#if $newStyleStore}
          <CatalystApp>
            <CatalystButton label="Discard Changes" size="md" style="tonal" />
            <CatalystButton
              label="Save Changes"
              size="md"
              on:click={handleSubmit}
            />
          </CatalystApp>
        {:else}
          <Button on:click={reset} variant={ButtonVariant.GHOST} type="button">
            Discard Changes
          </Button>
          <Button form={FORM_ID} disabled={isSaveBtnDisabled}
            >Save Changes</Button
          >
        {/if}
      </footer>
    </div>
  </section>
</CatalystApp>
<Confirmation
  bind:show={showPaymentsConfirmation}
  bind:isButtonDisabled={isRequestPending}
  textBody="Are you sure you want to disable payments? Once payments are disabled, they cannot be turned back on."
  iconName="warning"
  action={handleDisablePayments}
/>
<Confirmation
  bind:show={showDocumentsConfirmation}
  bind:isButtonDisabled={isRequestPending}
  textBody="Are you sure you want to disable documents? Once documents are disabled, they cannot be turned back on."
  iconName="warning"
  action={handleDisableDocumentUploads}
/>

<style lang="postcss">
  .new-card-container {
    border: 1px solid #eaecf0 !important;
    border-radius: 16px !important;
    box-shadow: none !important;
  }

  section {
    margin-bottom: 16px;
  }

  form {
    margin-top: 36px;
  }

  footer {
    align-items: center;
    background: #f7f7f7;
    display: flex;
    justify-content: flex-end;
    padding: 10px 16px;

    & > :global(*) + :global(*) {
      margin-left: 8px;
    }

    &.new-style {
      background: transparent;
      justify-content: center;
      padding: 0 0 1.5rem 0;
    }
  }

  .divider {
    border-top: 1px solid #d9d9d9;
    margin: 36px 0 12px;
  }

  .separator > * + * {
    margin-top: 24px;
  }

  .card-content {
    padding: 20px;
    container-type: inline-size;
    container-name: card-content;
  }

  .field {
    align-items: center;
    display: flex;
    justify-content: space-between;

    &.column {
      align-items: flex-start;
      flex-direction: column;
    }

    &.new-style {
      gap: 1rem;
      flex-direction: row;

      & > :global(*) {
        width: 50% !important;
        margin: 0 !important;
      }
    }
  }

  .input-container {
    box-shadow: 0px 1px 2px rgba(16, 24, 40, 0.05);
    display: flex;
    margin-top: 12px;
    width: 100%;

    & > :global(input) {
      border: 1px solid #d0d5dd;
      border-radius: 0 4px 4px 0;
      color: #101828;
      font-size: 0.875rem; /* 14px */
      font-weight: 500;
      line-height: 1.4285714; /* 20 / 14 */
      padding: 7px;
      text-align: center;
      width: 100%;

      &::placeholder {
        color: #101828 !important;
        opacity: 0.8;
      }

      &:focus {
        border-color: #2e9990;
        box-shadow:
          inset 0 1px 0 rgb(255 255 255 / 15%),
          0 1px 1px rgb(0 0 0 / 8%),
          0 0 0 0.2rem rgb(73 177 170 / 50%);
        outline: none;
      }
    }
  }

  input.new-style {
    background: #ffffff;
    border-radius: 4px;
    border: 1px solid #d0d5dd;
    box-shadow: none;
    color: #667085;
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.5;
    padding: 0.5rem 0.75rem;
    text-align: left;
  }

  .icon-container {
    align-items: center;
    border-radius: 4px 0 0 4px;
    border: 1px solid #d0d5dd;
    border-right: 0;
    display: flex;
    justify-content: center;
    padding: 7px;
  }

  :global(.numInput.flatpickr-hour),
  :global(.numInput.flatpickr-minute) {
    pointer-events: none;
  }

  .datepicker-wrapper {
    display: flex;
    align-items: center;
    width: 100%;
    justify-content: space-between;
  }

  .clear-button-legacy {
    margin-top: 12px;
  }

  .clear-button {
    background: transparent;
    border: none;
    cursor: pointer;
    margin-left: 8px;
    display: flex;
    align-items: center;
  }

  .clear-button:hover {
    opacity: 0.8;
  }

  .datepicker-payment-wrapper {
    display: flex;
    flex-direction: row;
    align-items: center;
    width: 100%;
    justify-content: flex-end;
  }

  @container card-content (max-width: 340px) {
    .short-field-wrapper {
      flex-direction: column;
      gap: 0.5rem;
      align-items: flex-start;

      & > :global(.label-container.short) {
        width: 100% !important;
      }
    }
  }
</style>
