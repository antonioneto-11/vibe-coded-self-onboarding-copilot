<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import SecureMaskedInput from './SecureMaskedInput.svelte';

  export const meta = {
    title: 'Molecules/SecureMaskedInput',
    component: SecureMaskedInput,
  };
</script>

<Template let:args>
  <div dir="ltr" class="grid grid-cols-2 gap-8">
    <SecureMaskedInput
      label="SSN/SIN"
      mask="000 - 00 - 0000"
      placeholder="123-45-6789"
      {...args}
    />
    <SecureMaskedInput
      label="SSN/SIN"
      mask="000 - 00 - 0000"
      value="123456789"
      placeholder="123-45-6789"
      {...args}
    />
    <SecureMaskedInput
      label="SSN/SIN"
      mask="000 - 00 - 0000"
      invalid={true}
      placeholder="123-45-6789"
      {...args}
    />
    <SecureMaskedInput
      label="SSN/SIN"
      mask="000 - 00 - 0000"
      value="123456789"
      invalid={true}
      placeholder="123-45-6789"
      {...args}
    />
    <SecureMaskedInput
      label="SSN/SIN"
      mask="000 - 00 - 0000"
      disabled={true}
      {...args}
    />
    <SecureMaskedInput
      label="SSN/SIN"
      mask="000 - 00 - 0000"
      value="123456789"
      disabled={true}
      {...args}
    />
  </div>
</Template>

<Story name="Default" />
<Story name="Filled 40dp" args={{size: '40dp', style: 'filled'}} />
<Story name="Filled 56dp" args={{size: '56dp', style: 'filled'}} />
