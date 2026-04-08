<script lang="ts">
  import Drawer from 'Catalyst/components/Drawer/Drawer.svelte';
  import TemplateHeader from 'Components/Common/TemplateList/TemplateHeader.svelte';
  import HtmlPreviewer from 'Components/Common/TemplateList/HtmlPreviewer.svelte';

  export let hidden: boolean = true;
  export let templateId: string;
  export let templateHtmlContent: string;
</script>

<Drawer bind:hidden>
  <div class="actions" slot="header" data-testid="page-preview-drawer-content">
    <TemplateHeader {templateId} templatePreview on:back on:select />
  </div>

  <HtmlPreviewer htmlContent={templateHtmlContent} />
</Drawer>

<style lang="scss">
  .actions {
    margin-right: 0.5rem;
  }
</style>
