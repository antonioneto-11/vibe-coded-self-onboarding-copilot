<script context="module" lang="ts">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import MaskedInput from './MaskedInput.svelte';
  import MaskedInputV2 from './MaskedInputV2.svelte';
  import {dollarMaskOption} from 'Utility/formatters/mask';

  export const meta = {
    title: 'Molecules/MaskedInput',
    component: MaskedInput,
  };
</script>

<Template let:args>
  <div dir="ltr" class="grid grid-cols-2 gap-8">
    <MaskedInputV2
      label="SSN/SIN"
      mask="000 - 00 - 0000"
      iMaskOptions={{overwrite: true}}
      placeholder="123 - 45 - 6789"
      {...args}
    />
    <MaskedInputV2
      label="SSN/SIN"
      mask="000 - 00 - 0000"
      iMaskOptions={{overwrite: true}}
      value="123456789"
      {...args}
    />
    <MaskedInputV2
      label="Income"
      iMaskOptions={dollarMaskOption()}
      unmask={true}
      placeholder="$100,000.00"
      {...args}
    />
    <MaskedInputV2
      label="Income (pre-filled)"
      iMaskOptions={dollarMaskOption()}
      unmask={true}
      value="50000"
      {...args}
    />
    <MaskedInputV2
      label="SSN/SIN"
      iMaskOptions={{mask: '000 - 00 - 0000', overwrite: true}}
      invalid={true}
      {...args}
    />
    <MaskedInputV2
      label="SSN/SIN"
      iMaskOptions={{mask: '000 - 00 - 0000', overwrite: true}}
      value="123456789"
      invalid={true}
      {...args}
    />
    <MaskedInputV2
      label="SSN/SIN"
      iMaskOptions={{mask: '000 - 00 - 0000', overwrite: true}}
      disabled={true}
      {...args}
    />
    <MaskedInputV2
      label="SSN/SIN"
      iMaskOptions={{mask: '000 - 00 - 0000', overwrite: true}}
      value="123456789"
      disabled={true}
      {...args}
    />
  </div>
</Template>

<Story name="Default" />
<Story name="Filled 40dp" args={{size: '40dp', style: 'filled'}} />
<Story name="Filled 56dp" args={{size: '56dp', style: 'filled'}} />
