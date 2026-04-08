<script lang="ts">
  import {tick} from 'svelte';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import {Menu} from 'Catalyst/components/Menu';

  export let dirty: boolean = false;
  export let canSaveExisting: boolean = false;
  export let canSaveAsNew: boolean = false;
  export let onSaveReport: () => void;
  export let onSaveAsNew: () => void;

  let menuOpen = false;
  let hovered = false;
  let menuTriggerButton: HTMLButtonElement | null = null;

  const toggleMenu = async (event?: MouseEvent): Promise<void> => {
    event?.preventDefault();
    event?.stopPropagation();
    if (!dirty || !menuTriggerButton) return;
    await tick();
    menuTriggerButton.click();
  };

  const handleSaveReport = (): void => {
    if (!dirty || !canSaveExisting) return;
    menuOpen = false;
    onSaveReport?.();
  };

  const handleSaveAsNew = (): void => {
    if (!dirty || !canSaveAsNew) return;
    menuOpen = false;
    onSaveAsNew?.();
  };

  const saveButtonClass =
    'rounded-l-full rounded-r-none border-[--palettes-brand-color-125] text-[--palettes-brand-color-500] shadow-sm transition-colors disabled:!border-[#D0D5DD] disabled:!bg-[#F2F4F7] disabled:!text-[#98A2B3] disabled:shadow-none disabled:hover:!bg-[#F2F4F7] disabled:hover:!text-[#98A2B3]';

  const saveChevronClass =
    'rounded-r-full rounded-l-none border-[--palettes-brand-color-125] border-l border-l-[--palettes-brand-color-125] px-2.5 text-[--palettes-brand-color-500] shadow-sm transition-colors disabled:!border-[#D0D5DD] disabled:!border-l-[#D0D5DD] disabled:!bg-[#F2F4F7] disabled:!text-[#98A2B3] disabled:shadow-none disabled:hover:!bg-[#F2F4F7] disabled:hover:!text-[#98A2B3]';
</script>

<div class="relative flex items-center">
  <Button
    label="Save report"
    style="outlined"
    disabled={!dirty}
    class={`${saveButtonClass} ${hovered && dirty ? '!bg-[--palettes-brand-color-75]' : '!bg-[--palettes-brand-color-50]'}`}
    data-testid="save-report-button-trigger"
    on:click={toggleMenu}
    on:mouseenter={() => (hovered = true)}
    on:mouseleave={() => (hovered = false)}
  />
  <Button
    label=""
    style="outlined"
    leadingIcon="expand_more"
    aria-label="Open save report menu"
    aria-haspopup="menu"
    disabled={!dirty}
    class={`${saveChevronClass} ${hovered && dirty ? '!bg-[--palettes-brand-color-75]' : '!bg-[--palettes-brand-color-50]'}`}
    on:click={toggleMenu}
    on:mouseenter={() => (hovered = true)}
    on:mouseleave={() => (hovered = false)}
    data-testid="save-report-chevron-trigger"
  />
  <button
    bind:this={menuTriggerButton}
    type="button"
    tabindex="-1"
    aria-hidden="true"
    class="absolute inset-0 opacity-0 pointer-events-none"
  />
  <Menu bind:open={menuOpen} placement="bottom-end" style="default">
    <button
      type="button"
      class="w-56 px-4 py-2 text-left text-sm font-medium text-[#344054] hover:bg-gray-50 focus-visible:bg-gray-50 active:bg-gray-100 disabled:cursor-not-allowed disabled:text-[#98A2B3] disabled:hover:bg-transparent"
      disabled={!canSaveExisting}
      data-testid="save-report-menu-item"
      on:click={handleSaveReport}
    >
      Save report
    </button>
    <button
      type="button"
      class="w-56 px-4 py-2 text-left text-sm font-medium text-[#344054] hover:bg-gray-50 focus-visible:bg-gray-50 active:bg-gray-100 disabled:cursor-not-allowed disabled:text-[#98A2B3] disabled:hover:bg-transparent"
      disabled={!canSaveAsNew}
      data-testid="save-as-new-report-menu-item"
      on:click={handleSaveAsNew}
    >
      Save as a new report
    </button>
  </Menu>
</div>
