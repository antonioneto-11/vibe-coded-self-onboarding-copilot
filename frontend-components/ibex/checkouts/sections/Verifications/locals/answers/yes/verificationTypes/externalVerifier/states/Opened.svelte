<script lang="ts">
  import {updateVerificationStagesData} from 'Store/ibex/checkouts/sections/verificationsStore';
  import {isAcknowledged} from 'Store/ibex/checkouts/sections/verificationsStore';
  import {VerificationMethod} from 'Types/deals/investors/verification506cRequests';
  import {Button} from 'Catalyst/components/Button';
  import {SectionNotice} from 'Catalyst/components/SectionNotice';
  import {TextInput} from 'Catalyst/components/TextInput';
  import AcknowledgementRequiredCheckBox from 'Components/ibex/checkouts/sections/Verifications/locals/answers/yes/AcknowledgementRequiredCheckBox.svelte';
  import NewDocumentsRequestedNotice from '../../locals/NewDocumentsRequestedNotice.svelte';
  import {investor} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {externalVerifier} from 'Components/ibex/checkouts/sections/Verifications/locals/stores/isSectionFinished';

  let inputEmailValue = $externalVerifier?.email || '';
  let disableSendEmailButton = false;
  let emailError = false;

  $: emailError =
    inputEmailValue.trim() !== '' &&
    $investor?.user?.email &&
    inputEmailValue.trim().toLowerCase() ===
      $investor.user.email.trim().toLowerCase();

  export let onSubmit: () => void = () => {};

  const initiateExternalVerification = async (): Promise<void> => {
    disableSendEmailButton = true;

    await updateVerificationStagesData(VerificationMethod.EXTERNAL_VERIFIER, {
      externalVerifierEmail: inputEmailValue,
    });

    disableSendEmailButton = false;
    onSubmit();
  };

  const showNotice =
    $investor.verification_506c_request?.verification_method ===
    VerificationMethod.EXTERNAL_VERIFIER;
</script>

<div class="space-y-4 mt-3" data-testid="third-party-verification-opened">
  {#if showNotice}
    <NewDocumentsRequestedNotice />
  {/if}

  <div class="text-sm text-[var(--palettes-slate-900,_#60728E)]">
    Enter your third-party verifier's email address so we can send them a link.
  </div>
  <div class="text-sm text-[var(--palettes-slate-500,_#475467)]">
    Send a link to verify your accreditation.
  </div>
  <TextInput
    id="verification"
    class="!mt-1"
    placeholder="Send a link to your CPA/Lawyer/Broker/investment advisor"
    bind:value={inputEmailValue}
  />
  {#if emailError}
    <SectionNotice class="!mt-2" semantic="error">
      Investors cannot verify their own accreditation status in this offering.
      Please input a different email address.
    </SectionNotice>
  {/if}
  <SectionNotice class="!mt-4" semantic="neutral">
    Please make sure that the email address you are sending the link to is
    correct and be sure to let the recipient know.
  </SectionNotice>

  <AcknowledgementRequiredCheckBox />

  <Button
    data-testid="send-email-button"
    class="w-full !mt-4"
    label="Send Email"
    disabled={!$isAcknowledged || disableSendEmailButton || emailError}
    on:click={initiateExternalVerification}
  />
</div>
