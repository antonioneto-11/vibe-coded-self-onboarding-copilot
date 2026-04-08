<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {NavCompanySelector} from '.';

  export const meta = {
    title: 'Organisms/Navigation/Nav Company Selector',
    component: NavCompanySelector,
  };
</script>

<script lang="ts">
  import {Dropdown} from 'flowbite-svelte';
  import {Button} from 'Catalyst/components/Button';
</script>

<Template>
  <div class="flex flex-col space-y-4">
    <Button label="Trigger" />
    <Dropdown>
      <NavCompanySelector class="w-[248px]" header="Header" label="Label" />
      <NavCompanySelector
        class="w-[248px]"
        header="The quick brown fox jumps over the lazy dog."
        label="The quick brown fox jumps over the lazy dog."
      />
      <NavCompanySelector
        collapse
        header="The quick brown fox jumps over the lazy dog."
        label="The quick brown fox jumps over the lazy dog."
      />
    </Dropdown>
  </div>
</Template>

<Story name="Overview" />
