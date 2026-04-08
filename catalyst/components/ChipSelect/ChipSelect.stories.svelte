<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {ChipSelect} from '.';

  export const meta = {
    title: 'Molecules/ChipSelect',
    component: ChipSelect,
  };

  const options = [
    {
      value: '3091',
      label: 'Alpine Reg CF',
    },
    {
      value: '3092',
      label: 'Alpine Reg A',
    },
    {
      value: '3093',
      label: 'Alpine 506(c)',
    },
  ];
</script>

<script lang="ts">
  const handleSelect = (event: CustomEvent<{value: string; label: string}>) => {
    console.log({value: event.detail.value, label: event.detail.label});
  };
</script>

<Template let:args>
  <div class="grid grid-cols-2 gap-8 pb-16">
    <ChipSelect {options} on:select={handleSelect} {...args} />
    <ChipSelect {options} on:select={handleSelect} {...args} disabled />
  </div>
</Template>

<Story name="Default" />
