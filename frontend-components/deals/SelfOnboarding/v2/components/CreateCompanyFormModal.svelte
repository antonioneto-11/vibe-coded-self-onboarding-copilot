<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import {companyValidationSchema} from 'Components/deals/SelfOnboarding/v2/validationSchemas';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import Input from 'Components/Common/FormManager/Input.svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import Button from 'Components/shared/Button/Button.svelte';
  import {ButtonColorScheme, ButtonVariant} from 'Types/shared/Button';
  import AddressInputs from 'Components/Common/Form/AddressInputs.svelte';
  import {
    companyStore,
    initialCompanyValues,
  } from 'Store/deals/setup/companyStore';
  import IndustrySelector from 'Components/deals/SelfOnboarding/v2/components/IndustrySelector.svelte';

  const dispatchEvent = createEventDispatcher();

  export let isOpen = false;

  let isValid = false;
</script>

<Modal centered close={() => dispatchEvent('close')} {isOpen}>
  <div slot="title" class="title">Create new company</div>
  <div slot="content">
    <Form
      schema={companyValidationSchema}
      dataStore={companyStore}
      initialValues={initialCompanyValues}
      on:submit={event => {
        dispatchEvent('submit', event.detail.data);
      }}
      bind:valid={isValid}
    >
      <div class="mb-2">
        <div class="label mb-2">Legal name of the issuer company</div>
        <Input
          placeholder="Company name"
          name="company.name"
          bind:value={$companyStore.company_name}
        />
      </div>
      <div class="mb-2">
        <div class="label mb-2">Company’s registered business address</div>
        <AddressInputs
          id="company."
          store={companyStore}
          newLayout
          formManager
        />
      </div>
      <div class="mb-2">
        <div class="label mb-2">Industry details</div>
        <IndustrySelector
          bind:values={$companyStore.industries}
          selectName="company.industries"
        />
      </div>
      <div class="button-group">
        <Button
          type="button"
          colorScheme={ButtonColorScheme.GRAY}
          variant={ButtonVariant.OUTLINE}
          on:click={() => dispatchEvent('close')}
          data-testid="cancel-btn"
        >
          Cancel
        </Button>
        <Button data-testid="create-company-btn">Create company</Button>
      </div>
    </Form>
  </div>
</Modal>

<style lang="scss">
  .title {
    color: #101828;
    font-size: 1.125rem;
    font-weight: 500;
    line-height: 1.5555555;
  }

  .label {
    color: #344054;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.4285714;
  }

  .button-group {
    display: flex;
    justify-content: flex-end;

    & > :global(*) + :global(*) {
      margin-left: 0.75rem;
    }
  }
</style>
