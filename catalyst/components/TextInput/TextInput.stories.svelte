<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {TextInput} from '.';

  export const meta = {
    title: 'Molecules/TextInput',
    component: TextInput,
  };
</script>

<Template let:args>
  <div dir="ltr" class="grid grid-cols-4 gap-8">
    <TextInput label="Email" {...args} />
    <TextInput placeholder="placeholder@mail.com" label="Email" {...args} />
    <TextInput
      value="john_doe@mail.com"
      placeholder="placeholder@mail.com"
      label="Email"
      {...args}
    />
    <TextInput placeholder="placeholder@mail.com" {...args} />
    <TextInput label="Email" invalid {...args} />
    <TextInput
      placeholder="placeholder@mail.com"
      label="Email"
      invalid
      {...args}
    />
    <TextInput
      value="john_doe@mail.com"
      placeholder="placeholder@mail.com"
      label="Email"
      invalid
      {...args}
    />
    <TextInput placeholder="placeholder@mail.com" invalid {...args} />
    <TextInput label="Email" disabled size={args.size} style={args.style} />
    <TextInput
      placeholder="placeholder@mail.com"
      label="Email"
      disabled
      {...args}
    />
    <TextInput
      value="john_doe@mail.com"
      placeholder="placeholder@mail.com"
      label="Email"
      disabled
      size="56dp"
      {...args}
    />
    <TextInput placeholder="placeholder@mail.com" disabled {...args} />
  </div>
</Template>

<Story name="Default" args={{}} />
<Story name="Filled 40dp" args={{size: '40dp', style: 'filled'}} />
<Story name="Filled 56dp" args={{size: '56dp', style: 'filled'}} />
