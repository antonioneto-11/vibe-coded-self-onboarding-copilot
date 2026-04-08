<script lang="ts">
  import ContactModal from './ContactModal.svelte';

  type ProgressStep = {
    number: number;
    label: string;
  };

  export let stepNumber: number = 1;
  export let offeringTypeLabel: string = '';

  const progressSteps: Array<ProgressStep> = [
    {
      number: 1,
      label: 'Basic Information',
    },
    {
      number: 2,
      label: offeringTypeLabel,
    },
    {
      number: 3,
      label: 'Terms & Conditions',
    },
  ];

  const displayedSteps: Array<ProgressStep> = progressSteps.filter(step => {
    return step.number <= stepNumber;
  });
</script>

<div class="container mb-5 setups" data-testid="selfOnboardingLayout">
  <h1 class="font-weight-bold">
    <span class="text-lighter">New</span>
    <span class="text-neutral">Offering</span>
  </h1>

  <small class="text-neutral"
    >Fill in information below to begin this offering. Once the information is
    complete, the generated subscription agreement that subscribers will be
    required to sign can be reviewed before launching the offering.</small
  >

  <div class="callout alert-info callout-info">
    <div class="row align-items-center">
      <div class="col-md-10">
        <h4 class="font-weight-bold">Need assistance?</h4>
        <p>
          If you have questions about setting up your offering, feel free to
          reach out to us by clicking below.
        </p>
      </div>
      <div class="col-md-2 text-right">
        <ContactModal />
      </div>
    </div>
  </div>

  <div class="card">
    <div class="progress-row" data-testid="progress-row">
      {#each displayedSteps as step, index}
        {#if index !== 0}
          <i class="fas fa-circle progress-separator" />
        {/if}

        <h5
          class="mb-1"
          class:progress-item_current={stepNumber === step.number}
          class:progress-item_passed={stepNumber !== step.number}
        >
          {step.label}
        </h5>
      {/each}
    </div>

    <slot />
  </div>
</div>

<style>
  .progress-row {
    padding: 1.25rem;
    padding-bottom: 0px;
  }

  .progress-separator {
    margin-bottom: 10px;
  }
</style>
