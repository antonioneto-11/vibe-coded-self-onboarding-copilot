<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import SlotPlaceholder from './SlotPlaceholder.svelte';

  export const meta = {
    title: 'DesignSystem/SlotPlaceholder/SlotPlaceholder',
    component: SlotPlaceholder,
  };
</script>

<Template>
  <div class="h-80">
    <SlotPlaceholder />
  </div>
</Template>

<Story name="Overview" />
