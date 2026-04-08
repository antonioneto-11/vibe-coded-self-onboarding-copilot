<script lang="ts">
  import TemplateHeader from 'Components/Common/TemplateList/TemplateHeader.svelte';
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import Menu from 'Catalyst/components/Menu/Menu.svelte';
  import MenuItemDefault from 'Catalyst/components/MenuItemDefault/MenuItemDefault.svelte';

  export let title: string = '';
  export let saveTemplateModalOpen: boolean = false;
  export let editMode: boolean = false;
  export let templatePreview: boolean = false;
  export let previewedTemplate: string = '';
  export let allowSaveTemplate: boolean = false;
  export let showDropdown: boolean = true;
  export let editorLoading: boolean = true;

  let dropdownOpen: boolean = false;

  const switchTemplate = (): void => {
    editMode = false;
  };

  const openSaveTemplateModal = (): void => {
    if (editorLoading) return;

    saveTemplateModalOpen = true;
  };

  const handleDropdownChange = (event: CustomEvent): void => {
    dropdownOpen = event.detail;
  };

  $: if (!editMode) {
    dropdownOpen = false;
  }
</script>

{#if !editMode}
  <TemplateHeader
    templateId={previewedTemplate}
    {templatePreview}
    on:back={() => (templatePreview = false)}
    on:select
  />
{:else}
  <div class="drawer-title" data-testid="drawer-title">
    {title}
    {#if editMode && showDropdown}
      <Icon
        density="default"
        class="cursor-pointer"
        name={dropdownOpen ? 'expand_less' : 'expand_more'}
        size="20dp"
      />
      <Menu style="default" on:show={handleDropdownChange}>
        <MenuItemDefault label="Switch template" on:click={switchTemplate} />
        {#if allowSaveTemplate}
          <MenuItemDefault
            label="Save as new template"
            on:click={openSaveTemplateModal}
          />
        {/if}
      </Menu>
    {/if}
  </div>
{/if}

<style lang="scss">
  .drawer-title {
    color: #526582;
    font-size: 1.125rem;
    font-weight: 500;
    line-height: 1.75rem;
    display: flex;
    align-items: center;
  }
</style>
