<script lang="ts">
  import {Checkbox} from 'Catalyst/components/Checkbox';
  import Form from 'Components/Common/Form/Form.svelte';
  import Input from 'Components/Common/Form/Input.svelte';
  import Select from 'Components/Common/Form/Select.svelte';
  import {currentCompany} from 'Store/companiesStore';
  import {invitationEmailStore} from 'Store/engage/issuer/Member/InvitationEmailStore';
  import {
    currentShareholderStore as currentShareholder,
    shareholdersStore,
  } from 'Store/engage/issuer/ShareholdersStore';
  import {currentCompanyId} from 'Store/ttw/campaignStore';
  import {createEventDispatcher, onMount} from 'svelte';
  import {
    SelectItems,
    labelByEntityType,
  } from 'Utility/checkoutFlow/contactInformation/selectEntity';
  import type {ValidationSchema} from 'Utility/validations/types';
  import NewInvitationEmail from './NewInvitationEmail.svelte';

  export let disabled = false;

  let checked: boolean = true;
  let formEl: Form;

  $: $currentShareholder.notification = checked;

  const dispatchEvent = createEventDispatcher();

  const handleSubmit = async (event: CustomEvent) => {
    if (event?.detail?.isValid) {
      disabled = true;

      await shareholdersStore.saveShareholder(
        $currentShareholder,
        $invitationEmailStore.subject,
        $invitationEmailStore.body
      );

      currentShareholder.resetShareholder();
      disabled = false;
      dispatchEvent('close');
    }
  };

  onMount(() => {
    invitationEmailStore.getTemplateEmail(
      $currentCompany?.id || $currentCompanyId
    );
    formEl.resetErrors();
  });

  const validationSchema: ValidationSchema = {
    name: 'required|label:[name]',
    last_name: 'optional|label:[last name]',
    email: 'required|email|label:[email]',
  };

  $: selectedLabel = $currentShareholder.profile_type
    ? labelByEntityType($currentShareholder.profile_type)
    : 'Select a profile type';

  const setProfileType = (e: CustomEvent): void => {
    $currentShareholder.profile_type = $currentShareholder.offsiteShareholder
      ? e.detail.value
      : null;
  };
</script>

<div class="mt-6" data-testid="new-single-shareholder-form">
  <Form
    id="NewSingleShareholderForm"
    {validationSchema}
    on:submit={handleSubmit}
    bind:this={formEl}
  >
    <div class="input-column">
      <Input
        name="name"
        type="text"
        label="First name"
        placeholder="First name"
        bind:value={$currentShareholder.first_name}
      />
    </div>
    <div class="input-column">
      <Input
        name="last_name"
        type="text"
        label="Last name"
        placeholder="Last name"
        bind:value={$currentShareholder.last_name}
      />
    </div>
    <div class="input-row">
      <div class="input-column">
        <Input
          name="email"
          type="text"
          label="Email"
          placeholder="email@website.com"
          bind:value={$currentShareholder.email}
        />
      </div>
    </div>
    {#if $currentShareholder.offsiteShareholder}
      <div class="dropdown">
        <label for="entityType">Select a profile type</label>
        <Select
          emitChange
          name="entityType"
          items={SelectItems}
          labelField="label"
          valueField="value"
          value={$currentShareholder.profile_type}
          {selectedLabel}
          placeholder="Select a profile type"
          newLayout
          on:change={e => setProfileType(e)}
        />
      </div>
    {/if}
    <div class="space-y-3 !mb-3">
      <Checkbox
        label="Mark as historical shareholder"
        name="is_external_shareholder"
        bind:checked={$currentShareholder.offsiteShareholder}
      />
      <Checkbox
        label="Send email notification"
        name="shareholder.notification"
        bind:checked
      />
    </div>
    <div>
      <NewInvitationEmail />
    </div>
  </Form>
</div>

<style lang="postcss">
  .dropdown {
    & :global(input) {
      border-top-right-radius: 0 !important;
      border-bottom-right-radius: 0 !important;
    }

    & :global(.append) {
      width: 3.25rem !important;
      height: 3.25rem !important;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }

  .input-row {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    width: 100%;
    gap: 2rem;
  }

  .input-column {
    display: flex;
    flex-direction: column;
    flex-basis: 100%;
    flex: 1;
  }

  :global(#NewSingleShareholderForm) {
    & :global(label) {
      color: #344054;
      font-size: 0.875rem;
      font-weight: 500;
      line-height: 1.4285714;
      margin-bottom: 0.25rem;
    }

    & :global(input):not([type='checkbox']),
    & :global(select) {
      border-radius: 4px;
      border: 1px solid #d0d5dd;
      background: #ffffff;
      box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
      font-size: 1rem;
      font-weight: 400;
      line-height: 1.25;
      padding: 0.875rem 0.625rem;
      height: 3.25rem;
    }

    & :global(::placeholder) {
      color: #60728e !important;
    }
  }
</style>
