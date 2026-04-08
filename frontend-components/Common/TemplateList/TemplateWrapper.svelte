<script lang="ts">
  import TemplatesStickySideBar from 'Components/Common/TemplatesStickySideBar.svelte';
  import TemplateList from './TemplateListComponent.svelte';
  import {TemplateGroupItems} from 'Utility/beefree/templates';
  import type {TemplateListResponse} from 'Types/Editor/template';

  export let items: TemplateListResponse = {
    private: [],
    public: [],
  };

  export let hasEditAction: boolean = true;

  const enableDefaultTemplate = (section: string): boolean => {
    return section !== 'public' && hasEditAction;
  };
</script>

<TemplatesStickySideBar items={TemplateGroupItems}>
  <div
    class="template-wrapper grow flex flex-col gap-6"
    data-testid="template-wrapper"
  >
    {#each TemplateGroupItems as templateItem}
      <div id={templateItem.section}>
        <div class="p-1 font-medium text-[#667085]">{templateItem.label}</div>
        <TemplateList
          templateList={items[templateItem.section]}
          on:selectClick
          on:previewClick
          showDefaultTemplate={enableDefaultTemplate(templateItem.section)}
        />
      </div>
    {/each}
  </div>
</TemplatesStickySideBar>
