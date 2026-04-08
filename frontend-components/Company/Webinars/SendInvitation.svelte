<script lang="ts">
  import Editor from 'Components/Common/HtmlEditor/Editor.svelte';
  import {currentCompany, currentUserId} from 'Store/companiesStore';
  import {EditorTypes} from 'Utility/htmlEditor/editor';
  import Form from 'Components/Common/Form/Form.svelte';
  import Select from 'Components/Common/FormManager/Select.svelte';
  import InputWithEmojis from 'Components/Common/Form/InputWithEmojis.svelte';
  import Tooltip from 'Components/Engage/Tooltip.svelte';
  import FloatingFormActions from 'Catalyst/components/FloatingFormActions/FloatingFormActions.svelte';
  import {onMount} from 'svelte';
  import {
    listWebinars,
    sendWebinarInvitation,
  } from 'Utility/companies/webinars/listWebinars';
  import {
    webinarSessionList,
    type WebinarSession,
    type Webinar,
  } from 'Store/webinarStore';
  import {alertStore} from 'Store/LocalAlertStore';
  import LocalAlert from 'Components/Common/LocalAlert.svelte';
  import Spinner from 'Components/Common/Spinner.svelte';
  import ConfirmationModal from 'Components/Common/Modal/Modal.svelte';
  import Checkbox from 'Components/Common/Form/Checkbox.svelte';
  import Button from 'Components/Common/Form/Button.svelte';
  import {defaultContent} from 'Components/Company/Webinars/basicTemplate';

  export let showModal = false;

  let sessions: WebinarSession[];
  let webinars: Webinar;

  let userId = $currentUserId;
  let content = defaultContent;
  let webinarSelected = null;
  let webinarIndex = 0;
  let subject = 'Meet [company_name] CEO In Real-Time!';
  let title = '';
  const companyId = $currentCompany.id;
  let audienceTooltipText = '';
  let eventTooltipText = '';
  let empty = true;
  let loading = false;
  let showConfirmationModal = false;
  let oneDayReminder = false;
  let fifteenMinutesReminder = false;
  let sendingEmail = false;

  const sendInvitation = async () => {
    sendingEmail = true;
    const response = await sendWebinarInvitation({
      webinarId: webinarSelected,
      subject,
      oneDayReminder,
      fifteenMinutesReminder,
      content,
    });

    if (response === true) {
      alertStore.setAlert({
        type: 'success',
        message: 'Invitation sent successfully',
      });
      showModal = false;
    } else {
      alertStore.setAlert({
        type: 'warning',
        message: 'Error sending invitation',
      });
      sendingEmail = false;
    }
  };

  const dispatchOnSubmit = () => {
    alertStore.clear();
    if (validateFields()) {
      showConfirmationModal = true;
    }
  };

  $: {
    if (sessions && sessions.length > 0) {
      webinarIndex = sessions.findIndex(w => w.id === webinarSelected);
    }
  }

  const validateFields = () => {
    const validations = [
      {condition: !webinarSelected, message: 'Please select a session'},
      {condition: !subject, message: 'Please enter a subject'},
      {condition: empty, message: 'Please enter a message'},
    ];

    for (const {condition, message} of validations) {
      if (condition) {
        alertStore.setAlert({
          type: 'danger',
          message,
        });
        return false;
      }
    }

    return true;
  };

  onMount(async () => {
    loading = true;
    alertStore.clear();
    await listWebinars();
    sessions = $webinarSessionList.sessions;
    webinars = $webinarSessionList.webinar;
    title = webinars.title;
    audienceTooltipText = `Shareholders (${$webinarSessionList.audience.shareholders}) and Followers (${$webinarSessionList.audience.followers}) This is based on the number of members defined in the Tab visibility section described in company settings for the news feed section`;
    eventTooltipText = `Title: ${webinars.title} Description: ${webinars.description} Event Date: ${sessions[webinarIndex]?.estimatedStartedAt}`;
    loading = false;
  });

  $: enableSubmit = !webinarSelected || !subject || empty;
