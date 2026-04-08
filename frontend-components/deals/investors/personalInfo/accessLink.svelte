<script lang="ts">
  import Form from 'Components/Common/FormManager/Form.svelte';
  import TextArea from 'Components/Common/FormManager/TextArea.svelte';
  import Input from 'Components/Common/FormManager/Input.svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import Button from 'Components/shared/Button/Button.svelte';
  import {ButtonColorScheme, ButtonVariant} from 'Types/shared/Button';
  import {sendAccessLink} from 'Utility/deals/investors/accessLink';
  import * as yup from 'yup';

  export let investorId: number = 0;
  export let emailAddress: string = '';
  export let accessLink: string = '';

  let emailContent: string = `Hello [investor_name],\n\nUse the following link to access your investment in [company_name].\n\n${accessLink}`;

  let showModal = false;

  const schema = yup.object().shape({
    email: yup.string().email().required(),
    content: yup.string().required(),
  });

  let isValid: boolean = false;

  const openModal = () => {
    showModal = true;
  };

  const closeModal = () => {
    showModal = false;
  };

  const handleSend = () => {
    sendAccessLink(investorId, emailAddress, emailContent);
    closeModal();
  };
</script>

<div>
  <dt>Access Link</dt>
  <dd>
    <Button on:click={openModal} data-testid="access-link-button">
      Send access link to investor
    </Button>
  </dd>
</div>

<Modal isOpen={showModal} close={closeModal} centered>
  <div slot="title" class="modal-title">Send access link to investor</div>
  <div slot="content">
    <Form {schema} bind:valid={isValid}>
      <Input name="email" label="Email address" bind:value={emailAddress} />
      <TextArea
        name="content"
        label="Email content"
        labelStyle="font-weight: 500; font-size: 0.875rem; line-height: 1.25rem; color: #344054;"
        bind:value={emailContent}
        rows={7}
        isFocused={false}
        data-testid="agreement-change-request-modal-textarea"
      />
    </Form>
  </div>
  <div class="button-group" slot="footer">
    <Button
      colorScheme={ButtonColorScheme.GRAY}
      variant={ButtonVariant.OUTLINE}
      on:click={closeModal}
    >
      Close
    </Button>
    <Button on:click={handleSend} disabled={!isValid}>Send</Button>
  </div>
</Modal>

<style lang="scss">
  .modal-title {
    font-weight: 500;
    font-size: 1.125rem;
  }

  .button-group {
    display: flex;

    & > :global(*) + :global(*) {
      margin-left: 0.75rem;
    }
  }
</style>
