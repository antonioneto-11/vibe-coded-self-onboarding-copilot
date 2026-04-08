<script lang="ts">
  import {Card} from 'Catalyst/components/Card';
  import {Button} from 'Catalyst/components/Button';
  import StepIndicator from './StepIndicator.svelte';
  import {w9ModalOpen} from 'Store/engage/w9FormStore';
  import type {MaterialSymbol} from 'material-symbols';

  export let currentStep: 1 | 2 | 3 = 1;
  export let taxFormType: 'W-9' | 'W-8' = 'W-9';

  $: steps =
    taxFormType === 'W-9'
      ? [
          {label: 'Tax Documents', icon: 'note_add' as const},
          {label: 'Bank Account', icon: 'account_balance' as const},
          {label: 'Ready', icon: 'check_circle' as const},
        ]
      : [
          {label: 'Tax Documents', icon: 'note_add' as const},
          {label: 'Ready', icon: 'check_circle' as const},
        ];

  const stepContent: Record<
    string,
    {
      heading: string;
      description: string;
      buttonLabel: string;
      icon: string;
      hint: string;
    }
  > = {
    'W-9': {
      heading: 'Please complete your W-9 Tax form',
      description:
        'As a U.S taxpayer, please fill out and sign your W-9 form to begin the dividends setup process.',
      buttonLabel: 'Start W-9 Form',
      icon: 'note_add',
      hint: 'Your information will be pre-filled where available',
    },
    'W-8': {
      heading: 'Please complete your W-8 Tax form',
      description:
        'As a non-U.S taxpayer, please fill out and sign your W-8 form to begin the dividends setup process.',
      buttonLabel: 'Start W-8 Form',
      icon: 'note_add',
      hint: 'Your information will be pre-filled where available',
    },
    bank_account: {
      heading: 'Connect your Bank Account',
      description:
        "Link the bank account where you'd like to receive your dividend payments.",
      buttonLabel: 'Connect Bank Account',
      icon: 'account_balance',
      hint: 'Securely link your bank account through Stripe.',
    },
  };

  $: content =
    currentStep > 1
      ? stepContent['bank_account']
      : (stepContent[taxFormType] ?? stepContent['W-9']);
</script>

<Card class="mt-2 mx-6 mb-2 !outline-none">
  <StepIndicator
    steps={steps.map((step, i) => ({
      icon: step.icon,
      active: currentStep >= i + 1,
      currentStep: currentStep === i + 1,
    }))}
    ariaLabel="Tax document setup progress"
    connectorMarginTop="2.25rem"
    class="pt-4 pb-6"
    let:index
    let:active
  >
    <span
      class="text-sm"
      class:text-gray-900={active}
      class:text-gray-400={!active}>Step {index + 1}</span
    >
    <span
      class="text-sm font-semibold"
      class:text-gray-900={active}
      class:text-gray-500={!active}>{steps[index].label}</span
    >
  </StepIndicator>

  <div class="text-center px-6 pb-4 pt-2">
    <h4 class="font-semibold text-2xl text-gray-900 mb-1">
      {content.heading}
    </h4>
    <p
      class="text-base text-gray-500 leading-relaxed mb-5 max-w-[32rem] mx-auto"
    >
      {content.description}
    </p>
    <div class="flex justify-center mb-3" data-testid="tax-document-button">
      <Button
        style="filled"
        semantic="brand"
        label={content.buttonLabel}
        leadingIcon="note_add"
        size="md"
        on:click={() => w9ModalOpen.set(true)}
      />
    </div>
    <p class="text-[0.8125rem] text-gray-400">{content.hint}</p>
  </div>
</Card>
