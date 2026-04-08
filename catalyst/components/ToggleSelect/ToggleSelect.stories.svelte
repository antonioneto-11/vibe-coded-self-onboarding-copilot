<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {ToggleSelect} from '.';

  export const meta = {
    title: 'Molecules/Toggle Select',
    component: ToggleSelect,
    argTypes: {
      size: {
        control: {type: 'select'},
        options: ['32dp', '40dp', '56dp'],
      },
    },
  };
</script>

<script lang="ts">
  const options = [
    {label: 'One', value: '1'},
    {label: 'Two', value: '2'},
    {label: 'Three', value: '3'},
  ];

  let value = options[0].value;
</script>

<Template let:args>
  <ToggleSelect {options} name="sample-usage" bind:value {...args} />
</Template>

<Story name="Overview" args={{size: '32dp'}} />

<Story name="Size 32dp" args={{size: '32dp'}} />

<Story name="Size 40dp" args={{size: '40dp'}} />

<Story name="Size 56dp" args={{size: '56dp'}} />
