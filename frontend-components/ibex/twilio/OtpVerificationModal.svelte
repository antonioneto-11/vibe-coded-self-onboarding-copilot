<script lang="ts">
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import {
    createOtpVerification,
    checkOtpVerification,
  } from 'Utility/ibex/twilio/otpVerification';
  import {alerts} from 'Store/globalStore';
  import Tooltip from 'Components/Engage/Tooltip.svelte';
  import {createEventDispatcher} from 'svelte';
  import {formatNational} from 'Utility/formatters/phone';

  const dispatch = createEventDispatcher<{
    closeVerification: {success: boolean};
  }>();

  export let subscriptionId: number;
  export let phoneNumber: string;
  export let isOpened: boolean;

  const steps = ['create', 'check'];

  let channel: string = 'sms';
  let loading: boolean = false;
  let stepNumber: number = 0;

  let otpCode: string;
  let otpCodeInvalid: boolean = false;

  $: step = steps[stepNumber];
  $: submitText = step === 'check' ? 'Submit' : 'Send verification code';
  $: secondaryText = step === 'check' ? 'Back' : 'Cancel';
  $: formattedPhone = formatNational(phoneNumber, {nationalPrefix: true});

  const handleSubmit = (e: Event) => {
    if (e) e.preventDefault();
    loading = true;

    if (step === 'create') {
      createTwilioVerification();
    } else {
      checkTwilioVerification();
    }
  };

  const createTwilioVerification = async () => {
    try {
      const data = await createOtpVerification(subscriptionId, channel);

      if (data.success) {
        if (stepNumber === 0) stepNumber += 1;
      }

      loading = false;
    } catch (error) {
      handleError(error);
    }
  };

  const checkTwilioVerification = async () => {
    try {
      const data = await checkOtpVerification(subscriptionId, otpCode);

      if (!data.success) {
        otpCodeInvalid = true;
        loading = false;
      } else {
        closeModal(true);
      }
    } catch (error) {
      handleError(error);
    }
  };

  const handleError = (error: Error) => {
    closeModal(false);
    alerts.add('danger', error.message, true, true);
  };

  const sendAsCall = () => {
    loading = true;
    channel = 'call';

    createTwilioVerification();
  };

  const resend = () => {
    loading = true;
    createTwilioVerification();
  };

  const goBack = () => {
    if (step === 'create') {
      closeModal(false);
    } else {
      stepNumber -= 1;
    }
  };

  const closeModal = (success: boolean = false) => {
    loading = false;
    dispatch('closeVerification', {success});
  };
</script>

<div class="otp-verification-modal">
  <Modal
    isOpen={isOpened}
    centered={true}
    close={closeModal}
    showHeader={false}
  >
    <div
      data-testid="otp-verification-container"
      class="otp-verification-container"
      slot="content"
    >
      <h3 class="otp-header">Verify your phone number</h3>
      {#if step === 'create'}
        <p>
          To protect the security of your account, please verify your phone
          number before connecting a bank account.
        </p>
      {:else}
        <p>
          Please enter the verification code sent to
          <span class="no-wrap">{formattedPhone}</span>. Didn't receive the
          verification code?
          <a data-testid="resend-code" on:click={resend} href={'#'}>Resend</a>
        </p>
        <p />{/if}
      <form id="otp-verification-form" on:submit={handleSubmit}>
        {#if step === 'create'}
          <fieldset>
            <legend>How can we reach you?</legend>
            <label for="sms-verification">
              <input
                data-testid="sms-verification-input"
                type="radio"
                id="sms-verification"
                bind:group={channel}
                name="channel"
                value={'sms'}
              />
              {`Text ${formattedPhone}`}
            </label>

            <label for="call-verification">
              <input
                data-testid="call-verification-input"
                type="radio"
                id="call-verification"
                bind:group={channel}
                name="channel"
                value={'call'}
              />
              {`Call ${formattedPhone}`}
            </label>
          </fieldset>
        {:else}
          <div class="verification-code-container">
            <input
              bind:value={otpCode}
              name="verification-code"
              aria-label="Verification Code"
              class="form-control"
              class:invalid={otpCodeInvalid}
              placeholder="6-digit verification code"
              type="text"
              data-testid="verification-code-input"
              autocomplete="off"
              on:input={() => (otpCodeInvalid = false)}
            />
            <Tooltip tooltipText={'Verification code is incorrect'}>
              <i
                class="fa-fw fa-md fas fa-times-circle invalid-icon"
                data-testid="invalid-code-icon"
              />
            </Tooltip>
          </div>
          {#if channel === 'sms'}
            <p class="sub-text">
              Trouble getting text messages?
              <a data-testid="call-instead" on:click={sendAsCall} href={'#'}
                >Call me instead</a
              >
            </p>
          {/if}
        {/if}
      </form>
      <button
        class="btn btn-primary"
        data-testid="otp-verification-submit"
        form="otp-verification-form"
        type="submit"
        disabled={loading}
      >
        {#if loading}
          <span
            class="spinner-border spinner-border-sm"
            role="status"
            aria-hidden="true"
          />
        {/if}
        {submitText}
      </button>
      <button
        data-testid="otp-verification-cancel"
        on:click={goBack}
        class="btn btn-outline-secondary">{secondaryText}</button
      >
    </div>
  </Modal>
</div>

<style type="text/postcss">
  .otp-verification-modal :global(.modal-dialog) {
    max-width: 19.5rem;
  }

  .otp-verification-container {
    text-align: left;
    font-size: 0.875rem;

    & .otp-header {
      margin-bottom: 1rem;
      font-size: 1.125rem;
      font-weight: 600;
    }

    & p {
      font-size: 0.875rem;
    }

    & label {
      display: block;
      font-weight: 500;
    }

    & legend {
      font-size: 0.875rem;
    }

    & .btn {
      width: 100%;
      margin-bottom: 0.5rem;
      display: flex;
      align-items: center;
      justify-content: center;

      &.btn-outline-secondary {
        border-color: #d9d9d9;
        background: #ffffff;
        color: #262626;

        &:hover {
          color: #58ada6;
        }

        &:active {
          color: #257a73;
        }
      }
    }

    & .spinner-border {
      font-size: 0.875rem;
      margin-right: 0.25rem;
    }

    & form {
      margin-bottom: 1rem;
    }

    & .no-wrap {
      white-space: nowrap;
    }

    & .sub-text {
      font-size: 0.75rem;
      margin-top: 0.25rem;
      color: #8c8c8c;
    }

    & .verification-code-container {
      & :global(.custom-tooltip) {
        display: none;
      }

      & input.invalid {
        border-color: #de5a54;

        & + :global(.custom-tooltip) {
          float: right;
          margin-right: 6px;
          margin-top: -1.6rem;
          display: inline-block;
        }
      }

      & .invalid-icon {
        z-index: 2;
        color: #de5a54;
        display: block;
      }
    }

    & input[type='radio'] {
      -webkit-appearance: none;
      width: 1rem;
      height: 1rem;
      border: 1px solid #d9d9d9;
      border-radius: 50%;
      outline: none;
      margin-right: 0.3rem;
      vertical-align: middle;

      &:checked {
        border-color: #2e9990;
      }

      &:hover {
        box-shadow: 0 0 5px 0px #d9d9d9 inset;
      }

      &:before {
        content: '';
        display: block;
        width: 0.5rem;
        height: 0.5rem;
        border-radius: 50%;
        margin-left: calc(50% - 0.5rem / 2);
        margin-top: calc(50% - 0.5rem / 2);
      }

      &:checked:before {
        background: #2e9990;
      }
    }
  }
</style>
