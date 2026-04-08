<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {Tabs} from '.';

  export const meta = {
    title: 'Molecules/Tabs',
    component: Tabs,
  };
</script>

<script lang="ts">
  import {TabItem} from 'Catalyst/components/TabItem';
</script>

<Template>
  <Tabs>
    <TabItem title="Overview">Overview</TabItem>
    <TabItem title="Pending" badge="2">Pending</TabItem>
  </Tabs>
</Template>

<Story name="Overview" />
