<script lang="ts">
  import {onMount} from 'svelte';
  import ImageCompress from 'quill-image-compress';
  import {alerts} from 'Store/globalStore';
  import {Podcast, toolbarOptionsDefault} from 'Utility/editor/editor';
  import type {ToolbarOptions} from 'Utility/editor/editor';
  import * as Emoji from 'quill-emoji';
  import 'quill-emoji/dist/quill-emoji.css';

  export let placeholder: string = '';
  export let content: string = '';
  export let id: string = 'html_content';
  export let update: Function = () => {};
  export let initial: string = '';
  export let maxCapacity: number = 2 ** 20;
  export let maxCapacityAlert: string =
    'The content is too large, the maximum size is 2Mb.';
  export let isBlank: boolean = true;

  let editor: HTMLDivElement;

  export let toolbarOptions: ToolbarOptions = toolbarOptionsDefault;

  onMount(async () => {
    const enableEnv: boolean =
      typeof process === 'undefined' || process.env.NODE_ENV !== 'test';

    if (enableEnv) {
      const {default: Quill} = await import('quill');
      const {ImageResize} = await import('quill-image-resize-module-ts');

      const icons = Quill.import('ui/icons');
      icons['podcast'] = '<i class="fa fa-podcast" aria-hidden="true"></i>';

      Podcast.blotName = 'podcast';
      Podcast.className = 'ql-podcast';
      Podcast.tagName = 'iframe';

      Quill.register(Podcast, true);
      Quill.register('modules/imageResize', ImageResize);
      Quill.register('modules/imageCompress', ImageCompress);
      Quill.register('modules/emoji', Emoji);

      const quill = new Quill(editor, {
        modules: {
          toolbar: toolbarOptions,
          'emoji-toolbar': true,
          'emoji-shortname': true,
          imageResize: {
            modules: ['Resize', 'DisplaySize', 'Toolbar'],
          },
          imageCompress: {
            quality: 0.7,
            maxWidth: 700,
            maxHeight: 700,
            imageType: 'image/jpeg',
            insertIntoEditor: undefined, // We can use this method to load the images in the s3 bucket when the cors are ready.
          },
        },
        theme: 'snow',
        placeholder,
      });

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const quillEditor = (quill as any).editor;
      isBlank = quillEditor.isBlank();

      quill.on('text-change', () => {
        if (quill.getLength() > maxCapacity) {
          quill.deleteText(maxCapacity, quill.getLength());
          alerts.add('danger', maxCapacityAlert);
        }
        initial = content = quill.root.innerHTML;
        isBlank = quillEditor.isBlank();
        update();
      });
    }
  });
</script>

<div class="editor-wrapper" data-testid="quill-component">
  <div bind:this={editor}>
    {#if isBlank}
      {@html initial}
    {/if}
  </div>
</div>

<textarea
  style="display:none"
  name="{id}[html_content]"
  id="{id}_html_content"
  autocomplete="off"
  data-testid="hidden-quill-editor"
/>

<svelte:head>
  <style>
    @import '/css/quill.snow.css';
  </style>
</svelte:head>
