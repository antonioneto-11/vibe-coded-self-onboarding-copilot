<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import Tooltip from './Tooltip.svelte';

  export const meta = {
    title: 'Organisms/Tooltip',
    component: Tooltip,
  };
</script>

<script lang="ts">
  import {Button} from 'Catalyst/components/Button';
</script>

<Template>
  <Button label="Hover me" />
  <Tooltip label="Label" />
</Template>

<Story name="Overview" />
