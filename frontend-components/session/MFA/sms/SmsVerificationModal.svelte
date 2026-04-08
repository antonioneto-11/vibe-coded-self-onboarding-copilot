<script lang="ts">
  import VerificationCode from 'Components/session/MFA/sms/VerificationCode.svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import Button from 'Components/Common/Form/Button.svelte';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import PhoneNumber from 'Components/Common/FormManager/PhoneNumber.svelte';
  import {isValidPhoneNumber} from 'libphonenumber-js/max';
  import {phoneValidationSchema} from 'Store/session/MFA/setupStore';
  import {
    smsVerificationStore,
    onChangeStep,
    setupSmsChannel,
    verifySmsChannel,
    verificationCode,
  } from 'Store/session/MFA/authenticationStore';
  import {currentUser} from 'Store/engage/issuer/CompanyStore';
  import LocalAlert from 'Components/Common/LocalAlert.svelte';
  import {alerts} from 'Store/globalStore';
  import {alertStore} from 'Store/LocalAlertStore';

  export let isOpen: boolean = false;
  export let validVerifyCode: boolean = false;

  let phoneNumber: string;
  let validPhone: boolean = false;
  let displayPhoneValue: string = '';
  let enableSendCodeButton: boolean;
  let loading: boolean = false;

  const toggleModal = (state: boolean): void => {
    isOpen = state;
    if (!isOpen) {
      onChangeStep('phone_number');
      phoneNumber = '';
      enableSendCodeButton = false;
      alertStore.clear();
    }
  };

  const handleSubmitPhoneNumber = async () => {
    if (!validPhone) return;

    loading = true;
    // Send verification code to phone number
    const validSetup = await setupSmsChannel($currentUser.id, phoneNumber);
    loading = false;

    if (validSetup) {
      onChangeStep('verification_code');
    }
  };

  const handleVerifyCode = async () => {
    if (!validVerifyCode) return;

    loading = true;
    const verifiedPhone = await verifySmsChannel(
      $currentUser.id,
      phoneNumber,
      $verificationCode
    );
    loading = false;

    if (verifiedPhone) {
      toggleModal(false);
      alerts.add('success', 'SMS verification method was set successfully.');
    }
  };

  const handleInput = (event: CustomEvent) => {
    enableSendCodeButton = isValidPhoneNumber(event.detail.value);
  };
</script>

<div data-testId="verification-modal">
  <Button
    id="enable-sms-button"
    roundedStyle
    on:click={() => toggleModal(true)}
  >
    Enable
  </Button>
  <div class="container" data-testid="sms-verification-modal">
    <Modal
      {isOpen}
      centered
      newLayout
      hideAllDividers
      reduceSpace
      close={() => toggleModal(false)}
    >
      <div slot="title" class="bold">
        <h5 class="modal-title" data-testid="modal-title">SMS verification</h5>
        <p class="subtitle" data-testid="modal-description">
          {#if $smsVerificationStore === 'phone_number'}
            {'To verify your phone number we’ll send you a unique code by text.'}
          {:else}
            {`We have sent a 6 digit code to your phone number ending in ${phoneNumber?.slice(
              -4
            )}. Please enter the verification code below`}
          {/if}
        </p>
      </div>
      <div slot="content" data-testid="modal-content">
        {#if $smsVerificationStore === 'phone_number'}
          <div class="phone-form-container">
            <Form
              id="phone-number-form"
              schema={phoneValidationSchema}
              bind:valid={validPhone}
              on:submit={handleSubmitPhoneNumber}
              class="phone-form"
            >
              <span class="form-label design-system-font"
                >Enter your phone number</span
              >
              <PhoneNumber
                name="phoneNumber"
                bind:value={phoneNumber}
                on:input={handleInput}
                bind:displayValue={displayPhoneValue}
                newLayout
              />
            </Form>
          </div>
        {/if}
        {#if $smsVerificationStore === 'verification_code' && displayPhoneValue}
          <VerificationCode
            bind:validVerifyCode
            {phoneNumber}
            {displayPhoneValue}
          />
        {/if}
        {#if $alertStore}
          <div class="alert-container">
            <LocalAlert />
          </div>
        {/if}
      </div>
      <div slot="footer" class="footer-button">
        <div class="w-100">
          <button
            class="btn btn-outline-primary modal-button"
            on:click={() => toggleModal(false)}
            data-testid="modal-cancel-button"
          >
            Cancel
          </button>
        </div>
        <div class="w-100">
          {#if $smsVerificationStore === 'phone_number'}
            <button
              form="phone-number-form"
              class="btn btn-primary btn-sm modal-button"
              data-testid="modal-submit-button"
              disabled={loading || !enableSendCodeButton}
            >
              {loading ? 'Setting up...' : 'Submit'}
            </button>
          {:else}
            <button
              class="btn btn-primary btn-sm modal-button"
              data-testid="verify-button"
              disabled={loading || !validVerifyCode}
              on:click={handleVerifyCode}
            >
              {loading ? 'Verifying...' : 'Verify'}
            </button>
          {/if}
        </div>
      </div>
    </Modal>
  </div>
</div>

<style lang="scss">
  .container {
    background-color: #fff;
  }

  .modal-title {
    color: #101828;
    font-size: 1.125rem;
    font-style: normal;
    font-weight: 500;
    line-height: 1.75rem;
  }

  .footer-button {
    width: 100%;
    display: flex;
    flex-direction: row;
    gap: 0.6rem;
  }

  .modal-button {
    width: 100%;
    font-size: 1rem;
    font-weight: 500;
    line-height: 1.5rem;
    padding: 0.625rem 1.125rem;
    justify-content: center;
    align-items: center;
    border-radius: 1.75rem;
    box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
  }

  .phone-form-container {
    margin-bottom: 2rem;

    & :global(.phone-input) {
      margin-top: 0.5rem;
    }
  }

  .alert-container {
    padding: 0 0.5rem 1rem 0.5rem;
  }
</style>
