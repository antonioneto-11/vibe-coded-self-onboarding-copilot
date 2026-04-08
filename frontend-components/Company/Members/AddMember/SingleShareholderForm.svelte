<script lang="ts">
  import {onMount} from 'svelte';
  import Input from 'Components/Common/Form/Input.svelte';
  import ToggleSwitch from 'Components/Common/ToggleSwitch.svelte';
  import Form from 'Components/Common/Form/Form.svelte';
  import type {ValidationSchema} from 'Utility/validations/types';
  import {
    currentShareholderStore as currentShareholder,
    shareholdersStore,
  } from 'Store/engage/issuer/ShareholdersStore';
  import InvitationEmail from 'Components/Company/Members/AddMember/InvitationEmail.svelte';
  import {invitationEmailStore} from 'Store/engage/issuer/Member/InvitationEmailStore';
  import Select from 'Components/Common/Form/Select.svelte';
  import {
    SelectItems,
    labelByEntityType,
  } from 'Utility/checkoutFlow/contactInformation/selectEntity';
  import {currentCompany} from 'Store/companiesStore';

  export let toggleModal: Function;
  export let openPreview: boolean = false;

  let checked: boolean = true;
  let formEl;
  let disabled: boolean = false;

  const togglePreview = (): void => {
    openPreview = !openPreview;
  };

  $: $currentShareholder.notification = checked;

  const onSubmitSingleShareholder = async (event: CustomEvent) => {
    if (event?.detail?.isValid) {
      disabled = true;
      await shareholdersStore.saveShareholder(
        $currentShareholder,
        $invitationEmailStore.subject,
        $invitationEmailStore.body
      );
      currentShareholder.resetShareholder();
      disabled = false;
      toggleModal(false);
    }
  };

  onMount(() => {
    invitationEmailStore.getTemplateEmail($currentCompany.id);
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
    if ($currentShareholder.offsiteShareholder) {
      $currentShareholder.profile_type = e.detail.value;
    } else {
      $currentShareholder.profile_type = null;
    }
  };
</script>

<div class=" singleSH-container" data-testid="singleShareholder">
  <Form
    {validationSchema}
    on:submit={onSubmitSingleShareholder}
    bind:this={formEl}
  >
    <div class="input-row">
      <div class="input-column">
        <Input
          name="name"
          type="text"
          label="First Name or Corporation name"
          placeholder="First Name or Corporation name"
          bind:value={$currentShareholder.first_name}
        />
      </div>
      <div class="input-column">
        <Input
          name="last_name"
          type="text"
          label="Last Name"
          placeholder="Last Name"
          bind:value={$currentShareholder.last_name}
        />
      </div>
    </div>
    <div class="input-row">
      <div class="input-column">
        <Input
          name="email"
          type="text"
          label="Email Address"
          placeholder="person@example.com"
          bind:value={$currentShareholder.email}
        />
      </div>
    </div>
    {#if $currentShareholder.offsiteShareholder}
      <div data-testId="profile-type-dropdown">
        <div class="select-profile-type">
          <div class="m-0 font-weight-bold label">Select a profile type</div>
        </div>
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
    <ToggleSwitch
      name="is_external_shareholder"
      label="Mark as Off-Platform Investor"
      tooltipInfo="Select this for an investor whose investment was made in a previous round (completed offline, or on a platform other than DealMaker.tech)"
      bind:checked={$currentShareholder.offsiteShareholder}
    />
    <div>
      <ToggleSwitch
        name="shareholder.notification"
        label="Send Email Notification"
        bind:checked
      />
    </div>
    <div>
      <InvitationEmail />
    </div>
    <div class="modal-footer-sh">
      <button
        type="button"
        class="btn btn-link btn-outline-primary"
        on:click={() => toggleModal(false)}>Cancel</button
      >
      <button
        type="button"
        class="mx-2 btn btn-link btn-outline-primary"
        data-testid="preview-button"
        on:click={() => togglePreview()}>Preview</button
      >
      <button
        type="submit"
        class="btn btn-primary"
        data-testid="button-singleShareholderForm"
        {disabled}
      >
        <i class="fal fa-fw fa-user-plus" />
        Invite
      </button>
    </div>
  </Form>
</div>

<style lang="postcss">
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

  .modal-footer-sh {
    display: flex;
    justify-content: end;
    background-color: #fff;
  }
</style>
