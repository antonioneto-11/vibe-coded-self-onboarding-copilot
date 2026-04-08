<script lang="ts">
  import {Badge} from 'Catalyst/components/Badge';
  import data from '@emoji-mart/data';
  import {Picker} from 'emoji-mart';
  import type {EmojiPickerEvent} from 'Utility/commons/emojis/emojisUtilities';

  const DEFAULT_REPORT_NAME = 'Untitled report';

  export let name: string = DEFAULT_REPORT_NAME;
  export let description: string = '';
  export let icon: string = '📊';
  export let dirty: boolean = false;

  let activeField: 'name' | 'description' | null = null;
  let showEmojiPicker = false;
  let hoveredField: 'name' | 'description' | null = null;

  let pickerContainer: HTMLDivElement;

  const selectOnFocus = (node: HTMLInputElement) => {
    node.focus();
    node.select();
  };

  const mountEmojiPicker = (container: HTMLElement) => {
    container.replaceChildren();
    new Picker({
      data,
      parent: container,
      theme: 'light',
      previewPosition: 'none',
      onEmojiSelect: (emoji: EmojiPickerEvent) => {
        icon = emoji.native;
        showEmojiPicker = false;
      },
      onClickOutside: () => (showEmojiPicker = false),
    });
  };

  const toggleEmojiPicker = () => {
    showEmojiPicker = !showEmojiPicker;
  };

  const handleFieldBlur = (field: 'name' | 'description') => {
    if (field === 'name') {
      name = name.trim() || DEFAULT_REPORT_NAME;
    } else {
      description = description.trim();
    }

    hoveredField = null;
    activeField = null;
  };

  const handleEditField = (field: 'name' | 'description') => {
    hoveredField = null;
    activeField = field;
  };

  const handleKeydown = (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === 'Escape') {
      (e.target as HTMLInputElement).blur();
    }
  };

  $: if (showEmojiPicker && pickerContainer) {
    mountEmojiPicker(pickerContainer);
  }
</script>

<div class="flex items-start gap-3" data-testid="report-identity-header">
  <div class="relative shrink-0">
    <button
      type="button"
      class="flex h-10 w-10 items-center justify-center rounded-md text-2xl transition hover:bg-[#1616160f]"
      aria-label="Edit report emoji"
      data-testid="report-emoji-button"
      on:click|stopPropagation={toggleEmojiPicker}
    >
      <span data-testid="report-icon-display">{icon}</span>
    </button>

    {#if showEmojiPicker}
      <div
        class="absolute left-0 top-full z-20 mt-2"
        bind:this={pickerContainer}
        data-testid="report-emoji-picker"
      />
    {/if}
  </div>

  <div class="flex min-w-0 flex-1 flex-col gap-1">
    {#if activeField === 'name'}
      <div
        class="flex h-[40px] w-full items-center gap-2"
        data-testid="report-name-display"
      >
        <input
          use:selectOnFocus
          bind:value={name}
          type="text"
          maxlength={255}
          class="block w-full max-w-[560px] appearance-none border-0 bg-transparent px-0 py-0 text-[24px] font-normal leading-[36px] text-[#203049] outline-none ring-0 focus:ring-0"
          aria-label="Report name"
          data-testid="report-name-input"
          on:blur={() => handleFieldBlur('name')}
          on:keydown={handleKeydown}
        />
      </div>
    {:else}
      <button
        type="button"
        class="inline-flex h-[40px] max-w-full items-center gap-2 text-left"
        aria-label={`Edit report name: ${name || DEFAULT_REPORT_NAME}`}
        data-testid="report-name-display"
        on:click={() => handleEditField('name')}
        on:mouseenter={() => (hoveredField = 'name')}
        on:mouseleave={() => (hoveredField = null)}
      >
        <span
          class="block max-w-[560px] truncate text-[24px] font-normal leading-[36px] text-[#203049]"
          data-testid="report-name-text"
        >
          {name || DEFAULT_REPORT_NAME}
        </span>
        {#if hoveredField === 'name'}
          <span data-testid="report-name-edit-badge"
            ><Badge label="Edit" semantic="brand" size="xs" /></span
          >
        {/if}
        {#if dirty}
          <span data-testid="unsaved-changes-badge"
            ><Badge
              label="Unsaved changes"
              semantic="warning"
              size="xs"
            /></span
          >
        {/if}
      </button>
    {/if}

    <div class="mb-4">
      {#if activeField === 'description'}
        <div
          class="flex h-[28px] w-full items-center gap-2"
          data-testid="report-description-display"
        >
          <input
            use:selectOnFocus
            bind:value={description}
            type="text"
            placeholder="Add description"
            class="block w-full max-w-[560px] appearance-none border-0 bg-transparent px-0 py-0 text-sm leading-5 text-[#344054] outline-none placeholder:text-[#D0D5DD] ring-0 focus:ring-0"
            aria-label="Report description"
            data-testid="report-description-input"
            on:blur={() => handleFieldBlur('description')}
            on:keydown={handleKeydown}
          />
        </div>
      {:else}
        <button
          type="button"
          class="inline-flex h-[28px] max-w-full items-center gap-2 text-left"
          aria-label={`Edit report description: ${description || 'Add description'}`}
          data-testid="report-description-display"
          on:click={() => handleEditField('description')}
          on:mouseenter={() => (hoveredField = 'description')}
          on:mouseleave={() => (hoveredField = null)}
        >
          <span
            class="block max-w-[560px] truncate text-sm leading-5 text-[#667085]"
            data-testid="report-description-text"
          >
            {description || 'Add description'}
          </span>
          {#if hoveredField === 'description'}
            <span data-testid="report-description-edit-badge"
              ><Badge label="Edit" semantic="brand" size="xs" /></span
            >
          {/if}
        </button>
      {/if}
    </div>
  </div>
</div>
