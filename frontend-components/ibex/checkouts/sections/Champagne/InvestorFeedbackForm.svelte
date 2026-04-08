<script lang="ts">
  import {onMount} from 'svelte';
  import {Confetti} from 'svelte-confetti';
  import {Card} from 'Catalyst/components/Card';
  import {Button} from 'Catalyst/components/Button';
  import TextInput from 'Catalyst/components/TextInput/TextInput.svelte';
  import TextArea from 'Catalyst/components/TextArea/TextArea.svelte';
  import {Checkbox} from 'Catalyst/components/Checkbox';
  import {
    HOW_CAN_HELP_OPTIONS,
    whyInvested,
    selectedHelpOptions,
    howCanHelpOther,
    isSubmitting,
    submitInvestorFeedback,
  } from 'Store/ibex/checkouts/investorFeedbackStore';
  import {createEventDispatcher} from 'svelte';
  import {isEmbedded} from 'Store/embedded/embeddedFlowStore';

  export let companyLogo;
  export let companyName: string;
  export let dealTitle: string;
  export let heading: string;
  export let descriptionLine1: string;
  export let descriptionLine2: string;

  const dispatch = createEventDispatcher();

  let renderConfetti = false;
  let logoFailed = false;
  let confettiContainer: HTMLDivElement;

  onMount(() => {
    if (confettiContainer) {
      confettiContainer.style.width = `${window.innerWidth}px`;
      confettiContainer.style.height = `${window.innerHeight}px`;
    }

    renderConfetti = true;
  });

  $: hasAnyOption = $selectedHelpOptions.size > 0;
  $: canSubmit = $whyInvested.trim().length > 0 || hasAnyOption;

  const toggleHelpOption = (optionValue: string, checked: boolean) => {
    const newSet = new Set($selectedHelpOptions);
    if (checked) {
      newSet.add(optionValue);
    } else {
      newSet.delete(optionValue);
    }
    selectedHelpOptions.set(newSet);
  };

  const handleSubmit = async () => {
    try {
      await submitInvestorFeedback();
      dispatch('submitted');
    } catch (error) {
      console.error(error);
      dispatch('error', error);
    }
  };

  const handleSkip = () => {
    dispatch('skipped');
  };
</script>

{#if renderConfetti && !$isEmbedded}
  <div class="confetti-container" bind:this={confettiContainer}>
    <Confetti
      amount="2000"
      delay={[0, 100]}
      duration="3000"
      fallDistance="100vh"
      infinite={false}
      cone
      x={[10, 0]}
      y={[10, -1]}
    />
  </div>
{/if}

<div data-testid="mainContainer">
  <div class="mx-auto max-w-[24.375rem] px-4 pb-6 text-center md:max-w-[42rem]">
    <div
      class="flex items-center justify-center border-b border-[--dm-input-border-color] mb-6 pb-4"
    >
      <img
        src={companyLogo}
        alt="The logo for {companyName}."
        class="mr-2 w-[3.625rem] h-[3.625rem]"
        class:hidden={logoFailed}
        on:load={() => {
          renderConfetti = true;
        }}
        on:error={() => {
          logoFailed = true;
          renderConfetti = true;
        }}
      />
      <div class:text-center={logoFailed}>
        <div
          class="text-[--dm-text-primary-color] text-[1.875rem] leading-[1.2666667] mb-1"
          data-testid="companyName"
        >
          {companyName}
        </div>
        <div
          class="text-[--dm-text-secondary-color] text-sm leading-[1.7142857] uppercase"
          data-testid="dealTitle"
        >
          {dealTitle}
        </div>
      </div>
    </div>
    <h2
      class="text-[--dm-text-primary-color] text-[2.25rem] font-medium tracking-[-0.02em] leading-[1.2222222] mb-3"
      data-testid="heading"
    >
      {heading}
    </h2>
    <div
      class="text-[--dm-text-secondary-color] text-base tracking-[0.02em] uppercase mb-6"
    >
      <div data-testid="descriptionLine1">{descriptionLine1}</div>
      <div data-testid="descriptionLine2">{descriptionLine2}</div>
    </div>

    <Card elevation={1} class="text-left mb-6">
      <div class="flex flex-col gap-8 mb-6">
        <div class="flex flex-col">
          <p
            class="mb-2 investor-feedback-form-text text-lg font-semibold text-center"
          >
            We'd love to know more about why you invested.
          </p>
          <p class="mb-4 investor-feedback-form-text">
            If you'd like, add a note about what inspired your decision to
            invest.
          </p>
          <TextArea
            id="why-invested"
            placeholder="Understanding your motivation helps us connect with other investors"
            bind:value={$whyInvested}
          />
        </div>

        <div class="flex flex-col">
          <p
            class="mb-4 investor-feedback-form-text text-lg font-semibold text-center"
          >
            Now that you're an investor, we'd love to know the ways you can
            support our mission. Select all that apply below:
          </p>
          <div class="flex flex-col gap-3">
            {#each HOW_CAN_HELP_OPTIONS as option}
              {@const isChecked = $selectedHelpOptions.has(option.value)}
              {@const checkboxId = `help-option-${option.value}`}
              <div class="flex items-start">
                <Checkbox
                  id={checkboxId}
                  label={option.label}
                  checked={isChecked}
                  on:click={() => toggleHelpOption(option.value, !isChecked)}
                />
              </div>
            {/each}
          </div>

          <div class="mt-4">
            <TextInput
              id="how-can-help-other"
              placeholder="Share a few words about your responses"
              bind:value={$howCanHelpOther}
            />
          </div>
        </div>
      </div>

      <div class="pt-6 mt-6 border-t border-[--palettes-neutral-150]">
        <p class="label-text-secondary text-sm">
          Your content may be used for advertising purposes by this company.
        </p>
      </div>

      <div class="mt-8">
        <Button
          style="filled"
          semantic="brand"
          size="md"
          disabled={!canSubmit || $isSubmitting}
          on:click={handleSubmit}
          data-testid="submit-feedback"
          class="w-full"
        >
          {$isSubmitting ? 'Submitting...' : 'Submit & view investment'}
        </Button>
      </div>
    </Card>

    <Button
      style="text"
      semantic="brand"
      size="md"
      on:click={handleSkip}
      data-testid="skip-feedback"
      class="mt-6 w-full"
    >
      Skip for now & view investment
    </Button>
  </div>
</div>

<style lang="scss">
  .investor-feedback-form-text {
    color: var(--dm-text-primary-color, var(--palettes-neutral-800, #344054));
  }

  .confetti-container {
    position: fixed;
    inset: 0;
    width: 100vw;
    height: 100vh;
    pointer-events: none;
    z-index: 9999;
    overflow: visible;
  }

  .confetti-container :global(> *),
  .confetti-container :global(canvas) {
    position: fixed;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  .confetti-container :global(canvas) {
    display: block;
  }

  .label-text-secondary {
    font-family: Inter, sans-serif;
    color: var(--dm-text-secondary-color, var(--palettes-neutral-575, #667085));
    font-size: 0.75rem;
    font-weight: 400;
    line-height: 1.3333;
    letter-spacing: 0;
    text-align: left;
  }
</style>
