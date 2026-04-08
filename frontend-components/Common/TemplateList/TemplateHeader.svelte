<script lang="ts">
  import {Button} from 'Catalyst/components/Button';
  import {createEventDispatcher} from 'svelte';

  export let templateId: string;
  export let templatePreview: boolean = false;

  const dispatch = createEventDispatcher();

  const handleOnSelectButtonClick = () => {
    const id = templateId;
    dispatch('select', {id});
  };

  const handleBackToList = () => {
    dispatch('back');
  };
</script>

<div class="flex flex-row justify-between w-full">
  <div class="flex justify-center items-center gap-2">
    <span class="text-[#526582] font-medium text-lg">Templates</span>
  </div>
  <div class="flex items-center gap-2">
    {#if templatePreview}
      <Button
        label="Back to list"
        size="md"
        style="text"
        data-testid="back-to-template-list-button"
        on:click={handleBackToList}
      />
      <Button
        label="Select template"
        size="md"
        style="filled"
        data-testid="template-select-button"
        on:click={handleOnSelectButtonClick}
      />
    {/if}
  </div>
</div>
