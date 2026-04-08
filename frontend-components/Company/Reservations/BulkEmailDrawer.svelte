<script lang="ts">
  import type {SvelteComponent} from 'svelte';
  import {onMount} from 'svelte';
  import CatalystApp from 'Catalyst/components/CatalystApp/CatalystApp.svelte';
  import Drawer from 'Catalyst/components/Drawer/Drawer.svelte';
  import EditorWrapperContent from 'Components/Common/HtmlEditor/EditorWrapperContent.svelte';
  import EditorWrapperHeader from 'Components/Common/HtmlEditor/EditorWrapperHeader.svelte';
  import TemplateHeader from 'Components/Common/TemplateList/TemplateHeader.svelte';
  import EditorTemplateCatalog from 'Components/Ttw/ReservationCampaigns/EditorTemplateCatalog.svelte';
  import {EditorTypes} from 'Utility/htmlEditor/editor';
  import {currentCompany} from 'Store/companiesStore';
  import SaveTemplateModal from 'Components/Ttw/ReservationCampaigns/Settings/SaveTemplateModal.svelte';
  import {
    createTtwEmailTemplate,
    getPageTemplateContent,
  } from 'Utility/companies/templates';
  import Notifications from 'Components/Common/Notifications.svelte';
  import {
    isEmptyContent,
    mergeTagsStore,
    PageableType,
  } from 'Types/beefreeConfigStore';
  import {sendEmailToReservations} from 'Utility/companies/reservations/reservationUtility';
  import {alertStore} from 'Store/LocalAlertStore';

  export let hidden: boolean = true;
  export let reservationIds: number[] = [];

  let content: string = '{}';
  let loading: boolean = true;
  let emailSubject = '';
  let editMode: boolean = false;
  let templatePreview: boolean = false;
  let previewedTemplate;
  let editor: SvelteComponent;
  let saveTemplateModalOpen: boolean = false;
  let templateName: string = '';
  let saveLoading: boolean = false;
  let previewMode: boolean = false;

  const selectCatalogTemplate = async (event: CustomEvent): Promise<void> => {
    loading = true;
    const templateId = event.detail.id.toString();

    if (templateId) {
      const {jsonContent} = await getPageTemplateContent(
        $currentCompany.id,
        templateId
      );
      content = jsonContent;
    } else {
      content = '{}';
    }
    templatePreview = false;
    editMode = true;
  };

  const openSaveTemplateModal = (): void => {
    if (loading) return;

    saveTemplateModalOpen = true;
  };

  const handleSaveTemplate = (): void => {
    loading = true;
    saveLoading = true;
    editor.saveTemplate();
  };

  const handleCreateTemplate = async (event: CustomEvent) => {
    const email = event.detail;

    await createTtwEmailTemplate(
      $currentCompany.id,
      templateName,
      email.htmlFile,
      email.jsonFile,
      'company'
    );
    loading = false;
    saveLoading = false;
    saveTemplateModalOpen = false;
    templateName = '';
  };

  const handleSendEmail = async (event: CustomEvent) => {
    if (validSave) {
      const email = event.detail;

      await sendEmailToReservations(
        reservationIds,
        emailSubject,
        email.htmlFile
      );

      hidden = true;
      loading = false;
      templateName = '';
    } else {
      alertStore.setAlert({
        type: 'danger',
        message: 'Make sure to provide a subject and content',
      });
    }
  };

  onMount(async () => {
    editMode = false;
    await mergeTagsStore.load(PageableType.TTW_CAMPAIGN);
  });

  $: if (!hidden) {
    editMode = false;
    emailSubject = '';
  }

  $: validSave = emailSubject && !$isEmptyContent;
</script>

<CatalystApp>
  <Drawer bind:hidden on:close>
    <div slot="header" class="mr-2">
      {#if editMode}
        <EditorWrapperHeader
          title="Email"
          saveButtonTitle="Send email"
          bind:previewMode
          loaded={!loading}
          on:save={handleSaveTemplate}
          on:switchTemplate={() => (editMode = false)}
          on:saveAsNewTemplate={openSaveTemplateModal}
          validSave={validSave && !loading}
        />
      {:else}
        <TemplateHeader
          templateId={previewedTemplate}
          {templatePreview}
          on:back={() => (templatePreview = false)}
          on:select={selectCatalogTemplate}
        />
      {/if}
    </div>
    {#if editMode}
      <EditorWrapperContent
        emailEditorUid={`company-${$currentCompany.id}`}
        formId="custom-email"
        editorType={EditorTypes.EMAIL}
        bind:editor
        bind:subject={emailSubject}
        bind:content
        bind:previewMode
        on:loaded={() => (loading = false)}
        on:savetemplate={saveTemplateModalOpen
          ? handleCreateTemplate
          : handleSendEmail}
        showSubjectLine
      />
    {:else}
      <EditorTemplateCatalog
        type="ttw_email"
        bind:templatePreview
        bind:previewedTemplate
        on:selectClick={selectCatalogTemplate}
      />
    {/if}
    <SaveTemplateModal
      bind:templateName
      bind:open={saveTemplateModalOpen}
      bind:loading={saveLoading}
      on:savetemplate={handleSaveTemplate}
    />
  </Drawer>
  <Notifications />
</CatalystApp>
