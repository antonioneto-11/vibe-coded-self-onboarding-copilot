<script lang="ts">
  import type {SvelteComponentTyped} from 'svelte';
  import {slide} from 'svelte/transition';
  import {entity} from 'Store/investorProfile/entityStore';
  import {loading} from 'Store/loadingStore';
  import type {ValidationSchema} from 'Utility/validations/types';
  import {exemptionStatusSchema} from 'Utility/validations/schemas';
  import NavigationButton from 'Components/InvestorProfile/NavigationButton.svelte';
  import Header from 'Components/InvestorProfile/Header.svelte';
  import Form from 'Components/Common/Form/Form.svelte';
  import RadioInput from 'Components/Common/Form/RadioInput.svelte';
  import RightArrow from 'Components/Common/icons/RightArrow.svelte';
  import ArrowDown from 'Components/Common/icons/ArrowDown.svelte';
  import ArrowUp from 'Components/Common/icons/ArrowUp.svelte';
  import Button from 'Components/Common/Form/Button.svelte';
  import type {Accreditation} from 'Utility/investorProfile/accreditation';
  import {
    additionalExemptions,
    exemptions,
  } from 'Utility/investorProfile/accreditation';

  const validationSchema: ValidationSchema = exemptionStatusSchema;
  let formEl: SvelteComponentTyped;
  const callback = async (): Promise<void> => {
    if (formEl) {
      await entity.createProfile();
      formEl.scrollToTop();
    }
  };

  const onSubmit = async (event: CustomEvent): Promise<void> => {
    if (event?.detail?.isValid) {
      loading.set(true);
      callback();
      loading.set(false);
    } else {
      formEl.scrollToTop();
      loading.set(false);
    }
  };

  let accreditedValueSelected: string;
  $: accreditedValueSelected = $entity.usAccreditedCategory;

  let accreditedSelected: Accreditation;
  $: accreditedSelected = additionalExemptions.find(
    additional => additional.value === accreditedValueSelected
  );

  let selectedItem: Accreditation[];
  $: selectedItem = accreditedSelected ? [accreditedSelected] : [];

  let showAdditionalExemptions: boolean = false;
  $: visibleItems = showAdditionalExemptions
    ? [...additionalExemptions]
    : selectedItem;
</script>

<div
  class="exemption-status-form-container"
  data-testid="exemption-status-form-container"
>
  <Header />
  <Form
    id="exemption-status"
    on:submit={onSubmit}
    bind:this={formEl}
    returnEmptyData={false}
    {validationSchema}
  >
    {#each exemptions as entityType}
      <div
        class="exemptions-item my-2"
        class:selected-item={accreditedValueSelected === entityType.value}
      >
        <RadioInput
          name="usAccreditedCategory"
          label={entityType.label}
          value={entityType.value}
          description={entityType.description}
          onClick={() => (selectedItem = [])}
          bind:group={$entity.usAccreditedCategory}
          required
        />
      </div>
    {/each}

    <p class="text-center">
      <button
        type="button"
        class="btn btn-link"
        data-testid="btn-show-additional-exemptions"
        on:click={() => (showAdditionalExemptions = !showAdditionalExemptions)}
      >
        Show additional exemptions &nbsp;
        {#if !showAdditionalExemptions}
          <ArrowDown />
        {:else}
          <ArrowUp />
        {/if}
      </button>
    </p>

    <div class="additional-exemptions" id="additionalExemptions">
      {#each visibleItems as item (item.value)}
        <div
          class="exemptions-item my-2"
          class:selected-item={accreditedValueSelected === item.value}
          transition:slide|local
        >
          <RadioInput
            name="usAccreditedCategory"
            label={item.label}
            bind:value={item.value}
            description={item.description}
            onClick={() => (selectedItem = [item])}
            bind:group={$entity.usAccreditedCategory}
            required
          />
        </div>
      {/each}
    </div>

    <Button
      label="Continue"
      class="btn btn-primary btn-lg btn-block"
      id="exemption-status-form-submit"
      {loading}
      slotPosition="right"
      disabled={!accreditedValueSelected}
    >
      <RightArrow />
    </Button>
  </Form>

  <div class="row mb-4 mt-1">
    <div class="col-12">
      <NavigationButton backward>
        <div>Back</div>
      </NavigationButton>
    </div>
  </div>
</div>

<style>
  .exemptions-item {
    border: 1px solid #eaecf0;
    background-color: #ffffff;
    border-radius: 4px;
    filter: drop-shadow(0px 1px 2px rgba(16, 24, 40, 0.05));
    padding: 1rem;
  }
  .exemption-status-form-container button {
    color: #667085;
  }
  .selected-item {
    border: 1px solid #1570ef;
  }
  .exemption-status-form-container {
    & :global(.btn.btn-primary.btn-lg.btn-block) {
      & :global(svg) {
        height: 0.9rem;
        width: 0.9rem;
        margin-left: 0.3rem;
        margin-bottom: 0.2rem;
        & :global(path) {
          stroke: #ffffff;
        }
      }
    }
  }
</style>
