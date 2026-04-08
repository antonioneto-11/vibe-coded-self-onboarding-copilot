<script lang="ts">
  import Tabs from 'Components/Common/Tabs/TabNav.svelte';
  import type {TabItem} from 'Store/companiesStore';
  import TemplatesCollection from 'Components/Company/Communications/TemplatesCollection.svelte';

  export let companyId: number;

  const tabItems: Array<TabItem> = [
    {label: 'DealMaker Templates', value: 'public_templates'},
    {label: 'Custom Templates', value: 'private_templates'},
  ];

  let currentTemplateTab: string = 'public_templates';
</script>

<div class="container tabs-container" data-testid="tabs-container">
  <Tabs
    bind:activeTabValue={currentTemplateTab}
    items={tabItems}
    fullWidth={true}
  />
  <div class="tab-content" data-testid="tab-content">
    {#if currentTemplateTab === 'private_templates'}
      <div data-testId="private-templates-tab">
        <TemplatesCollection {companyId} />
      </div>
    {:else if currentTemplateTab === 'public_templates'}
      <div data-testId="public-templates-tab">
        <TemplatesCollection {companyId} publicTemplates />
      </div>
    {/if}
  </div>
</div>

<style lang="postcss">
  .tabs-container {
    width: 100%;
    padding: 0 1rem 1rem 1rem;

    & :global(.tab-container ul) {
      flex-wrap: initial;

      @media screen and (min-width: 768px) {
        flex-wrap: wrap;
      }
    }
  }

  .tab-content {
    position: relative;
    margin-top: 1.5rem;
    flex-wrap: wrap;
    width: 100%;
  }
</style>
