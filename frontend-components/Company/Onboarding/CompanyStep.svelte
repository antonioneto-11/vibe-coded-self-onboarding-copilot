<script lang="ts">
  import * as yup from 'yup';
  import type {SvelteComponentTyped} from 'svelte';
  import InfoCircle from 'Components/Common/icons/InfoCircle.svelte';
  import Building from 'Components/Common/icons/Building.svelte';
  import CustomTooltip from 'Components/Common/CustomTooltip.svelte';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import Input from 'Components/Common/FormManager/Input.svelte';
  import Button from 'Components/Common/Form/Button.svelte';
  import {ValidationMessage} from '@felte/reporter-svelte';
  import {sanitize} from 'Utility/commons/sanitize';
  import {getElementById} from 'Utility/document';
  import type {User} from 'Store/session/userStore';

  export let currentUser: User;

  let formEl: SvelteComponentTyped;
  let isValid: boolean = false;
  let companyName: string = '';
  let firstMount: boolean = true;
  const nameField = document.querySelector('#company_name') as HTMLInputElement;

  const validationSchema = yup.object({
    companyName: yup.string().required('Company name is a required field.'),
  });

  const onNextStep = () => {
    if (isValid) {
      const content: HTMLElement = document.querySelector('.content');
      const formHeader: HTMLElement = document.querySelector('.form-header');
      const loginStep: HTMLElement = document.querySelector('.login-step');
      window.history.replaceState(
        null,
        null,
        `?companyName=${sanitize(companyName)}`
      );

      formHeader.style.display = 'none';
      content.style.display = 'none';
      loginStep.style.display = 'block';

      if (currentUser) {
        const formNext = getElementById('company_form') as HTMLFormElement;
        formNext.submit();
      }
    }
  };

  $: if (nameField) nameField.value = companyName;
  $: if (firstMount && companyName) {
    firstMount = false;
  }
</script>

<div class="company-step">
  <div class="description">
    <p class="text">Begin by entering your legal company name.</p>
    <CustomTooltip position="right" lightTheme>
      <div slot="source">
        <InfoCircle />
      </div>
      <div slot="htmlMarkup">
        {'The legal company name is used for all invoicing, billing, and official filings within and outside of DealMaker.'}
      </div>
    </CustomTooltip>
  </div>
  <Form
    id="company-name"
    schema={validationSchema}
    bind:this={formEl}
    bind:valid={isValid}
  >
    <div
      class={`name-input-container ${
        !firstMount ? (isValid ? 'valid' : 'invalid') : ''
      }`}
    >
      <Building />
      <Input
        name="companyName"
        type="text"
        bind:value={companyName}
        placeholder="Legal Company Name"
      />
    </div>
    <ValidationMessage for={'companyName'} let:messages={message}>
      {#if message}
        <div class="validation-message" data-testid="validation-message">
          {message}
        </div>
      {/if}
    </ValidationMessage>
    <Button
      id="next-button"
      type="button"
      class="btn btn-primary btn-block next-button"
      disabled={!isValid}
      on:click={onNextStep}
    >
      Next
    </Button>
  </Form>
</div>

<style lang="scss">
  .company-step {
    & :global(.next-button) {
      margin-top: 1rem;
    }
  }

  .description {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1rem;
  }

  .text {
    color: #595959;
    font-size: 1rem;
    font-style: normal;
    font-weight: 300;
    line-height: normal;
    letter-spacing: 0.04rem;
    margin-bottom: 0;
  }

  .name-input-container {
    position: relative;
    display: flex;
    align-items: center;
    border: 0.063rem solid #b6b2af;
    height: calc(1.5em + 1rem + 0.125rem);
    padding: 0.5rem 1rem;
    line-height: 1.5;
    border-radius: 0.3rem;
    width: 100%;
    color: #353331;
    margin-bottom: 0.5rem;
    font-size: 1rem;
    font-weight: 500;
    transition: border 0.3s ease;

    &.valid {
      border: 0.065rem solid #2e9990;
    }

    &.invalid {
      border: 0.065rem solid #cc5c33;
    }

    & :global(svg) {
      width: 1rem;
      height: 1rem;
    }

    & :global(.form-control) {
      background-color: inherit;
      border: 0 !important;
      margin-left: 0.4rem;
      transition: border 0.3s ease;
      height: calc(1.5em + 0.75rem + 0.125rem) !important;
      width: 100%;

      &:focus {
        outline: none;
      }
    }

    & :global(.form-group) {
      margin-bottom: 0 !important;
    }

    & :global(.input-icon) {
      cursor: pointer;
      margin-right: 0.313rem;
    }

    & :global(.error-message) {
      display: none;
    }
  }

  .validation-message {
    color: #cc5c33;
    margin-top: 0.25rem;
    font-size: 80%;
    width: 100%;
  }
</style>
