<script lang="ts">
  import {Icon} from 'Catalyst/components/Icon';

  export let accept: string = '';
  export let file: File | null = null;
  export let hint: string = '';
  export let testId: string = 'file-drop-zone';

  let inputRef: HTMLInputElement;

  const handleChange = (event: Event) => {
    const input = event.target as HTMLInputElement;
    file = input.files?.[0] || null;
  };

  export const reset = () => {
    file = null;
    if (inputRef) inputRef.value = '';
  };
</script>

<label
  class="flex flex-col items-center justify-center gap-1.5 border-2 border-dashed border-neutral-300 rounded-lg py-6 px-4 text-center bg-neutral-50 cursor-pointer transition-colors hover:border-primary-400 hover:bg-primary-50"
  class:border-green-400={!!file}
  class:bg-green-50={!!file}
  data-testid={testId}
>
  <input
    bind:this={inputRef}
    type="file"
    {accept}
    on:change={handleChange}
    class="sr-only"
    data-testid="{testId}-input"
  />
  {#if file}
    <Icon name="description" size="24dp" />
    <span class="text-sm font-medium text-neutral-900 break-all">
      {file.name}
    </span>
    <span class="text-xs text-neutral-400">Click to change file</span>
  {:else}
    <Icon name="upload_file" size="24dp" />
    <span class="text-sm font-medium text-neutral-700">
      Click to select a file
    </span>
    {#if hint}
      <span class="text-xs text-neutral-400">{hint}</span>
    {/if}
  {/if}
</label>
