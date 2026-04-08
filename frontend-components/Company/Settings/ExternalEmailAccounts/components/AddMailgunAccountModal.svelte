<script lang="ts">
  import type {SvelteComponentTyped} from 'svelte';
  import {createEventDispatcher} from 'svelte';
  import Form from 'Components/Common/Form/Form.svelte';
  import Input from 'Components/Common/Form/Input.svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import Button from 'Components/shared/Button/Button.svelte';
  import {ButtonColorScheme} from 'Types/shared/Button';
  import type {
    ValidationSchema,
    ValidationError,
  } from 'Utility/validations/types';
  import type {CreateExternalEmailAccountParams} from 'Store/companies/settings/externalEmailAccountsStore';

  const FORM_ID = Math.random().toString(36);

  export let isModalOpen: boolean = false;

  let formRef: SvelteComponentTyped;
  let isDisabled = false;

  const dispatch = createEventDispatcher<{
    add: CreateExternalEmailAccountParams;
  }>();

  const validationSchema: ValidationSchema = {
    domain: 'required|domain',
    api_key: 'required',
  };

  const close = () => {
    formRef.resetErrors();
    isDisabled = false;
    isModalOpen = false;
  };

  const handleSubmit = (event: {
    detail: {data: CreateExternalEmailAccountParams; isValid: boolean};
  }) => {
    const {data, isValid} = event.detail;

    isDisabled = !isValid;

    if (!isValid) return;

    close();
    dispatch('add', data);
  };

  const afterValidation = (errors: {[inputName: string]: ValidationError}) => {
    isDisabled =
      Boolean(errors?.domain?.error) || Boolean(errors?.api_key?.error);
  };
</script>

<Modal centered {close} isOpen={isModalOpen}>
  <div slot="title" class="modal-slot-title">Connect Mailgun Account</div>
  <div slot="content">
    <Form
      id={FORM_ID}
      bind:this={formRef}
      {validationSchema}
      {afterValidation}
      on:submit={handleSubmit}
    >
      <div class="form-content">
        <div class="field">
          <Input
            id="domain"
            class="input"
            label="Mailgun Domain"
            name="domain"
            placeholder="mail.yourdomain.com"
          />
          <div class="description">
            Enter your Mailgun sending domain (e.g., mail.yourdomain.com). This
            is the domain configured in your Mailgun account.
          </div>
        </div>
        <div class="field">
          <Input
            id="api_key"
            class="input"
            label="API Key"
            name="api_key"
            type="password"
            placeholder="Enter your Mailgun API key"
          />
          <div class="description">
            You can find your API key in your Mailgun dashboard under Settings
            &gt; API Keys. Use a domain-specific API key for better security.
          </div>
        </div>
      </div>
    </Form>
  </div>
  <div slot="footer" class="modal-slot-footer">
    <Button
      colorScheme={ButtonColorScheme.PRIMARY}
      disabled={isDisabled}
      form={FORM_ID}
      data-testid="connect-btn"
    >
      Connect
    </Button>
  </div>
</Modal>

<style>
  .modal-slot-title {
    color: #101828;
    font-size: 1.125rem;
    font-weight: 500;
    line-height: 1.5555555;
  }

  .form-content > * + * {
    margin-top: 0.75rem;
  }

  .field {
    display: flex;
    flex-direction: column;

    & :global(*) + :global(*) {
      margin-top: 0.375rem;
    }

    & > :global(div) {
      margin: 0;
      margin-bottom: 0.375rem;
    }

    & :global(label) {
      color: #344054;
      font-family: 'Inter', sans-serif;
      font-size: 0.875rem;
      font-weight: 500;
      line-height: 1.4285714;
      margin: 0;
    }

    & :global(input) {
      background: #ffffff;
      border-radius: 4px;
      border: 1px solid #d0d5dd;
      box-shadow: 0px 1px 2px rgba(16, 24, 40, 0.05);
      color: #667085;
      font-family: 'Inter', sans-serif;
      font-size: 1rem;
      line-height: 1.5;
      padding: 8px 12px;

      &::placeholder {
        color: #101828 !important;
        opacity: 0.8;
      }

      &:focus {
        border-color: #2e9990;
        box-shadow:
          inset 0 1px 0 rgb(255 255 255 / 15%),
          0 1px 1px rgb(0 0 0 / 8%),
          0 0 0 0.2rem rgb(73 177 170 / 50%);
        outline: none;
      }
    }
  }

  .description {
    color: #667085;
    font-size: 0.875rem;
    line-height: 1.4285714;
  }

  .modal-slot-footer > :global(*) + :global(*) {
    margin-left: 12px !important;
  }
</style>
