<script lang="ts">
  import {Checkbox} from 'Catalyst/components/Checkbox';
  import {Icon} from 'Catalyst/components/Icon';
  import Form from 'Components/Common/Form/Form.svelte';
  import {alertStore} from 'Store/LocalAlertStore';
  import {currentCompany} from 'Store/companiesStore';
  import {invitationEmailStore} from 'Store/engage/issuer/Member/InvitationEmailStore';
  import {bulkUploadStore} from 'Store/engage/issuer/ShareholdersStore';
  import {currentCompanyId} from 'Store/ttw/campaignStore';
  import {createEventDispatcher, onMount} from 'svelte';
  import DragAndDropInput from './DragAndDropInput.svelte';
  import NewInvitationEmail from './NewInvitationEmail.svelte';

  const dispatchEvent = createEventDispatcher();
  const formData: FormData = new FormData();

  export let disabled = false;

  let notification = true;
  let isOffsiteShareholder = false;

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
    let results = [];

    try {
      results = await bulkUploadStore.uploadFile(formData);

      alertStore.setAlert({
        type: 'success',
        message: 'Your file has been uploaded successfully',
      });
    } catch (error) {
      const computedError =
        error.message || 'Something went wrong importing members';

      alertStore.setAlert({
        type: 'danger',
        message: computedError,
      });
    }

    dispatchEvent('close', {results});

    disabled = false;
  };

  onMount(() => {
    invitationEmailStore.getTemplateEmail(
      $currentCompany?.id || $currentCompanyId
    );
  });
</script>

<div class="csvsh-content" data-testid="new-member-via-csv-form">
  <Form id="NewMemberViaCSVForm" on:submit={onSubmitShViaCSV}>
    <div class="text-sm text-[#6b7280] mt-8 !mb-4">
      Upload your import data using the template provided.
    </div>
    <a
      class="px-5 py-3 rounded-lg border border-[#eaecf0] flex items-center justify-center gap-2 text-base font-medium text-[#394d6a]"
      href={bulkUploadStore.templateUrl()}
    >
      <Icon class="text-[#a8b3c3]" name="download" size="24dp" />
      <span>Download import template</span>
    </a>
    <DragAndDropInput accept=".csv" name="csv" required />
    <div class="space-y-2 !mb-2">
      <Checkbox
        label="Mark as historical shareholder"
        name="bulk_offsite_shareholder"
        bind:checked={isOffsiteShareholder}
      />
      <Checkbox
        label="Send email notification"
        name="notification"
        bind:checked={notification}
      />
    </div>
    <div>
      <NewInvitationEmail />
    </div>
  </Form>
</div>
