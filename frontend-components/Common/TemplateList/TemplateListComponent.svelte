<script lang="ts">
  import TemplateTile from 'Catalyst/components/TemplateTile/TemplateTile.svelte';
  import type {TemplateList} from 'Types/Editor/template';

  export let templateList: TemplateList = [];
  export let showDefaultTemplate: boolean = true;
</script>

<div data-testId="template-list-component" class="template-card">
  {#if showDefaultTemplate}
    <TemplateTile on:selectClick id={''} />
  {/if}
  {#each templateList as template}
    <TemplateTile
      title={template.name}
      id={template.id}
      on:selectClick
      on:previewClick
    >
      {#if template.thumbnail}
        <img
          data-testid="template-tile-thumbnail"
          src={template.thumbnail}
          alt=""
          class="w-full h-full object-cover"
        />
      {/if}
    </TemplateTile>
  {/each}
</div>

<style lang="scss">
  .template-card {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    padding: 0.5rem 0;
  }
</style>
