<script lang="ts">
  import {Icon} from 'Catalyst/components/Icon';
  import Editor from 'Components/Common/TextEditor/Editor.svelte';
  import {debounce} from 'Utility/companies/communications/communicationsUtility';
  import {invitationEmailStore} from 'Store/engage/issuer/Member/InvitationEmailStore';
  import HelpCircle from 'Components/Common/icons/HelpCircle.svelte';
  import {
    toolbarOptions,
    createUpdate,
  } from 'Utility/companies/members/invitationEmailUtility';

  export let openCustomEmailEditor: boolean = false;
  export let editorOnly: boolean = false;
  export let compact: boolean = false;

  let content: string = '';
  let isBlank: boolean;

  const handleOpen = () => {
    openCustomEmailEditor = !openCustomEmailEditor;
  };

  const handleUpdate = (content: string) => {
    const body = isBlank ? '' : content;

    createUpdate(body);
  };
</script>

{#if !editorOnly}
  <button class="trigger" type="button" on:click={() => handleOpen()}>
    <span>Edit email invitation</span>
    <Icon name="keyboard_arrow_down" />
  </button>
{/if}

{#if openCustomEmailEditor}
  <div
    class="custom-email-editor"
    class:compact
    data-testid="custom-email-editor"
  >
    <div class="custom-email-editor-body">
      <div class="title">Email Subject</div>
      <div class="custom-email-editor-body-input">
        <input
          type="text"
          class="form-control"
          placeholder="Email Subject"
          bind:value={$invitationEmailStore.subject}
          maxlength="250"
        />
      </div>
      <div class="sub-title">
        Recipients will see this subject in their email inboxes
      </div>
      <div class="title">Email Content</div>
      <div class="custom-email-editor-body-input">
        <Editor
          update={debounce(() => handleUpdate(content), 50)}
          id="company_communication"
          placeholder="Enter the email content here."
          bind:content
          bind:isBlank
          initial={$invitationEmailStore.body}
          {toolbarOptions}
        />
      </div>
      <div class="editor-footer">
        <div class="sub-title">
          <HelpCircle /> To include member name in the email, type “[member_name]”
        </div>
        <div class="sub-title">{content.length}/5000</div>
      </div>
    </div>
  </div>
{/if}

<style lang="postcss">
  .trigger {
    color: #475467;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.42857;
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding-top: 0.75rem;
    border-top: 1px solid #eaecf0;

    &:focus {
      outline: 0;
    }
  }

  .custom-email-editor {
    border-top: 1px solid #e5e5e5;
    margin-left: -1rem;
    margin-right: -1rem;
    margin-top: 1rem;
    padding: 0 1rem;

    &.compact {
      border-top: none;
      padding: 0;
      margin-top: 0;
    }
  }
  .custom-email-dropdown {
    display: flex;
    align-items: center;
    justify-content: center;
    text-transform: capitalize;
  }
  .custom-email-editor-body {
    font-weight: 500;
    font-size: 0.75rem;
    line-height: 1.25rem;
    margin: 1rem;

    & .title {
      color: #344054;
      margin-bottom: 0.5rem;
    }

    & .sub-title {
      color: #667085;
      padding-bottom: 1rem;
    }

    & .editor-footer {
      display: flex;
      justify-content: space-between;
    }
  }
</style>
