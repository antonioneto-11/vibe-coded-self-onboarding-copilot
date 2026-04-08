<script lang="ts">
  import {Button} from 'Catalyst/components/Button';
  import {Modal} from 'Catalyst/components/Modal';
  import {createEventDispatcher} from 'svelte';
  import HtmlPreviewer from 'Components/Common/TemplateList/HtmlPreviewer.svelte';
  import Spinner from 'Components/Common/Spinner.svelte';
  import {getPageTemplateContent} from 'Utility/companies/templates';
  import {currentCompanyId} from 'Store/ttw/campaignStore';

  const dispatch = createEventDispatcher();

  export let templateId: string;
  export let open: boolean = false;
  export let loading: boolean = false;

  let selectButtonEnabled: boolean = false;

  const onHandleSelect = () => {
    dispatch('selectClick', {id: templateId});
  };

  const handleGetHtmlContent = async (): Promise<string> => {
    const {htmlContent} = await getPageTemplateContent(
      $currentCompanyId,
      templateId
    );
    selectButtonEnabled = true;

    return htmlContent;
  };
</script>

<Modal
  bind:open
  size={'2xl'}
  on:close={() => (open = false)}
  title="Preview template"
  data-testid="preview-template-modal"
>
  <div
    slot="body"
    class="p-6 flex justify-center items-center text-base font-medium leading-6 body-text-color"
  >
    <div class="html-content">
      {#await handleGetHtmlContent()}
        <div class="loading">
          <Spinner />
        </div>
      {:then htmlContent}
        {#if htmlContent}
          <HtmlPreviewer {htmlContent} renderMode="preview" />
        {:else}
          <p class="body-text-color notice">
            No content available for this template
          </p>
        {/if}
      {/await}
    </div>
  </div>
  <div slot="footer" data-testid="save-template-modal-footer">
    <Button
      size="md"
      label="Select template"
      data-testid="save-template-button"
      disabled={loading || !selectButtonEnabled}
      on:click={onHandleSelect}
    />
  </div>
</Modal>

<style lang="scss">
  .html-content {
    min-height: 550px;
    overflow-y: auto;
    width: 100%;
  }

  .body-text-color {
    color: #475467;
  }

  .notice {
    font-size: 14px;
  }

  .loading {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100%;
    width: 100%;
  }
</style>
