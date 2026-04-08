<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {IconButton} from '.';

  export const meta = {
    title: 'Molecules/Icon Button',
    component: IconButton,
  };
</script>

<Template>
  <div class="space-y-4">
    <div class="flex items-center space-x-4">
      <IconButton icon="skull" size="sm" style="filled" />
      <IconButton icon="skull" size="md" style="filled" />
      <IconButton icon="skull" size="lg" style="filled" />
      <IconButton disabled icon="skull" size="lg" style="filled" />
    </div>
    <div class="flex items-center space-x-4">
      <IconButton icon="skull" size="sm" style="outlined" />
      <IconButton icon="skull" size="md" style="outlined" />
      <IconButton icon="skull" size="lg" style="outlined" />
      <IconButton disabled icon="skull" size="lg" style="outlined" />
    </div>
    <div class="flex items-center space-x-4">
      <IconButton icon="skull" size="sm" style="standard" />
      <IconButton icon="skull" size="md" style="standard" />
      <IconButton icon="skull" size="lg" style="standard" />
      <IconButton disabled icon="skull" size="lg" style="standard" />
    </div>
    <div class="flex items-center space-x-4">
      <IconButton icon="skull" size="sm" style="tonal" />
      <IconButton icon="skull" size="md" style="tonal" />
      <IconButton icon="skull" size="lg" style="tonal" />
      <IconButton disabled icon="skull" size="lg" style="tonal" />
    </div>
  </div>
</Template>

<Story name="Overview" />
