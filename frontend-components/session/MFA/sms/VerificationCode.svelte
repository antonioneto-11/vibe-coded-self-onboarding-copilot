<script lang="ts">
  import VerificationCodeInput from 'Components/session/MFA/VerificationCodeInput.svelte';
  import {
    onChangeStep,
    setupSmsChannel,
  } from 'Store/session/MFA/authenticationStore';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';
  import {slide} from 'svelte/transition';
  import {sineInOut} from 'svelte/easing';
  import Pencil from 'Components/Common/icons/Pencil.svelte';
  import {currentUser} from 'Store/engage/issuer/CompanyStore';
  import {alertStore} from 'Store/LocalAlertStore';

  export let displayPhoneValue: string = '';
  export let validVerifyCode: boolean = false;
  export let phoneNumber: string = '';

  let loading: boolean = false;

  const handleResendCode = async () => {
    loading = true;
    const validSetup = await setupSmsChannel($currentUser.id, phoneNumber);
    loading = false;

    if (validSetup) {
      alertStore.setAlert({
        type: 'success',
        message: 'Verification code was sent to your phone',
      });
    }
  };
</script>

<div transition:slide={{duration: 250, easing: sineInOut}}>
  <div
    class="phone-number-action design-system-font"
    data-testid="code-verification"
  >
    {displayPhoneValue}
    <div class="edit-container">
      Edit
      <div
        class="edit-button"
        data-testid="edit-button"
        use:accessibilityClick={() => onChangeStep('phone_number')}
      >
        <Pencil />
      </div>
    </div>
  </div>
  <div class="verification-code-container">
    <span class="form-label design-system-font"
      >Enter the verification code</span
    >
    <VerificationCodeInput bind:isValid={validVerifyCode} />
    <p class="subtitle text">Didn’t receive the message?</p>
    <button
      class="resend-button design-system-font"
      on:click={handleResendCode}
      class:is-loading={loading}
      disabled={loading}
      data-testId="resend-button"
    >
      {loading ? 'Sending code...' : 'Resend code'}
    </button>
  </div>
</div>

<style lang="scss">
  .design-system-font {
    font-family: 'Avenir Next';
  }

  .phone-number-action {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border: 1px solid #eaecf0;
    border-radius: 0.5rem;
    padding: 12px 12px 12px 1rem;
    margin-bottom: 1rem;
    font-size: 16px;
    line-height: 24px;
    color: #344054;
  }

  .edit-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    color: #475467;
    font-size: 12px;
    font-weight: 500;
    line-height: 18px;
  }

  .edit-button {
    border: none;
    border-radius: 0.5rem;
    padding: 6px;
    transition: 0.3s all ease-in-out;
    cursor: pointer;
    margin-left: 0.5rem;

    &:hover {
      background-color: #f2f4f7;
    }
  }

  .verification-code-container {
    & :global(.input-container) {
      margin-bottom: 0 !important;
    }
  }

  .resend-button {
    font-size: 14px;
    line-height: 20px;
    font-weight: 600;
    color: #2e9990;
    background: transparent;
    border: none;
    padding: 0;
    outline: none;

    &:hover {
      text-decoration: underline;
    }

    &.is-loading {
      color: #7fbdb7;
    }
  }
</style>
