<script lang="ts">
  import {setContext} from 'svelte';
  import Spinner from 'Components/Common/Spinner.svelte';
  import {Pagination} from 'Components/Common/DataTable/Table.svelte';
  import {
    emailTemplatesStore,
    getEmailTemplates,
    selectedTemplate,
  } from 'Utility/companies/communications/emailEditor';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';
  import TemplateActions from './TemplateActions.svelte';
  import {currentCompany} from 'Store/companiesStore';

  export let companyId: number;
  export let publicTemplates: boolean = false;

  let page: number = 0;
  let pageIndex: number = 0;
  const pageSize: number = 8;

  setContext('state', {
    getState: () => ({
      page,
      pageIndex,
      pageSize,
    }),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setPage: (_page: any, _pageIndex: any) => {
      page = _page;
      pageIndex = _pageIndex;
    },
  });

  $: hideTemplateActions =
    publicTemplates && !$currentCompany?.publicTemplatesEnabled;

  const load = async (page: number): Promise<void> => {
    await getEmailTemplates(companyId, publicTemplates, page);
  };

  const onPageChange = (event: CustomEvent): void => {
    load(event.detail.page);
    page = event.detail.page;
  };

  const onHandleSelectTemplate = (templateId: number): void => {
    selectedTemplate.set({id: templateId});
  };

  const removeTemplate = (e: CustomEvent): void => {
    const {templateId} = e.detail;

    if (page > 0 && $emailTemplatesStore.data.length === 1) {
      page -= 1;
    } else {
      emailTemplatesStore.deleteTemplate(templateId);
    }

    if ($selectedTemplate.id === templateId) {
      selectedTemplate.set({id: 0});
    }
  };
</script>

<div data-testId="collection-container">
  {#await load(page)}
    <div class="loading" data-testid="iframe-loading">
      <Spinner />
    </div>
  {:then}
    <div class="templates">
      {#if !publicTemplates && page === 0}
        <div class="blank-template-container">
          <div
            class="template-card"
            class:template-selected={$selectedTemplate.id === 0}
            use:accessibilityClick={() => onHandleSelectTemplate(0)}
          >
            <div class="thumbnail-container" />
            <div class="description">Blank Template</div>
          </div>
        </div>
      {/if}
      <div class="content">
        {#if $emailTemplatesStore.data.length > 0}
          {#each $emailTemplatesStore.data as item}
            <div
              class="template-card"
              class:template-selected={$selectedTemplate.id === item.id}
              data-testid="template-{item.id}"
              title={item.name}
            >
              <div
                class="thumbnail-container"
                data-testid="template-thumbnail-{item.id}"
                use:accessibilityClick={() => onHandleSelectTemplate(item.id)}
              >
                <img
                  class="thumbnail"
                  src={item.thumbnailImage}
                  alt="Template"
                />
              </div>
              <div class="template-actions">
                <span
                  class="description"
                  data-testid="template-name-{item.id}"
                  use:accessibilityClick={() => onHandleSelectTemplate(item.id)}
                >
                  {item.name}
                </span>
                {#if !hideTemplateActions}
                  <TemplateActions
                    template={item}
                    {companyId}
                    on:templateDeleted={removeTemplate}
                  />
                {/if}
              </div>
            </div>
          {/each}
        {:else if publicTemplates}
          <span class="notice" data-testId="no-templates-notice"
            >There are no templates to show.</span
          >
        {/if}
      </div>
    </div>
  {/await}
  <div>
    <Pagination
      {page}
      {pageSize}
      count={$emailTemplatesStore.count - 1}
      serverSide={true}
      on:pageChange={onPageChange}
    />
  </div>
</div>

<style lang="scss">
  .loading {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;

    & :global(.spinner-container) {
      min-height: 55vh;
    }
  }

  .templates {
    max-height: 65vh;
    min-height: 40vh;
    overflow-y: scroll;

    @media screen and (max-height: 900px) {
      max-height: 60vh;
    }

    @media screen and (max-height: 800px) {
      max-height: 55vh;
    }

    @media screen and (max-height: 768px) {
      max-height: 50vh;
    }

    @media screen and (max-height: 680px) {
      max-height: 45vh;
    }
  }

  .content {
    display: flex;
    flex-wrap: wrap;
    margin-bottom: 3rem;
  }

  .template-card {
    display: flex;
    flex-direction: column;
    cursor: pointer;
    border-radius: 3px;
    color: #444;
    margin-bottom: 20px;
    margin-right: 20px;
    height: 235px;
    width: 150px;
    transition: all ease-in-out 0.1s;

    &:focus .thumbnail-container {
      border: 3px solid #29a39b;
    }

    &:hover .thumbnail-container {
      border: 1px solid #29a39b;
    }

    &.template-selected {
      .thumbnail-container {
        border: 3px solid #29a39b;
      }

      .description {
        color: #29a39b;
        font-weight: 600;
      }
    }
  }

  .thumbnail-container {
    position: relative;
    border: 1px solid #dfe1e5;
    border-radius: 3px;
    height: 205px;
    width: 150px;
    transition: all ease-in-out 0.08s;
  }

  .thumbnail {
    position: absolute;
    left: 0;
    right: 0;
    width: 100%;
    height: auto;
    border-radius: 3px;
  }

  .template-actions {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .description {
    font-size: 13px;
    padding-top: 0.5rem;
    padding-bottom: 0.5rem;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .notice {
    display: flex;
    justify-content: center;
    font-size: 0.875rem;
    color: #262626;
    margin-top: 1.25rem;
    margin-bottom: 1rem;
    width: 100%;
  }
</style>
