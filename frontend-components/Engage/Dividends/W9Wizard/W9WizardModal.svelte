<script lang="ts">
  import {tick, onDestroy} from 'svelte';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {Modal} from 'Catalyst/components/Modal';
  import {Button} from 'Catalyst/components/Button';
  import {ConfirmationModal} from 'Catalyst/components/ConfirmationModal';
  import StepIndicator from '../StepIndicator.svelte';
  import {
    w9ModalOpen,
    w9CurrentStep,
    w9StepValid,
    w9FormData,
    resetW9Form,
    type W9Step,
  } from 'Store/engage/w9FormStore';
  import {selectedInvestorProfile} from 'Store/engage/dividendsSetupStore';

  import TaxpayerInfoStep from './TaxpayerInfoStep.svelte';
  import AddressStep from './AddressStep.svelte';
  import TaxIdStep from './TaxIdStep.svelte';
  import VerifyIdentityStep from './VerifyIdentityStep.svelte';
  import CertificationStep from './CertificationStep.svelte';

  let stepContentRef: HTMLDivElement;

  const TOTAL_STEPS = 5;

  const stepLabels = [
    'Taxpayer information',
    'Address',
    'Tax ID number',
    'Verify Identity',
    'Certification and Signature',
  ];

  let verifyStepRef: VerifyIdentityStep;
  let submitting = false;
  let showCloseConfirmation = false;

  // Safety net: clear PII (SSN/EIN) if the component is destroyed without
  // an explicit submit or discard (e.g. user navigates to another tab).
  onDestroy(() => resetW9Form());

  $: hasFormData =
    $w9FormData.name.trim() !== '' || $w9FormData.addressLine1.trim() !== '';

  $: indicatorSteps = stepLabels.map((_, i) => ({
    label: String(i + 1),
    active: $w9CurrentStep >= i + 1,
    currentStep: $w9CurrentStep === i + 1,
  }));

  const handleNext = async () => {
    if (submitting) return;

    if ($w9CurrentStep === 4 && verifyStepRef) {
      submitting = true;

      try {
        const succeeded = await verifyStepRef.triggerVerification();
        if (!succeeded) return;
      } finally {
        submitting = false;
      }
    }

    if ($w9CurrentStep < TOTAL_STEPS) {
      w9CurrentStep.update(s => (s + 1) as W9Step);
      await tick();
      stepContentRef?.focus();
    } else {
      selectedInvestorProfile.update(p =>
        p ? {...p, currentTaxForm: true} : p
      );
      w9ModalOpen.set(false);
      resetW9Form();
    }
  };

  const handleBack = () => {
    if ($w9CurrentStep === 4) {
      w9FormData.update(d => ({...d, verificationStatus: 'pending'}));
    }
    if ($w9CurrentStep > 1) {
      w9CurrentStep.update(s => (s - 1) as W9Step);
    }
  };

  let discarding = false;

  const handleClose = () => {
    if (hasFormData) {
      // Sync store with actual state — the Modal already closed itself internally
      w9ModalOpen.set(false);
      showCloseConfirmation = true;
      return;
    }
    w9ModalOpen.set(false);
    resetW9Form();
  };

  const confirmClose = () => {
    discarding = true;
    showCloseConfirmation = false;
    resetW9Form();
  };

  const cancelClose = () => {
    showCloseConfirmation = false;
    // The ConfirmationModal fires onClose both when cancelled AND after onConfirm
    // (because closing the modal triggers on:close). Skip re-open if user confirmed discard.
    if (discarding) {
      discarding = false;
      return;
    }
    // Re-open the wizard modal (store was set to false in handleClose)
    w9ModalOpen.set(true);
  };

  $: primaryLabel =
    $w9CurrentStep === TOTAL_STEPS
      ? 'Submit'
      : $w9CurrentStep === 4
        ? 'Verify Identity'
        : 'Next';
</script>

<CatalystApp>
  <Modal
    open={$w9ModalOpen}
    size="lg"
    title="Form W-9/W-8 — Taxpayer Identification and Certification"
    on:close={handleClose}
  >
    <svelte:fragment slot="body">
      <StepIndicator
        steps={indicatorSteps}
        size="sm"
        connectorMarginTop="0.3rem"
        ariaLabel="W-9 form progress"
        class="px-8 pt-2 pb-1 mt-2"
      />
      <p class="text-sm text-gray-500 text-center w-full pb-2 mt-1">
        Step {$w9CurrentStep} - {stepLabels[$w9CurrentStep - 1]}
      </p>
      <div class="px-6 py-4" bind:this={stepContentRef} tabindex="-1">
        {#if $w9CurrentStep === 1}
          <TaxpayerInfoStep />
        {:else if $w9CurrentStep === 2}
          <AddressStep />
        {:else if $w9CurrentStep === 3}
          <TaxIdStep />
        {:else if $w9CurrentStep === 4}
          <VerifyIdentityStep bind:this={verifyStepRef} />
        {:else if $w9CurrentStep === 5}
          <CertificationStep />
        {/if}
      </div>
    </svelte:fragment>

    <svelte:fragment slot="footer">
      <div class="flex justify-between w-full">
        <div>
          {#if $w9CurrentStep > 1}
            <Button
              style="outlined"
              semantic="neutral"
              label="Back"
              leadingIcon="arrow_back"
              on:click={handleBack}
            />
          {/if}
        </div>
        <Button
          style="filled"
          semantic="brand"
          label={primaryLabel}
          trailingIcon={$w9CurrentStep < TOTAL_STEPS
            ? 'arrow_forward'
            : 'check'}
          disabled={!$w9StepValid || submitting}
          on:click={handleNext}
        />
      </div>
    </svelte:fragment>
  </Modal>

  <ConfirmationModal
    bind:open={showCloseConfirmation}
    title="Discard changes?"
    message="You have unsaved changes. Are you sure you want to close?"
    confirmButtonLabel="Discard"
    cancelButtonLabel="Keep editing"
    onConfirm={confirmClose}
    onClose={cancelClose}
  />
</CatalystApp>
