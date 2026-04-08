<script lang="ts">
  import {
    aiApprovalStates,
    accreditationDetails,
    rejectEmail,
  } from 'Store/deals/investors/ai/InvestmentApprovalStore';
  import {
    startEditing,
    saveEdit,
    cancelEdit,
    sendEmail,
  } from 'Utility/investors/ai/investmentApproval';
  import Card from 'Catalyst/components/Card/Card.svelte';
  import Accordion from 'Components/Common/Accordion/Accordion.svelte';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import TextEditor from 'Components/Common/TextEditor/Editor.svelte';
  import type {ToolbarOptions} from 'Utility/editor/editor';

  export let investor_id: string;
  export let deal_id: string;

  const toolbarOptions: ToolbarOptions = [
    [{size: []}],
    [{header: '1'}, {header: '2'}, 'link'],
    [{list: 'ordered'}, {list: 'bullet'}],
  ];
</script>

<div id="separator" class="h-px bg-gray-200 my-4" />
<Accordion>
  <span slot="header">Suggested solution</span>
  <span slot="content">
    <Card class="p-4">
      {#if !$aiApprovalStates.isEditingEmail}
        <span class="text-sm text-gray-500 mb-4">
          <div class="flex justify-between items-center mb-2">
            <strong>Email subject:</strong>
            <Button
              on:click={() => startEditing()}
              size="sm"
              data-testid="edit-button"
            >
              <Icon name="edit" size="16dp" class="mr-1" />
              Edit
            </Button>
          </div>
          <div
            class="bg-gray-50 p-2 rounded-md text-sm text-left"
            data-testid="email-subject"
          >
            {$accreditationDetails.email_subject}
          </div>
          <br />
          <strong>Email body:</strong>
          <div
            class="bg-gray-50 p-2 rounded-md text-sm text-left mt-2"
            data-testid="email-body"
          >
            {@html $accreditationDetails.email_body}
          </div>
        </span>
      {:else}
        <span class="text-sm text-gray-500 mb-4">
          <strong>Email subject:</strong>
          <textarea
            bind:value={$rejectEmail.subject}
            class="w-full bg-gray-50 p-2 rounded-md text-sm text-left border border-gray-300 mt-1"
            rows="2"
            data-testid="edit-subject"
          />
          <br />
          <strong>Email body:</strong>
          <TextEditor
            bind:content={$rejectEmail.body}
            initial={$rejectEmail.body}
            {toolbarOptions}
            id="email-body"
          />
          <div class="flex gap-2 mt-4">
            <Button
              on:click={() => saveEdit()}
              size="sm"
              data-testid="edit-save-button"
            >
              <Icon name="save" size="16dp" class="mr-1" />
              Save
            </Button>
            <Button
              on:click={() => cancelEdit()}
              size="sm"
              data-testid="edit-cancel-button"
            >
              <Icon name="close" size="16dp" class="mr-1" />
              Cancel
            </Button>
          </div>
        </span>
      {/if}
      <Button
        on:click={() => sendEmail(deal_id, investor_id)}
        class="mt-4"
        data-testid="send-email-button"
      >
        <Icon name="mail" size="24dp" class="mr-2" />
        Send email
      </Button>
    </Card>
  </span>
</Accordion>
