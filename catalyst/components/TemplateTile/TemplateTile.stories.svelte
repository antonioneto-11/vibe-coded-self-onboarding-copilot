<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {TemplateTile} from '.';

  export const meta = {
    title: 'Molecules/Template Tile',
    component: TemplateTile,
  };
</script>

<script lang="ts">
  const defaultClickedInfo = {
    id: null,
    type: '',
  };

  let clickedButtonInfo = defaultClickedInfo;
  let timeout: undefined | ReturnType<typeof setTimeout>;

  const reset = () => {
    if (timeout) {
      clearTimeout(timeout);
      timeout = undefined;
    }

    clickedButtonInfo = defaultClickedInfo;
  };

  const handleButtonClick =
    (type: string) => (e: CustomEvent<{id: string}>) => {
      reset();
      clickedButtonInfo = {
        id: e.detail.id,
        type,
      };
      timeout = setTimeout(() => {
        reset();
      }, 2500);
    };
</script>

<Template>
  <div class="flex gap-8 flex-wrap">
    <div>
      <p class="mb-4">Default (no slot provided)</p>
      <TemplateTile
        id="default-button"
        on:selectClick={handleButtonClick('Start fresh button')}
      />
    </div>

    <div>
      <p class="mb-4">With slot</p>
      <TemplateTile
        id="with-slot"
        title="Some other template"
        on:selectClick={handleButtonClick('Select button')}
        on:previewClick={handleButtonClick('Preview button')}
      >
        <img
          src="https://picsum.photos/800"
          alt=""
          class="w-full h-full object-cover"
        />
      </TemplateTile>
    </div>

    <div>
      <p class="mb-4">With slot and a truncated title</p>
      <TemplateTile
        id="slot-with-trucated-title"
        title="Template that has a really long title that should be truncated because it is so long!!!!!"
        on:selectClick={handleButtonClick('Primary button')}
        on:previewClick={handleButtonClick('Secondary button')}
      >
        <img
          src="https://picsum.photos/800"
          alt=""
          class="w-full h-full object-cover"
        />
      </TemplateTile>
    </div>
  </div>

  {#if clickedButtonInfo.id}
    <p class="text-center mt-12">
      Clicked {clickedButtonInfo.type} (id: {clickedButtonInfo.id})
    </p>
  {/if}
</Template>

<Story name="Overview" />
