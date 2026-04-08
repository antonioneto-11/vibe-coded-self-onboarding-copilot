<script lang="ts">
  import {DateTime} from 'luxon';
  import Flatpickr from 'svelte-flatpickr';
  import type {HookProps} from 'svelte-flatpickr';
  import 'flatpickr/dist/flatpickr.css';

  // Icons.
  import CalendarIcon from 'Components/Common/icons/CalendarIcon.svelte';

  // Components, stores and utilities.
  import ToggleSwitch from 'Components/Common/ToggleSwitch.svelte';
  import Button from 'Components/shared/Button/Button.svelte';
  import {
    createNewSecurityPrice,
    cancelPriceChange,
  } from 'Utility/deals/settings/PriceChanges';
  import {alerts} from 'Store/globalStore';

  // Local components.
  import Alert from './components/Alert.svelte';
  import Container from 'Components/deals/settings/Common/Container.svelte';
  import Header from 'Components/deals/settings/Common/Header.svelte';
  import Field from './components/Field.svelte';
  import Label from './components/Label.svelte';
  import PriceChangeHistory from './components/PriceChangeHistory.svelte';

  // Models
  import type {Price} from './models/price';
  import {newStyleStore} from 'Store/newStyleStore';
  import DateTimePicker from 'Components/Common/Form/DateTimePicker.svelte';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {Button as CatalystButton} from 'Catalyst/components/Button';

  const MIN_PRICE = 0.001;
  const MINUTE_INCREMENT = 30;
  const ZONE = 'America/New_York';

  // Round up to nearest 30min interval
  let now = DateTime.now().setZone(ZONE);
  const currentMinutes = now.toObject().minute;
  now = now.plus({
    minutes:
      Math.ceil(currentMinutes / MINUTE_INCREMENT) * MINUTE_INCREMENT -
      currentMinutes,
  });

  const FORMAT = 'MMM dd, yyyy - hh:mm a ZZZZ';
  const FLATPICKR_OPTIONS = {
    dateFormat: 'M d, Y - h:i K (E\\ST)',
    enableTime: true,
    minDate: now.toFormat(FORMAT),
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

  export let current_security_price = '0';
  export let upcoming_price: Price = null;
  export let price_change_history: Price[] = [];
  export let currency_iso3 = 'USD';
  export let currency_symbol = '$';
  export let newStyle = false;

  newStyleStore.set(newStyle);

  let isFundingDeadlineEnabled = false;
  let amount = current_security_price;
  let active_at = '';
  let active_at_in_est = '';
  let funded_by = '';
  let funded_by_in_est = '';

  const currentYear = new Date().getFullYear();
  const datePickerPlaceholder = `Month, Date, Year, Time: Dec 31, ${currentYear} - 3 PM (EST)`;

  $: isSaveButtonDisabled =
    Number(amount) < MIN_PRICE ||
    !active_at ||
    !!upcoming_price ||
    (isFundingDeadlineEnabled && !funded_by);

  const handleSubmit = async () => {
    isSaveButtonDisabled = true;

    try {
      await createNewSecurityPrice({
        amount,
        active_at: active_at_in_est,
        ...(isFundingDeadlineEnabled ? {funded_by: funded_by_in_est} : {}),
      });

      alerts.add(
        'success',
        'Successfully created new security price.',
        true,
        true
      );

      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } catch (error) {
      console.error(error);
      alerts.add('danger', error, true, true);
      isSaveButtonDisabled = false;
    }
  };

  const handleScheduledPriceChange = (event: CustomEvent<HookProps>) => {
    const [selectedDates] = event.detail;
    const date = selectedDates[0];

    active_at = date?.toString();
    active_at_in_est =
      date &&
      DateTime.fromJSDate(date).setZone(ZONE, {keepLocalTime: true}).toISO();
  };

  const handleFundedByChange = (event: CustomEvent<HookProps>) => {
    const [selectedDates] = event.detail;
    const date = selectedDates[0];

    funded_by = date?.toString();
    funded_by_in_est =
      date &&
      DateTime.fromJSDate(date).setZone(ZONE, {keepLocalTime: true}).toISO();
  };

  const handleCancel = async () => {
    isSaveButtonDisabled = true;

    try {
      await cancelPriceChange();

      alerts.add('success', 'Successfully cancelled price change.', true, true);

      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } catch (error) {
      console.error(error);
      alerts.add('danger', error, true, true);
      isSaveButtonDisabled = false;
    }
  };
</script>

<Container>
  {#if !$newStyleStore}
    <Header
      heading="Price changes"
      description="Update the price per security of your offering"
    />
  {/if}

  {#if upcoming_price}
    <div class="alert-container">
      <Alert
        oldPrice={+current_security_price}
        newPrice={+upcoming_price.amount}
        scheduledDate={upcoming_price.active_at}
        currencySymbol={currency_symbol}
        on:cancel={handleCancel}
      />
    </div>
  {/if}

  <form
    class="form"
    class:new-style={$newStyleStore}
    on:submit|preventDefault={handleSubmit}
  >
    <Field>
      <Label slot="label" text="Current security price" />
      <div
        class="input-container"
        class:new-style={$newStyleStore}
        slot="input"
      >
        <div class="decoration is-read-only" class:new-style={$newStyleStore}>
          {currency_iso3}
        </div>
        <input
          class="input"
          readonly
          value={(+current_security_price).toFixed(3)}
        />
      </div>
    </Field>

    <Field>
      <Label slot="label" text="New security price" />
      <div
        class="input-container"
        class:new-style={$newStyleStore}
        slot="input"
      >
        <div class="decoration" class:new-style={$newStyleStore}>
          {currency_iso3}
        </div>
        <input class="input" bind:value={amount} />
      </div>
    </Field>

    <Field>
      <Label
        slot="label"
        text="Schedule price change"
        description="Unsigned investors will have their investments set to the new price at the chosen time."
      />
      <div
        class:input-container={!$newStyleStore}
        class:new-style={$newStyleStore}
        slot="input"
      >
        {#if $newStyleStore}
          <DateTimePicker
            placeholder={datePickerPlaceholder}
            options={FLATPICKR_OPTIONS}
            bind:value={active_at}
            handleDateChange={handleScheduledPriceChange}
          />
        {:else}
          <div class="decoration">
            <CalendarIcon />
          </div>
          <div class="flatpickr-container">
            <Flatpickr
              placeholder={datePickerPlaceholder}
              options={FLATPICKR_OPTIONS}
              bind:value={active_at}
              on:change={handleScheduledPriceChange}
            />
          </div>
        {/if}
      </div>
    </Field>

    <Field>
      <Label
        slot="label"
        text="Set funding deadline"
        description="Signed investors stay at their entry price indefinitely by default"
      />
      <div
        class="flex-column"
        class:input-container={!$newStyleStore}
        slot="input"
        class:new-style={$newStyleStore}
      >
        <ToggleSwitch
          label={isFundingDeadlineEnabled ? 'Enabled' : 'Disabled'}
          name="fundingDeadline"
          bind:checked={isFundingDeadlineEnabled}
        />
        {#if isFundingDeadlineEnabled && !$newStyleStore}
          <div class="flex">
            <div class="decoration">
              <CalendarIcon />
            </div>
            <div class="flatpickr-container">
              <Flatpickr
                placeholder={datePickerPlaceholder}
                options={FLATPICKR_OPTIONS}
                bind:value={funded_by}
                on:change={handleFundedByChange}
              />
            </div>
          </div>
        {:else if isFundingDeadlineEnabled && $newStyleStore}
          <DateTimePicker
            placeholder={datePickerPlaceholder}
            options={FLATPICKR_OPTIONS}
            bind:value={funded_by}
            handleDateChange={handleFundedByChange}
          />
        {/if}
      </div>
    </Field>

    <footer class="footer" class:new-style={$newStyleStore}>
      {#if $newStyleStore}
        <CatalystApp>
          <CatalystButton label="Discard Changes" size="md" style="tonal" />
          <CatalystButton label="Save Changes" size="md" type="submit" />
        </CatalystApp>
      {:else}
        <Button
          disabled={isSaveButtonDisabled}
          data-toggle="tooltip"
          data-placement="left"
          title={upcoming_price
            ? 'You cannot create a new security price since an upcoming one already exists.'
            : ''}
        >
          Save
        </Button>
      {/if}
    </footer>
  </form>
</Container>

<div class="table-container" class:new-style={$newStyleStore}>
  <Container noPadding={!$newStyleStore}>
    <Header heading="Price change history" hasPadding={!$newStyleStore} />
    {#if $newStyleStore}
      <hr style="width: 100%; margin: 0;" />
    {/if}
    <PriceChangeHistory
      history={price_change_history}
      upcomingPrice={upcoming_price}
      currencySymbol={currency_symbol}
    />
  </Container>
</div>

<style lang="postcss">
  :global(.content.new-style) {
    display: flex;
    padding: 1.5rem;
    flex-direction: column;
    align-items: flex-start;
    gap: 1.5rem;
    flex: 1 0 0;
    align-self: stretch;
    border: none;
    box-shadow: none;

    border-radius: 1rem;
    border: 1px solid #eaecf0;
  }

  .alert-container {
    padding-top: 1.25rem;
  }

  .form {
    &.new-style {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 1.5rem;
      align-self: stretch;
      border: 0;

      & > :global(*) + :global(*) {
        border: 0;
      }
    }
  }

  .form > :global(*) + :global(*) {
    border-top: 1px solid #eaecf0;
    margin-top: 1.25rem;
  }

  .flatpickr-container {
    width: 100%;

    & :global(.flatpickr-input) {
      background: #fff !important;
    }
  }

  .input,
  .flatpickr-container :global(.flatpickr-input) {
    background: #fff;
    border: 1px solid #d0d5dd;
    border-radius: 0 4px 4px 0;
    color: #667085;
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.5;
    padding: 0.625rem 0.875rem;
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

    &:read-only {
      background: #f9fafb;
      color: #667085;
    }
  }

  .footer {
    padding-top: 1.25rem;

    & > :global(*) {
      display: block;
      margin-left: auto;
    }

    &.new-style {
      align-self: center;
      background: transparent;
      padding-top: 0;
      margin-top: 0;
    }
  }

  .decoration:not(:empty) {
    background: #fff;
    border: 1px solid #d0d5dd;
    border-radius: 4px 0 0 4px;
    border-right-color: transparent;
    box-shadow: 0px 1px 2px rgba(16, 24, 40, 0.05);
    color: #667085;
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.5;
    padding: 0.625rem 0.875rem;

    &.new-style {
      all: unset;
      display: flex;
      padding: 0.5rem 0.625rem 0.5rem 0.75rem;
      justify-content: space-between;
      align-items: center;
      align-self: stretch;
    }

    &.is-read-only {
      background: #f9fafb;
      color: #667085;
    }
  }

  .input-container {
    display: flex;
    width: 50%;

    &.new-style {
      all: unset;
      display: flex;
      align-items: flex-start;
      align-self: stretch;
      border-radius: 0.25rem;
      border: 1px solid #d0d5dd;
      background: #fff;

      /* Shadow/xs */
      box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);

      & > .input,
      & > .flatpickr-container :global(.flatpickr-input) {
        all: unset;
        display: flex;
        padding: 0.5rem 0.75rem 0.5rem 0rem;
        align-items: center;
        gap: 0.5rem;
        flex: 1 0 0;
      }

      & > .input:read-only {
        background: #f9fafb;
      }
    }
  }

  .flex {
    display: flex;
  }

  .flex-column {
    flex-direction: column;
  }

  .table-container {
    margin: 4.75rem 0;

    &.new-style {
      margin: 1.5rem 0 !important;
    }
  }
</style>
