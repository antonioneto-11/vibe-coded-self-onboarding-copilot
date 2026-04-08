<script lang="ts">
  import VerificationCodeInput from 'Components/session/MFA/VerificationCodeInput.svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import Field from 'Components/ibex/checkouts/sections/Payment/Wire/Field.svelte';
  import Badge from 'Components/Common/Badge/Badge.svelte';
  import Counter1 from 'Components/Common/icons/Counter1.svelte';
  import Counter2 from 'Components/Common/icons/Counter2.svelte';
  import Counter3 from 'Components/Common/icons/Counter3.svelte';
  import Counter4 from 'Components/Common/icons/Counter4.svelte';
  import {
    authenticatorStore,
    verificationCode,
    createFactor,
  } from 'Store/session/MFA/authenticationStore';
  import {verifyFactor} from 'Store/session/MFA/authenticationStore';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';
  import {currentUser} from 'Store/engage/issuer/CompanyStore';
  import Button from 'Components/Common/Form/Button.svelte';
  import {useQr} from './use-qr';

  export let isOpen: boolean = false;

  let isValid: boolean = false;
  let showQrCode: boolean = true;
  let loading: boolean = false;

  const toggleModal = (state: boolean) => {
    isOpen = state;

    if (!isOpen) {
      verificationCode.set('');
    }
  };

  const setAuthenticatorApp = async (): Promise<void> => {
    loading = true;
    await createFactor($currentUser.id);
    loading = false;
    toggleModal(true);
  };

  const handleModalSubmit = async () => {
    loading = true;
    await verifyFactor($currentUser.id, $verificationCode);
    loading = false;
    toggleModal(false);
  };
</script>

<Button id="authenticator-app" roundedStyle on:click={setAuthenticatorApp}>
  {loading ? 'loading...' : 'Enable'}
</Button>
<div class="container" data-testid="authenticator-app-modal">
  <Modal
    centered
    newLayout
    hideAllDividers
    reduceSpace
    {isOpen}
    close={toggleModal}
  >
    <div slot="title" class="bold">
      <h5 class="modal-title" data-testid="modal-title">
        Set up two-factor authentication
      </h5>
      <p class="subtitle" data-testid="modal-description">
        Please scan this QR code with your Google Authenticator, Twilio Authy or
        Microsoft Authenticator and enter the verification code below.
      </p>
    </div>

    <div slot="content" data-testid="modal-content">
      <Badge
        text="Open your authenticator app"
        displayIcon="true"
        type="dark-gray"
      >
        <div slot="icon">
          <Counter1 />
        </div>
      </Badge>
      <Badge
        text="Add a new account to the authenticator app"
        displayIcon="true"
        type="dark-gray"
      >
        <div slot="icon">
          <Counter2 />
        </div>
      </Badge>
      <Badge
        text="Scan the QR code code or enter the code manually"
        displayIcon="true"
        type="dark-gray"
      >
        <div slot="icon">
          <Counter3 />
        </div>
      </Badge>
      {#if showQrCode}
        <div class="qr-code" data-testid="qr-code-element">
          <div
            use:useQr={$authenticatorStore.binding.uri}
            class="qr-code-element"
          ></div>
        </div>
      {:else}
        <div class="manual-code" data-testid="manual-code-component">
          <Field
            name="manual-code"
            value={$authenticatorStore.binding.secret}
            removeColor
            removeSpace
          />
        </div>
      {/if}

      <div class="manual-code-container">
        <p>
          {showQrCode
            ? 'Unable to scan the code?'
            : 'Want to scan Qr code instead?'}
        </p>
        <span
          class="manual-code-button"
          data-testid="manual-code-button"
          use:accessibilityClick={() => (showQrCode = !showQrCode)}
        >
          {showQrCode ? 'Enter the code manually' : 'Scan code'}
        </span>
      </div>
      <Badge
        text="Enter the verification code"
        displayIcon="true"
        type="dark-gray"
      >
        <div slot="icon">
          <Counter4 />
        </div>
      </Badge>
      <VerificationCodeInput bind:isValid />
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
        <button
          class="btn btn-primary btn-sm modal-button"
          data-testid="modal-submit-button"
          on:click={handleModalSubmit}
          disabled={!isValid || loading}
        >
          Set authenticator
        </button>
      </div>
    </div>
  </Modal>
</div>

<style lang="scss">
  .container {
    background-color: #fff;
  }

  .modal-title {
    color: #101828;
    font-size: 1.125rem;
  }
  .subtitle {
    color: #667085;
    font-size: 0.875rem;
    word-wrap: break-word;
    padding-bottom: 0.5rem;
    padding-top: 0.5rem;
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

  .qr-code {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 1rem 0rem;
    background-color: #fcfcfd;
  }

  .manual-code-container {
    display: flex;
    flex-direction: row;
    font-size: 0.75rem;
    font-style: normal;
    font-weight: 500;
    line-height: 1.125rem;
    gap: 0.4rem;
    color: #667085;
    padding-left: 0.5rem;
  }

  .manual-code {
    width: 100%;
    justify-content: center;
    align-items: center;
    padding: 3.375rem 1.25rem;
    background-color: #fcfcfd;
  }

  .manual-code-button {
    color: var(--primary);
    cursor: pointer;
  }

  .qr-code-element {
    height: 200px;
    width: 200px;
  }
</style>
