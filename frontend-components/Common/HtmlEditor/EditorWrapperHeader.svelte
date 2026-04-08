<script lang="ts">
  import {Icon} from 'Catalyst/components/Icon';
  import {Button} from 'Catalyst/components/Button';
  import {Menu} from 'Catalyst/components/Menu';
  import {MenuItemDefault} from 'Catalyst/components/MenuItemDefault';
  import {createEventDispatcher} from 'svelte';

  export let title: string;
  export let showDropdown: boolean = true;
  export let dropdownOpen: boolean = false;
  export let previewMode: boolean = false;
  export let loaded: boolean = false;
  export let saveButtonTitle: string = 'Save';
  export let hasEditAction: boolean = true;
  export let validSave: boolean = true;

  const dispatch = createEventDispatcher();

  const handleDropdownChange = (event: CustomEvent) => {
    dropdownOpen = event.detail;
  };

  const handleSaveAsNewTemplate = () => {
    dispatch('saveAsNewTemplate');
  };

  const handleSave = () => {
    dispatch('save');
  };

  const handlePreview = () => {
    previewMode = true;
  };

  const switchTemplate = () => {
    dispatch('switchTemplate');
  };
</script>

<div
  class="flex flex-row justify-between w-full"
  data-testid="editor-wrapper-header"
>
  <div
    class="flex justify-center items-center gap-2"
    data-testid="editor-wrapper-header-dropdown"
  >
    <span class="text-[#526582] font-medium text-lg">{title}</span>
    {#if showDropdown}
      <Icon
        density="default"
        class="cursor-pointer"
        name={dropdownOpen ? 'expand_less' : 'expand_more'}
        size="20dp"
      />
    {/if}
  </div>
  {#if showDropdown}
    <Menu style="default" on:show={handleDropdownChange}>
      <MenuItemDefault label="Switch template" on:click={switchTemplate} />
      {#if hasEditAction}
        <MenuItemDefault
          label="Save as new template"
          on:click={handleSaveAsNewTemplate}
        />
      {/if}
    </Menu>
  {/if}
  <slot name="actions">
    <div class="flex items-center gap-2">
      {#if !previewMode}
        <Button
          label="Preview"
          size="md"
          style="text"
          leadingIcon="visibility"
          data-testid="editor-wrapper-header-preview-button"
          on:click={handlePreview}
          disabled={!loaded}
        />
        <Button
          label={saveButtonTitle}
          size="md"
          style="filled"
          data-testid="editor-wrapper-header-save-button"
          on:click={handleSave}
          disabled={!validSave}
        />
      {/if}
    </div>
  </slot>
</div>
