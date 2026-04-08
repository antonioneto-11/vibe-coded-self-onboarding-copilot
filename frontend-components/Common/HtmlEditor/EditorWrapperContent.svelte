<script lang="ts">
  import Editor from 'Components/Common/HtmlEditor/Editor.svelte';
  import {getCurrentUserId} from 'Utility/document';
  import InputWithEmojis from 'Components/Common/Form/InputWithEmojis.svelte';
  import Form from 'Components/Common/Form/Form.svelte';
  import type {ComponentProps, SvelteComponent} from 'svelte';
  import type {AddOn} from '@beefree.io/sdk/types';

  export let editor: SvelteComponent = null;
  export let emailEditorUid: string;
  export let content: string = '{}';
  export let showSubjectLine: boolean = false;
  export let subject: string = '';
  export let formId: string = 'email-editor';
  export let previewMode: boolean = false;
  export let editorType: ComponentProps<Editor>['editorType'];
  export let addOns: AddOn[] = [];

  const userId: number = getCurrentUserId();
</script>

<Form class="flex flex-col h-full" id={formId}>
  {#if showSubjectLine && !previewMode}
    <div class="subject-line" data-testid="subject-line">
      <InputWithEmojis
        name={`${formId}-subject`}
        label="Subject"
        bind:value={subject}
        placeholder="Enter subject line here"
      >
        <span slot="emoji-toggler-icon" class="emoji-icon">😀</span>
      </InputWithEmojis>
    </div>
  {/if}
  <Editor
    bind:this={editor}
    {userId}
    uid={emailEditorUid}
    stretch
    bind:content
    name={`${formId}-content`}
    bind:previewMode
    {editorType}
    {addOns}
    on:loaded
    on:start
    on:savetemplate
    on:onChange
    on:exitPreviewMode
  />
</Form>

<style lang="scss">
  .subject-line {
    display: flex;
    flex-direction: row;
    align-items: center;
    height: 3rem;
    border-bottom: 1px solid #eaecf0;
    padding: 0 0 0 1.5rem;

    :global(.form-group) {
      display: inline-flex;
      flex-direction: row;
      align-items: center;
      gap: 0.5rem;
      margin: 0;
      flex: auto;
    }

    :global(.form-control) {
      border: none;
      outline: none;
      box-shadow: none;
      flex: 1 0 0;
      color: #344054;
      font-size: 0.875rem;
      font-style: normal;
      font-weight: 500;
      line-height: 1.25rem;
      padding: 0;

      &:focus {
        border: none;
        outline: none;
        box-shadow: none;
      }

      &::placeholder {
        color: #667085 !important;
      }
    }

    :global(label) {
      color: #667085;
      font-size: 0.875rem;
      font-style: normal;
      font-weight: 500;
      line-height: 1.25rem;
      margin: 0;
    }

    :global(.emoji-toggler) {
      display: flex;
      height: 3rem;
      padding: 0.75rem 1.5rem;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
      border-bottom: 1px solid #eaecf0;
      border-left: 1px solid #eaecf0;
      background: #fcfcfd;

      &:hover {
        background: #f5f6f8;
      }
    }
  }

  .emoji-icon {
    display: flex;
    height: 1.5rem;
    flex-direction: column;
    justify-content: center;
    font-size: 1.25rem;
    font-style: normal;
    font-weight: 600;
    line-height: 1.875rem;
  }
</style>
