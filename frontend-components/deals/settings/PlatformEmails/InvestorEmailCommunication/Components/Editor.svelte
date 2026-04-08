<script lang="ts">
  import {Drawer} from 'Catalyst/components/Drawer';
  import EditorWrapperHeader from 'Components/Common/HtmlEditor/EditorWrapperHeader.svelte';
  import EditorWrapperContent from 'Components/Common/HtmlEditor/EditorWrapperContent.svelte';
  import {type SvelteComponent} from 'svelte';
  import {EditorTypes} from 'Utility/htmlEditor/editor';

  export let open: boolean;
  export let previewMode: boolean;
  export let title: string;
  export let subject: string;
  export let jsonContent: string;
  export let companyId: number;

  let loaded: boolean = false;
  let editor: SvelteComponent;

  const handleClose = () => {
    open = false;
  };

  const triggerEditorSave = () => {
    editor.saveTemplate();
  };
</script>

<Drawer hidden={!open} on:close={handleClose}>
  <div slot="header" class="mr-2">
    <EditorWrapperHeader
      {title}
      on:save={triggerEditorSave}
      bind:previewMode
      {loaded}
      saveButtonTitle="Send"
      showDropdown={false}
    />
  </div>
  <EditorWrapperContent
    bind:editor
    emailEditorUid={`company-${companyId}`}
    bind:content={jsonContent}
    showSubjectLine={true}
    bind:subject
    formId="individual-email"
    bind:previewMode
    on:loaded={() => {
      loaded = true;
    }}
    on:start={() => {
      loaded = false;
    }}
    editorType={EditorTypes.EMAIL}
    on:savetemplate
  />
</Drawer>
