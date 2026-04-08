<script lang="ts">
  import {Button} from 'Catalyst/components/Button';
  import {TextInput} from 'Catalyst/components/TextInput';
  import {SectionNotice} from 'Catalyst/components/SectionNotice';
  import SectionStatusBadge from 'Components/ibex/checkouts/sections/Verifications/locals/SectionStatusBadge.svelte';
  import {investor} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {updateVerificationStagesData} from 'Store/ibex/checkouts/sections/verificationsStore';
  import {VerificationMethod} from 'Types/deals/investors/verification506cRequests';
  import {externalVerifier} from 'Components/ibex/checkouts/sections/Verifications/locals/stores/isSectionFinished';
  import {
    sectionStatus,
    getStatusNote,
    type StatusBadgeLabel,
  } from 'Components/ibex/checkouts/sections/Verifications/locals/stores/sectionStatus';

  let inputEmailValue = $externalVerifier?.email || '';
  let disableEditButton = false;
  let emailError = false;

  $: emailError =
    inputEmailValue.trim() !== '' &&
    $investor?.user?.email &&
    inputEmailValue.trim().toLowerCase() ===
      $investor.user.email.trim().toLowerCase();

  const updateExternalVerifierData = async (): Promise<void> => {
    disableEditButton = true;

    try {
      await updateVerificationStagesData(VerificationMethod.EXTERNAL_VERIFIER, {
        externalVerifierEmail: inputEmailValue,
      });
    } finally {
      disableEditButton = false;
    }
  };

  $: isButtonDisabled = disableEditButton || $investor.is_funded || emailError;
  $: isInputDisabled = disableEditButton || $investor.is_funded;

  const statusNote = getStatusNote($sectionStatus.label as StatusBadgeLabel);
</script>

<div
  class="!mt-5 shadow-sm border !border-[var(--palettes-slate-blue-25,_#F2F4F7)] rounded-2xl !p-5"
  data-testid="third-party-verification-finished"
>
  <div class="flex items-center justify-between">
    <div
      class="text-lg text-[var(--palettes-slate-blue-800,_#1D2939)] font-medium"
    >
      Accreditation Verification
    </div>
    <SectionStatusBadge />
  </div>
  <div class="!mt-4 text-sm text-[var(--palettes-slate-blue-600,_#60728E)]">
    {statusNote}
  </div>
  <TextInput
    id="edit-email"
    class="!mt-4"
    placeholder="Send a link to your CPA/Lawyer/Broker/investment advisor"
    bind:value={inputEmailValue}
    disabled={isInputDisabled}
  />
  {#if emailError}
    <SectionNotice class="!mt-2" semantic="error">
      Investors cannot verify their own accreditation status in this offering.
      Please input a different email address.
    </SectionNotice>
  {/if}
  <Button
    class="w-full !mt-4"
    label="Edit"
    data-testid="edit-email-button"
    on:click={updateExternalVerifierData}
    disabled={isButtonDisabled}
  />
</div>
