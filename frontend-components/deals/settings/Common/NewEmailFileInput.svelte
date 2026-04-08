<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import {cn} from 'Catalyst/cn';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {Icon} from 'Catalyst/components/Icon';
  import {IconButton} from 'Catalyst/components/IconButton';
  import type {HTMLInputAttributes} from 'svelte/elements';

  type $$Props = HTMLInputAttributes & {
    files?: FileList | null;
    placeholderFileName?: string;
    previewUrl?: string;
  };
  const dispatchEvent = createEventDispatcher<{
    update: {removed: boolean; file?: File};
  }>();
  export let files = null;
  export let placeholderFileName = '';
  export let previewUrl = '';
  let selectedFile = null;
  $: fileName = selectedFile ? selectedFile.name : '';
  let previewSrc = selectedFile
    ? URL.createObjectURL(selectedFile)
    : previewUrl;
  $: {
    if (!selectedFile) {
      URL.revokeObjectURL(previewSrc);
    }
  }
  const clearFile = () => {
    previewSrc = '';
    selectedFile = null;
    previewUrl = null;
    dispatchEvent('update', {removed: true});
  };
  const handleFileSelect = (event: Event) => {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (file && file.type.startsWith('image/')) {
      selectedFile = file;
      previewSrc = URL.createObjectURL(selectedFile);
      dispatchEvent('update', {removed: false, file: selectedFile});
    } else {
      clearFile();
      dispatchEvent('update', {removed: true});
    }
  };
  const {class: klass, ...restProps} = $$props;
</script>

<CatalystApp>
  <div
    class={cn(
      'px-4 py-6 border flex relative items-center justify-center text-center rounded-lg min-h-[9.5rem]',
      selectedFile ? '!border-[#A7DFD8]' : '!border-[#EAECF0]',
      klass
    )}
  >
    {#if previewSrc}
      <img alt="" class="rounded-lg size-[5.75rem]" src={previewSrc} />
      <div class="ml-4 font-medium text-[#394D6A] truncate text-sm leading-7">
        {fileName || placeholderFileName}
      </div>
      <IconButton
        class="ml-2"
        icon="delete"
        size="sm"
        type="button"
        on:click={clearFile}
      />
    {:else}
      <input
        {...restProps}
        accept="image/png, image/jpeg"
        class="absolute inset-0 opacity-0 appearance-none cursor-pointer"
        multiple={false}
        type="file"
        bind:files
        on:change={handleFileSelect}
      />
      <div class="text-[#667085]">
        <Icon
          class="size-[2.5rem]"
          density="compact"
          name="upload"
          size="40dp"
        />
        <div class="mt-4 text-base font-medium leading-7">
          <div class="text-[#394D6A]">Drag and drop files to upload or</div>
          <div class="text-[#007F77]">browse from your computer</div>
        </div>
      </div>
    {/if}
  </div>
</CatalystApp>
