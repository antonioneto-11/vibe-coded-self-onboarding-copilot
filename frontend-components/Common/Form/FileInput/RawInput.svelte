<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import type {CustomElementEvent} from 'Types/event';

  export let id: string;
  export let testId: string = 'raw-file-input';
  export let name: string;
  export let files: FileList = null;
  export let accept: string;
  export let disabled: boolean = false;
  export let _input: HTMLInputElement = null;

  /*
   * Max file size in MB
   */
  export let maxFileSize: number = 250;
  export let multiple: boolean = false;

  export let onChange: () => void = () => {};

  const dispatch = createEventDispatcher();

  const validationErrors = {
    size: {
      title: 'The file you selected is too large.',
      message: `The maximum allowed file size is ${maxFileSize}MB. Please choose a smaller file and try again.`,
    },
    type: {
      title: 'The file format you selected is not supported.',
      message: `Please choose a file with one of the following formats: ${accept
        .split(',')
        .join(', ')}`,
    },
  };

  const validSize = (file: File): boolean => {
    const MAX_FILE_SIZE = maxFileSize * 1024 * 1024;
    return file.size <= MAX_FILE_SIZE;
  };

  const validType = (file: File): boolean => {
    const ACCEPTED_TYPES = accept
      .split(',')
      .map(type => type.trim().toLowerCase());
    const fileExtension = file.name.split('.').pop()?.toLowerCase();

    return ACCEPTED_TYPES.includes(`.${fileExtension}`);
  };

  const reset = (): void => {
    _input.value = '';
    files = null;
  };

  const handleOnChange = (e: CustomElementEvent<HTMLInputElement>) => {
    const attachedFiles = e.target.files;

    for (let i = 0; i < attachedFiles.length; i++) {
      if (!validSize(attachedFiles[i])) {
        dispatch('validationError', validationErrors.size);
        reset();
        return;
      }

      if (!validType(attachedFiles[i])) {
        dispatch('validationError', validationErrors.type);
        reset();
        return;
      }
    }

    onChange();
  };
</script>

<input
  type="file"
  bind:this={_input}
  bind:files
  on:change={handleOnChange}
  {disabled}
  {id}
  {name}
  {accept}
  {multiple}
  data-testid={testId}
/>
