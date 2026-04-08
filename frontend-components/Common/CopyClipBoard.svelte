<script context="module" lang="ts">
  // Supress "The signature 'document.execCommand' is deprecated." error
  declare global {
    interface Document {
      execCommand(command: string): boolean;
    }
  }
</script>

<script lang="ts">
  import {onMount} from 'svelte';

  export let value: string;

  let textarea: HTMLTextAreaElement;

  onMount(() => {
    textarea.select();
    document.execCommand('copy');
  });
</script>

<textarea bind:value bind:this={textarea} />
