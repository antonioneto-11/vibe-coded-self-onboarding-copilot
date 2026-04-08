<script lang="ts">
  import {Badge} from 'Catalyst/components/Badge';
  import {Button} from 'Catalyst/components/Button';
  import {Card} from 'Catalyst/components/Card';
  import DateInputV2 from 'Catalyst/components/DateInput/DateInputV2.svelte';
  import Drawer from 'Catalyst/components/Drawer/Drawer.svelte';
  import IconButton from 'Catalyst/components/IconButton/IconButton.svelte';
  import InputButton from 'Catalyst/components/InputButton/InputButton.svelte';
  import MaskedInputV2 from 'Catalyst/components/MaskedInput/MaskedInputV2.svelte';
  import type {TimelineItem} from 'Catalyst/components/Timeline';
  import Timeline from 'Catalyst/components/Timeline/Timeline.svelte';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import ValidationMessage from 'Components/Common/FormManager/ValidationMessage.svelte';
  import Spinner from 'Components/Common/Spinner.svelte';
  import Events from 'Components/deals/analytics/DealForecasting/Events.svelte';
  import HistoricalForecasting from 'Components/deals/analytics/DealForecasting/HistoricalForecasting.svelte';
  import ToastNotification from 'Components/ToastNotification.svelte';
  import {createEventDispatcher, onDestroy, onMount, tick} from 'svelte';
  import type {Writable} from 'svelte/store';
  import type {
    ForecastingData,
    ForecastingFormData,
    ForecastingFormInputs,
    ForecastingInputsEvent,
  } from 'Types/deals/analytics/dealForecasting';
  import {DealForecastingMasks} from 'Types/deals/analytics/dealForecasting';
  import {
    createDealForecastingSchema,
    formattedRecommendedValue,
    getCurrentFormData,
    getDealForecastingData,
    getRecommendedValues,
    pollForecastStatus,
    recommendedValueMasks,
    submitDealForecast,
  } from 'Utility/deals/analytics/dealForecasting';
  import {
    dollarMaskOption,
    getPercentageMaskOption,
  } from 'Utility/formatters/mask';
  import {setQuery} from 'Utility/query';

  export let pollingComplete: boolean = true;

  let formData: ForecastingFormData;

  let dirty: boolean = false;
  let valid: boolean = false;
  let polling: boolean = false;
  let pollingTimedOut: boolean = false;
  let hasCheckedInitialStatus: boolean = false;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let formEl: any;
  let dataStore: Writable<ForecastingFormInputs>;
  let errorList: Writable<Object>;
  let cancelPolling: (() => void) | null = null;
  let inputValues: ForecastingFormInputs = {
    campaignDuration: {
      startDate: '',
      endDate: '',
    },
    costPerPageViewUsd: '',
    startPercentage: '',
    tofuPercentage: '',
    fundedPercentage: '',
    avgTofuAmountUsd: '',
    avgFundedAmountUsd: '',
    totalBudgetUsd: '',
    partnershipBudgetPercentage: '',
    targetRaiseUsd: '',
    events: [],
  };
  let disabled: boolean = true;
  let submitting: boolean = false;
  let previewed: boolean = false;
  let historyHidden: boolean = true;
  let openingEventPopover: boolean = false;
  let timelineItems: TimelineItem[] = [];

  const recommendedValuesMap: Record<
    string,
    {value: number; maskedValue: string}
  > = {};

  const dispatch = createEventDispatcher();

  const handleChange = () => {
    previewed = false; // Reset preview state when form changes
    pollingTimedOut = false; // Clear timeout errors when form changes
  };

  const checkInitialForecastStatus = async (inputId: string) => {
    polling = true;
    pollingComplete = false;
    pollingTimedOut = false;

    try {
      const {promise, cancel} = pollForecastStatus(inputId, 'commit');
      cancelPolling = cancel;
      const result = await promise;

      if (result === 'cancelled') {
        return;
      }
    } catch (error) {
      console.error('Initial forecast status check failed:', error);
      pollingTimedOut = true;
    } finally {
      polling = false;
      pollingComplete = true;
      cancelPolling = null;
    }
  };

  const handleForecastSubmission = async (
    mode: 'sandbox' | 'commit',
    onComplete: () => void,
    errorLabel: string
  ) => {
    if (submitting) return;

    submitting = true;
    pollingTimedOut = false;

    try {
      const currentFormData = getCurrentFormData($dataStore);
      const inputId = await submitDealForecast(mode, currentFormData);

      if (mode === 'commit' && formEl) {
        formEl.cleanDirty();
        previewed = false;
      }

      polling = true;
      pollingComplete = false;
      const {promise, cancel} = pollForecastStatus(inputId, mode);
      cancelPolling = cancel;
      const result = await promise;

      if (result === 'cancelled') {
        return;
      }

      onComplete();
    } catch (error) {
      console.error(`${errorLabel} failed:`, error);
      pollingTimedOut = true;
    } finally {
      submitting = false;
      polling = false;
      pollingComplete = true;
      cancelPolling = null;
    }
  };

  const handlePreview = async () => {
    await handleForecastSubmission(
      'sandbox',
      () => {
        previewed = true;
        dispatch('preview');
      },
      'Preview'
    );
  };

  const handleSave = async () => {
    await handleForecastSubmission(
      'commit',
      () => {
        dispatch('commit');
      },
      'Save'
    );
  };

  const handleEventsChanged = (changedEvents: CustomEvent) => {
    formEl.setFormFields('events', changedEvents.detail);
    formEl.setFormIsDirty(true);
    openingEventPopover = false;
  };

  const handleBeforeUnload = (event: BeforeUnloadEvent) => {
    if (dirty) {
      event.preventDefault();
    }
  };

  onMount(() => {
    window.addEventListener('beforeunload', handleBeforeUnload);
  });

  onDestroy(() => {
    window.removeEventListener('beforeunload', handleBeforeUnload);
    if (cancelPolling) {
      cancelPolling();
    }
  });

  const dealForecastingQuery = setQuery(
    ['getDealForecastingData'],
    getDealForecastingData
  );

  const recommendedValuesQuery = setQuery(
    ['getRecommendedValues'],
    getRecommendedValues
  );

  const eventsMapFactory = (): ForecastingInputsEvent[] => {
    return formData?.events?.length > 0
      ? formData.events.map(event => ({
          name: event.name,
          startDate: event.start_date,
          endDate: event.end_date,
          percentageOfTotalEventsBudget: (
            event.percentage_of_total_events_budget * 100
          ).toPrecision(4),
        }))
      : [];
  };

  const setFormValues = () => {
    inputValues = {
      campaignDuration: {
        startDate: formData.campaign_duration?.start_date,
        endDate: formData.campaign_duration?.end_date,
      },
      costPerPageViewUsd: formData.cost_per_page_view_usd?.toString(),
      startPercentage: (formData.start_percentage !== null
        ? formData.start_percentage * 100
        : 0
      ).toPrecision(4),
      tofuPercentage: (formData.tofu_percentage !== null
        ? formData.tofu_percentage * 100
        : 0
      ).toPrecision(4),
      fundedPercentage: (formData.funded_percentage !== null
        ? formData.funded_percentage * 100
        : 0
      ).toPrecision(4),
      avgTofuAmountUsd: formData.avg_tofu_amount_usd?.toString(),
      avgFundedAmountUsd: formData.avg_funded_amount_usd?.toString(),
      totalBudgetUsd: formData.total_budget_usd?.toString(),
      partnershipBudgetPercentage: (formData.partnership_budget_percentage !==
      null
        ? formData.partnership_budget_percentage * 100
        : 0
      ).toPrecision(4),
      targetRaiseUsd: formData.target_raise_usd?.toString(),
      events: eventsMapFactory(),
    };

    formEl.setFormData(inputValues);
  };

  const handleOpenHistory = (): void => {
    historyHidden = false;
  };

  const setRecommendedValues = (): void => {
    if (!recommendedValues) return;

    Object.entries(recommendedValues).forEach(([key, value]) => {
      if (value === null) return;
      const inputMask = recommendedValueMasks[key];

      recommendedValuesMap[key] = {
        value:
          inputMask === DealForecastingMasks.PERCENTAGE ? value * 100 : value,
        maskedValue: formattedRecommendedValue(value, inputMask).toString(),
      };
    });
  };

  $: formData = $dealForecastingQuery.data?.[0]?.form_data;
  $: historicalAvailable =
    $dealForecastingQuery.data && $dealForecastingQuery.data?.length > 0;

  $: if (formData && formEl) {
    setFormValues();
    tick().then(() => {
      formEl.cleanDirty();
    });
  }

  $: if (formEl && !formData) {
    formEl.setFormFields('events', []);
  }

  $: if (recommendedValues) {
    setRecommendedValues();
  }

  $: if (
    !hasCheckedInitialStatus &&
    $dealForecastingQuery.isSuccess &&
    $dealForecastingQuery.data
  ) {
    hasCheckedInitialStatus = true;

    // Only start polling if there's historical data with an input_id
    if (
      $dealForecastingQuery.data.length > 0 &&
      $dealForecastingQuery.data[0]?.input_id
    ) {
      checkInitialForecastStatus($dealForecastingQuery.data[0].input_id);
    }
  }

  $: disabled =
    !dirty || !valid || submitting || polling || openingEventPopover;
  $: previewDisabled =
    !dirty ||
    !valid ||
    submitting ||
    polling ||
    previewed ||
    openingEventPopover;

  $: recommendedValues = $recommendedValuesQuery.data;

  const mapHistoricalData = (data: ForecastingData[]): TimelineItem[] => {
    if (!data.length) {
      return [];
    }

    return data.map((item, index) => {
      const date = new Date(item.submission_timestamp);
      const timelineItem: TimelineItem = {
        title: item.user_name,
        date: date.toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
        time: date.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
        }),
        stats: item.form_data,
      };

      if (index === 0) {
        if (polling) {
          timelineItem.badgeLabel = 'Processing';
          timelineItem.badgeSemantic = 'info';
          timelineItem.badgeTooltip = 'Generating forecast visualization';
        } else if (pollingTimedOut) {
          timelineItem.badgeLabel = 'Error loading';
          timelineItem.badgeSemantic = 'error';
          timelineItem.badgeTooltip = 'Error loading the visualization.';
        }
      }

      return timelineItem;
    });
  };

  $: {
    polling;
    pollingTimedOut;
    timelineItems = mapHistoricalData($dealForecastingQuery.data || []);
  }

  $: schema = createDealForecastingSchema();
