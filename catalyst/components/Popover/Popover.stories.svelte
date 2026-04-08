<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {Popover} from '.';

  export const meta = {
    title: 'Organisms/Popover',
    component: Popover,
  };
</script>

<script lang="ts">
  import {Button} from 'Catalyst/components/Button';
</script>

<Template>
  <div class="space-x-4">
    <Button id="hover-trigger" label="Hover me" />
    <Button id="click-trigger" label="Click me" />
  </div>
  <Popover
    badgeLabel="Badge"
    header="Header"
    placement="bottom"
    trigger="hover"
    triggeredBy="#hover-trigger"
  >
    The quick brown fox jumps over the lazy dog.
  </Popover>
  <Popover
    badgeLabel="Badge"
    header="Header"
    placement="bottom"
    trigger="click"
    triggeredBy="#click-trigger"
  >
    The quick brown fox jumps over the lazy dog.
  </Popover>
</Template>

<Story name="Overview" />
