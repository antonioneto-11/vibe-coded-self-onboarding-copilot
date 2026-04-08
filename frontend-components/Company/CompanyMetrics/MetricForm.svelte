<script lang="ts">
  import type {
    SvelteInputEvent,
    CompanyMetric,
    CompanyMetricValue,
  } from 'Store/engage/issuer/CompanyMetricsStore';

  import {slide} from 'svelte/transition';
  import {sineInOut} from 'svelte/easing';
  import {onMount} from 'svelte';

  export let metric: CompanyMetric;
  export let formSubmit: Function;
  export let hideForm: Function;
  export let isCreateForm: boolean;
  export let metricValues: CompanyMetricValue[];

  const values = metric.values;
  const formLabel = isCreateForm ? "Metric's Values" : 'Values';
  const submitLabel = isCreateForm ? 'Save Metric' : 'Edit Metric';

  onMount(() => {
    if (!isCreateForm) {
      metricValues = metric.values;
    }
  });

  const valueFromArray = (value: string) => {
    return values[Object.keys(values).find(key => key === value)];
  };

  const internalFormSubmit = (event: Event) => {
    formSubmit(event, metricValues);
  };

  const internalHideForm = () => {
    hideForm();
  };

  const last12Month = () => {
    const date = new Date();
    const result = [];

    date.setDate(1);
    date.setMonth(date.getMonth() - 1);

    for (let i = 0; i <= 11; i++) {
      result.push(
        `${date.getFullYear()}-${date.toLocaleString('en-GB', {
          month: '2-digit',
        })}`
      );
      date.setMonth(date.getMonth() - 1);
    }

    return result;
  };

  const onChange = (event: SvelteInputEvent<HTMLInputElement>) => {
    metricValues = {
      ...metricValues,
      [event.target.name]: event.target.value,
    };
  };
</script>

<form
  data-testid="metric-form"
  class="metric-form"
  on:submit={internalFormSubmit}
  transition:slide={{duration: 200, easing: sineInOut}}
>
  <div class="form-group">
    <label class={isCreateForm && 'form-label-create'} for="metric_statement"
      >Metric Title</label
    >
    <input
      class="form-control"
      bind:value={metric.title}
      placeholder="Enter the title of the metric"
      type="text"
      name="metric[metric_statement]"
      id="metric_statement"
      data-testid="text-field"
      required
    />
  </div>
  <div class="form-group">
    <label
      data-testid="values-label"
      class={isCreateForm && 'form-label-create'}
      for="values">{formLabel}</label
    >
    <div class="form-group row col-12">
      {#each last12Month() as yearMonth}
        <div class="py-2 col-3">
          <label for="Values">{yearMonth}</label>
          <input
            class="form-control"
            on:change={onChange}
            placeholder={yearMonth}
            value={valueFromArray(yearMonth) || ''}
            type="number"
            step=".01"
            name={yearMonth}
            id={yearMonth}
            data-testid="text-field"
            required
          />
        </div>
      {/each}
    </div>
  </div>
  <div class="buttons-container">
    <button type="button" on:click={internalHideForm} class="btn btn-link">
      Cancel
    </button>
    <button data-testid="submit-button" type="submit" class="btn btn-primary"
      >{submitLabel}</button
    >
  </div>
</form>

<style lang="postcss">
  .metric-form {
    padding: 0.625rem 0.1rem;
    overflow: hidden;
    transition: max-height 0.3s ease;
    background-color: #fff;
    background-clip: border-box;
    border: 0;
    box-shadow: 0px 1px 0.25rem rgba(0, 0, 0, 0.4);
    padding: 1rem 0.625rem;

    & label {
      font-size: 0.8125rem;
      font-weight: 500;
      line-height: 1.375rem;
    }

    & input {
      border: 1px solid #d9d9d9;
      border-radius: 0.25rem;
    }
  }

  .form-label-create {
    font-weight: bold !important;
    font-size: 1rem !important;
  }

  .buttons-container {
    display: flex;
    flex-direction: column;
  }

  @media screen and (min-width: 400px) {
    .buttons-container {
      display: block;
    }
  }
</style>
