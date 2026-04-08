<script lang="ts">
  import {Modal} from 'Catalyst/components/Modal';
  import {TextInput} from 'Catalyst/components/TextInput';
  import {Button} from 'Catalyst/components/Button';
  import {sendTestEmail} from 'Utility/platformEmails/sendTestEmail';
  import {validateEmail} from 'Utility/validation';

  export let open: boolean;
  export let emailKind: string;
  export let emailTitle: string;
  export let dealId: number;

  let testEmailAddress: string = '';
  let sending: boolean = false;
  let error: string = '';

  const handleClose = (): void => {
    open = false;
    testEmailAddress = '';
    error = '';
  };

  const handleSend = async (): Promise<void> => {
    if (!testEmailAddress || !validateEmail(testEmailAddress)) {
      error = 'Please enter a valid email address';
      return;
    }

    sending = true;
    error = '';

    const success = await sendTestEmail(
      dealId,
      emailKind,
      testEmailAddress,
      emailTitle
    );
    sending = false;

    if (success) {
      handleClose();
    } else {
      error = 'Failed to send test email';
    }
  };
</script>

<Modal
  {open}
  on:close={handleClose}
  title="Send test for {emailTitle.toLowerCase()}"
  size="sm"
>
  <svelte:fragment slot="body">
    <div class="flex flex-col gap-4 p-6">
      <p class="text-sm text-[#475466]">
        Enter the email address where you want to receive the test email.
      </p>

      <TextInput
        label="Email address"
        placeholder="test@example.com"
        bind:value={testEmailAddress}
        invalid={!!error}
        data-testid="test-email-address-input"
      />
      {#if error}
        <p class="text-sm text-red-600 mt-1">{error}</p>
      {/if}
    </div>
  </svelte:fragment>
  <svelte:fragment slot="footer">
    <Button
      style="outlined"
      on:click={handleClose}
      disabled={sending}
      data-testid="cancel-test-email-button"
    >
      Cancel
    </Button>
    <Button
      on:click={handleSend}
      disabled={sending || !testEmailAddress}
      data-testid="send-test-email-button"
    >
      {sending ? 'Sending...' : 'Send test email'}
    </Button>
  </svelte:fragment>
</Modal>
