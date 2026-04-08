<script lang="ts">
  import {IconButton} from 'Catalyst/components/IconButton';
  import HtmlPreviewer from 'Components/Common/TemplateList/HtmlPreviewer.svelte';
  import {loadPage} from 'Utility/platformEmails/pages';
  import {resendReminderEmail} from 'Utility/platformEmails/resendReminderEmail';
  import {Drawer} from 'Catalyst/components/Drawer';
  import EditorWrapperHeader from 'Components/Common/HtmlEditor/EditorWrapperHeader.svelte';

  export let dealId: number;
  export let investorId: number;
  export let reminderEmailKind: string;

  let htmlContent: string;
  let showPreview: boolean = false;

  const handlePreview = async () => {
    const page = await loadPage(reminderEmailKind, dealId);
    htmlContent = page?.htmlContent;
    showPreview = true;
  };

  const handleSend = async () => {
    await resendReminderEmail(dealId, investorId);
  };
</script>

<div class="inline-flex self-stretch flex-col">
  <div
    class="self-stretch p-[1rem] bg-[#fcfcfc] rounded-2xl border border-[#eaecf0] justify-start items-end gap-4 inline-flex"
  >
    <div
      class="grow shrink basis-0 flex-col justify-start items-start gap-2 inline-flex"
    >
      <div class="text-[#344053] text-lg font-medium leading-normal">
        Re-send reminder email
      </div>
      <div
        class="self-stretch text-[#475466] text-sm font-medium leading-tight"
      >
        Send the appropriate reminder email to this investor again.
      </div>
    </div>
    <div class="justify-start items-start gap-2 flex">
      <IconButton
        icon="visibility"
        style="tonal"
        size="md"
        data-testid="resend-reminder-email-preview"
        on:click={handlePreview}
      />
      <IconButton
        icon="send"
        style="tonal"
        size="md"
        data-testid="resend-reminder-email-send"
        on:click={handleSend}
      />
    </div>
  </div>
  <Drawer hidden={!showPreview} on:close={() => (showPreview = false)}>
    <div slot="header" class="mr-2">
      <EditorWrapperHeader
        title="Reminder email"
        previewMode={true}
        saveButtonTitle="Send"
        showDropdown={false}
      />
    </div>
    <HtmlPreviewer {htmlContent} renderMode="preview" />
  </Drawer>
</div>