</script>

{#if loading}
  <div class="flex justify-center items-center h-96">
    <Spinner size="sm" />
  </div>
{:else}
  <Form on:submit={dispatchOnSubmit}>
    <div class="m-4">
      <LocalAlert />
      <div>
        <div class="my-4 border p-4 rounded-2xl">
          <span class="font-bold">Webinar event selected:</span>
          {title}
          <Tooltip tooltipText={eventTooltipText}>
            <i class="fal fa-fw fa-info-circle" data-testid="disclaimer-icon" />
          </Tooltip>
          <br />
          <span class="font-bold"> Target Audience:</span> Shareholders ({$webinarSessionList
            ?.audience?.shareholders}) and Followers ({$webinarSessionList
            ?.audience?.followers})
          <Tooltip tooltipText={audienceTooltipText}>
            <i class="fal fa-fw fa-info-circle" data-testid="disclaimer-icon" />
          </Tooltip>
        </div>
        <div>
          <span class="font-bold">Select Session:</span>
          <Select
            name="webinar"
            defaultFirst
            placeholder="Select Session"
            items={sessions}
            labelField="estimatedStartedAt"
            valueField="id"
            bind:value={webinarSelected}
          />
        </div>
      </div>
      <div class="content">
        <InputWithEmojis
          name="subject"
          label="Subject"
          placeholder="Subject"
          bind:value={subject}
          maxLength={254}
        />
        <Editor
          name="webinars-invitation-editor"
          bind:userId
          uid={`company-${companyId}`}
          bind:content
          editorType={EditorTypes.EMAIL}
          bind:isEmpty={empty}
        />
        <FloatingFormActions
          class="fixed bottom-10"
          primaryLabel="Send Reminder"
          on:primary-action={dispatchOnSubmit}
          disabled={enableSubmit}
        />
      </div>
    </div>
  </Form>

  <ConfirmationModal
    isOpen={showConfirmationModal}
    close={() => {
      showConfirmationModal = false;
    }}
    centered
    newLayout
    mediumContent
    id="inviteModal"
  >
    <div slot="title">
      <span class="share-modal-title">Send Webinar Invitation</span>
    </div>
    <div slot="content">
      <span class="share-modal-description"
        >Are you sure you want to send the invitation?</span
      >
      <div class="mt-4 border p-4 rounded-2xl">
        <span class="font-bold mb-4">Extra Reminders:</span>
        <div class="mt-4">
          <Checkbox
            name="one-day-reminder"
            label="1 day before"
            bind:isChecked={oneDayReminder}
          />
          <Checkbox
            name="fifteen-minutes-reminder"
            label="15 minutes before"
            bind:isChecked={fifteenMinutesReminder}
          />
        </div>
      </div>
    </div>
    <div slot="footer" class="footer-container">
      <div class="share-footer">
        <Button
          class="btn btn-primary submit-button"
          disabled={enableSubmit}
          id="send"
          data-testid="button-send"
          on:click={async () => {
            showConfirmationModal = false;
            await sendInvitation();
          }}
          isLoading={sendingEmail}
        >
          Send Invitation
        </Button>
      </div>
    </div>
  </ConfirmationModal>
{/if}

<style lang="postcss">
  .footer-container {
    display: flex;
    justify-content: center;
    width: 100%;
  }

  .share-modal-title {
    padding-top: 1.25rem;
    color: #101828;
    font-size: 1.125rem;
    font-weight: 500;
  }

  .share-modal-description {
    color: #667085;
    font-size: 0.875rem;
    font-style: normal;
    font-weight: 400;
  }

  .share-footer {
    display: flex;
    align-items: center;
    justify-content: end;
    width: 100%;

    &.send-notification {
      justify-content: space-between;
    }
  }
</style>
