<script lang="ts">
  import Form from 'Components/Common/Form/Form.svelte';
  import FileInput from 'Components/Common/Form/FileInput/FileInput.svelte';
  import ToggleSwitch from 'Components/Common/ToggleSwitch.svelte';
  import {bulkUploadStore} from 'Store/engage/issuer/ShareholdersStore';
  import InvitationEmail from 'Components/Company/Members/AddMember/InvitationEmail.svelte';
  import {invitationEmailStore} from 'Store/engage/issuer/Member/InvitationEmailStore';
  import {alerts} from 'Store/globalStore';
  import ButtonSpinner from 'Components/Common/Form/ButtonSpinner.svelte';
  import {createEventDispatcher, onMount} from 'svelte';
  import {currentCompany} from 'Store/companiesStore';

  export let toggleModal: Function;
  export let openPreview: boolean = false;

  const formData: FormData = new FormData();
  const dispatchEvent = createEventDispatcher();

  let notification: boolean = true;
  let isOffsiteShareholder: boolean = false;
  let disabled: boolean = false;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let results: any[] = [];

  const togglePreview = (): void => {
    openPreview = !openPreview;
  };

  const objectToFormData = (data: object): void => {
    for (const key in data) {
      formData.append(key, data[key]);
    }
    formData.append('subject', $invitationEmailStore.subject);
    formData.append('email_content', $invitationEmailStore.body);
  };

  const onSubmitShViaCSV = async (event: CustomEvent): Promise<void> => {
    disabled = true;
    objectToFormData(event.detail.data);

    try {
      results = await bulkUploadStore.uploadFile(formData);

      dispatchEvent('close', {results});
    } catch (error) {
      toggleModal(false);

      const computedError =
        error.message || 'Something went wrong importing members';

      alerts.add('danger', computedError);
    }
  };

  onMount(() => {
    invitationEmailStore.getTemplateEmail($currentCompany.id);
  });
</script>

<div class="csvsh-content" data-testid="invite-via-CSV">
  <Form on:submit={onSubmitShViaCSV}>
    <p>
      Fill <strong
        ><a href={bulkUploadStore.templateUrl()}>this template</a></strong
      > with the member's information. Once the template is filled in, attach it below
      and submit the form.
    </p>
    <FileInput accept=".csv" name="csv" label="Contacts" required />
    <ToggleSwitch
      name="bulk_offsite_shareholder"
      label="Mark as Off-Platform Investors"
      tooltipInfo="Select this for an investor whose investment was made in a previous round (completed offline, or on a platform other than DealMaker.tech)"
      bind:checked={isOffsiteShareholder}
    />
    <ToggleSwitch
      name="notification"
      label="Send Email Notification"
      bind:checked={notification}
    />
    <div>
      <InvitationEmail />
    </div>
    <div class="modal-footer-sh">
      <button
        type="button"
        class="btn btn-link btn-outline-primary"
        data-testid="cancel-button"
        {disabled}
        on:click={() => toggleModal(false)}>Cancel</button
      >
      <button
        type="button"
        class="btn btn-link btn-outline-primary mx-2"
        data-testid="preview-button"
        {disabled}
        on:click={() => togglePreview()}>Preview</button
      >
      {#if disabled}
        <button
          type="submit"
          class="btn btn-primary"
          disabled
          data-testid="loading-invite-button"
        >
          <ButtonSpinner />
          Invite
        </button>
      {:else}
        <button
          type="submit"
          class="btn btn-primary"
          data-testid="csv-invite-button"
        >
          <i class="fal fa-fw fa-user-plus" />
          Invite
        </button>
      {/if}
    </div>
  </Form>
</div>

<style>
  .modal-footer-sh {
    display: flex;
    justify-content: end;
    background-color: #fff;
  }
</style>