</script>

{#if $dealForecastingQuery.isLoading || $recommendedValuesQuery.isLoading}
  <Spinner />
{:else}
  <Card data-testid="calculator">
    <div
      class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-16"
    >
      <div class="flex gap-2 items-center">
        <p class="font-500 text-gray-700">Forecast calculator</p>
        {#if polling}
          <Badge label="Processing" semantic="info" size="sm" />
        {:else if dirty}
          <Badge label="Unsaved changes" semantic="warning" size="sm" />
        {/if}
      </div>
      <div class="flex gap-2">
        <div class="flex items-center gap-1 h-[36px] w-[36px] justify-center">
          <IconButton
            icon="history"
            size="sm"
            style="outlined"
            disabled={!historicalAvailable}
            on:click={() => handleOpenHistory()}
            data-testid="history-button"
          />
        </div>
        <Button
          label="Preview"
          style="tonal"
          disabled={previewDisabled}
          data-testid="preview-button"
          on:click={handlePreview}
        />
        <Button
          label="Save"
          style="filled"
          data-testid="save-button"
          {disabled}
          on:click={handleSave}
        />
      </div>
    </div>
    <Form
      id="forecasting-calculator"
      {schema}
      bind:valid
      bind:dirty
      bind:dataStore
      bind:errorList
      bind:this={formEl}
      on:change={handleChange}
    >
      <div class="grid grid-cols-1 sm:max-w-none sm:grid-cols-2 gap-4 pt-8">
        <div>
          <DateInputV2
            labelText="Start Date"
            name="campaignDuration.startDate"
            value={$dataStore?.campaignDuration?.startDate}
            invalid={!!$errorList?.['campaignDuration']?.['startDate']}
          />
          <ValidationMessage name="campaignDuration.startDate" />
        </div>
        <div>
          <DateInputV2
            labelText="End Date"
            name="campaignDuration.endDate"
            value={$dataStore?.campaignDuration?.endDate}
            invalid={!!$errorList?.['campaignDuration']?.['endDate']}
          />
          <ValidationMessage name="campaignDuration.endDate" />
        </div>
        <div>
          <MaskedInputV2
            name="costPerPageViewUsd"
            inputTestId="cost-per-page-view-usd"
            label="Cost per page view"
            iMaskOptions={dollarMaskOption()}
            value={$dataStore?.costPerPageViewUsd}
            invalid={!!$errorList?.['costPerPageViewUsd']}
          >
            <InputButton
              label={recommendedValuesMap['costPerPageView']?.maskedValue}
              leadingIcon="keyboard_return"
              testId="cost-per-page-view-usd"
              slot="suffix"
              on:click={() => {
                $dataStore.costPerPageViewUsd =
                  recommendedValuesMap['costPerPageView'].value.toFixed(2);
              }}
            />
          </MaskedInputV2>
          <ValidationMessage name="costPerPageViewUsd" />
        </div>
        <div>
          <MaskedInputV2
            name="startPercentage"
            inputTestId="start-percentage"
            label="Start percentage"
            iMaskOptions={getPercentageMaskOption()}
            value={$dataStore?.startPercentage}
            invalid={!!$errorList?.['startPercentage']}
          >
            <InputButton
              label={recommendedValuesMap['startPercentage']?.maskedValue}
              leadingIcon="keyboard_return"
              testId="start-percentage"
              slot="suffix"
              on:click={() => {
                $dataStore.startPercentage =
                  recommendedValuesMap['startPercentage'].value.toPrecision(4);
              }}
            />
          </MaskedInputV2>
          <ValidationMessage name="startPercentage" />
        </div>
        <div>
          <MaskedInputV2
            name="tofuPercentage"
            inputTestId="tofu-percentage"
            label="TOFU percentage"
            iMaskOptions={getPercentageMaskOption()}
            value={$dataStore?.tofuPercentage}
            invalid={!!$errorList?.['tofuPercentage']}
          >
            <InputButton
              label={recommendedValuesMap['tofuPercentage']?.maskedValue}
              leadingIcon="keyboard_return"
              testId="tofu-percentage"
              slot="suffix"
              on:click={() => {
                $dataStore.tofuPercentage =
                  recommendedValuesMap['tofuPercentage'].value.toPrecision(4);
              }}
            />
          </MaskedInputV2>
          <ValidationMessage name="tofuPercentage" />
        </div>
        <div>
          <MaskedInputV2
            name="fundedPercentage"
            inputTestId="funded-percentage"
            label="Funded percentage"
            iMaskOptions={getPercentageMaskOption()}
            value={$dataStore?.fundedPercentage}
            invalid={!!$errorList?.['fundedPercentage']}
          >
            <InputButton
              label={recommendedValuesMap['fundedPercentage']?.maskedValue}
              leadingIcon="keyboard_return"
              testId="funded-percentage"
              slot="suffix"
              on:click={() => {
                $dataStore.fundedPercentage =
                  recommendedValuesMap['fundedPercentage'].value.toPrecision(4);
              }}
            />
          </MaskedInputV2>
          <ValidationMessage name="fundedPercentage" />
        </div>
        <div>
          <MaskedInputV2
            name="avgTofuAmountUsd"
            inputTestId="avg-tofu-amount-usd"
            label="Average TOFU amount"
            iMaskOptions={dollarMaskOption()}
            value={$dataStore?.avgTofuAmountUsd}
            invalid={!!$errorList?.['avgTofuAmountUsd']}
          >
            <InputButton
              label={recommendedValuesMap['avgTofuAmount']?.maskedValue}
              leadingIcon="keyboard_return"
              testId="avg-tofu-amount-usd"
              slot="suffix"
              on:click={() => {
                $dataStore.avgTofuAmountUsd =
                  recommendedValuesMap['avgTofuAmount'].value.toFixed(2);
              }}
            />
          </MaskedInputV2>
          <ValidationMessage name="avgTofuAmountUsd" />
        </div>
        <div>
          <MaskedInputV2
            name="avgFundedAmountUsd"
            inputTestId="avg-funded-amount-usd"
            label="Average funded amount"
            iMaskOptions={dollarMaskOption()}
            value={$dataStore?.avgFundedAmountUsd}
            invalid={!!$errorList?.['avgFundedAmountUsd']}
          >
            <InputButton
              label={recommendedValuesMap['avgFundedAmount']?.maskedValue}
              leadingIcon="keyboard_return"
              testId="avg-funded-amount-usd"
              slot="suffix"
              on:click={() => {
                $dataStore.avgFundedAmountUsd =
                  recommendedValuesMap['avgFundedAmount'].value.toFixed(2);
              }}
            />
          </MaskedInputV2>
          <ValidationMessage name="avgFundedAmountUsd" />
        </div>
        <div>
          <MaskedInputV2
            name="totalBudgetUsd"
            inputTestId="total-budget-usd"
            label="Total budget"
            iMaskOptions={dollarMaskOption()}
            value={$dataStore?.totalBudgetUsd}
            invalid={!!$errorList?.['totalBudgetUsd']}
          />
          <ValidationMessage name="totalBudgetUsd" />
        </div>
        <div>
          <MaskedInputV2
            name="partnershipBudgetPercentage"
            inputTestId="partnership-budget-percentage"
            label="Partnership budget percentage"
            iMaskOptions={getPercentageMaskOption()}
            value={$dataStore?.partnershipBudgetPercentage}
            invalid={!!$errorList?.['partnershipBudgetPercentage']}
          />
          <ValidationMessage name="partnershipBudgetPercentage" />
        </div>
        <div>
          <MaskedInputV2
            name="targetRaiseUsd"
            inputTestId="target-raise-usd"
            label="Target raise"
            iMaskOptions={dollarMaskOption()}
            value={$dataStore?.targetRaiseUsd}
            invalid={!!$errorList?.['targetRaiseUsd']}
          />
          <ValidationMessage name="targetRaiseUsd" />
        </div>
      </div>
    </Form>
    <Events
      events={eventsMapFactory()}
      campaignDurationStartDate={$dataStore?.campaignDuration?.startDate}
      campaignDurationEndDate={$dataStore?.campaignDuration?.endDate}
      on:eventsChanged={handleEventsChanged}
      on:openingEventPopover={() => (openingEventPopover = true)}
    />
  </Card>
  <Drawer bind:hidden={historyHidden} placement="right" backdrop={false}>
    <div slot="header" class="flex flex-start gap-2 items-center">
      <Button
        label="Back"
        style="text"
        leadingIcon="keyboard_arrow_left"
        on:click={() => (historyHidden = true)}
      />
      <h2
        class="text-[var(--palettes-slate-blue-700)] text-sm font-medium leading-7"
      >
        Historical values
      </h2>
    </div>
    <div class="bg-[#F9FAFB] m-4 p-6 rounded-2xl">
      <Timeline items={timelineItems} position="right">
        <div slot="content" let:item>
          <HistoricalForecasting stats={item.stats} />
        </div>
      </Timeline>
    </div>
  </Drawer>
  <ToastNotification />
{/if}
