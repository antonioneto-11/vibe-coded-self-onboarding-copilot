<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {PhoneInput} from '.';

  export const meta = {
    title: 'Molecules/PhoneInput',
    component: PhoneInput,
  };
</script>

<Template let:args>
  <div dir="ltr" class="grid grid-cols-3 gap-8 pb-16">
    <PhoneInput
      placeholder="Enter a phone number"
      initialCountry="us"
      {...args}
    />
    <PhoneInput
      placeholder="Enter a phone number"
      initialCountry="in"
      {...args}
    />
    <PhoneInput
      placeholder="Enter a phone number"
      initialCountry="gn"
      {...args}
    />

    <PhoneInput label="Phone Input" initialCountry="us" {...args} />
    <PhoneInput label="Phone Input" initialCountry="in" {...args} />
    <PhoneInput label="Phone Input" initialCountry="gn" {...args} />

    <PhoneInput
      label="Phone Input"
      initialCountry="us"
      {...args}
      value="+1 202 555 0125"
    />
    <PhoneInput
      label="Phone Input"
      initialCountry="in"
      {...args}
      value="+91 9876543210"
    />
    <PhoneInput
      placeholder="Enter a phone number"
      label="Phone Input"
      initialCountry="gn"
      {...args}
      value="+224 664223303"
    />

    <PhoneInput
      placeholder="Enter a phone number"
      invalid
      initialCountry="us"
      {...args}
    />

    <PhoneInput label="Phone Input" invalid initialCountry="in" {...args} />
    <PhoneInput label="Phone Input" invalid initialCountry="gn" {...args} />

    <PhoneInput label="Phone Input" invalid initialCountry="us" {...args} />

    <PhoneInput
      placeholder="Enter a phone number"
      invalid
      initialCountry="in"
      {...args}
    />
    <PhoneInput
      placeholder="Enter a phone number"
      invalid
      initialCountry="gn"
      {...args}
    />

    <PhoneInput
      label="Phone Input"
      invalid
      initialCountry="us"
      {...args}
      value="+1 202 555 0125"
    />

    <PhoneInput
      label="Phone Input"
      invalid
      initialCountry="in"
      {...args}
      value="+91 9876543210"
    />
    <PhoneInput
      placeholder="Enter a phone number"
      invalid
      label="Phone Input"
      initialCountry="gn"
      {...args}
      value="+224 664223303"
    />

    <PhoneInput
      placeholder="Enter a phone number"
      disabled
      initialCountry="us"
      {...args}
    />
    <PhoneInput
      placeholder="Enter a phone number"
      disabled
      initialCountry="in"
      {...args}
    />
    <PhoneInput
      placeholder="Enter a phone number"
      disabled
      initialCountry="gn"
      {...args}
    />

    <PhoneInput
      label="Phone Input"
      disabled
      initialCountry="us"
      {...args}
      value="+1 202 555 0125"
    />
    <PhoneInput
      label="Phone Input"
      disabled
      initialCountry="in"
      {...args}
      value="+91 9876543210"
    />
    <PhoneInput
      placeholder="Enter a phone number"
      disabled
      label="Phone Input"
      initialCountry="gn"
      {...args}
      value="+224 664223303"
    />
  </div>
</Template>

<Story name="Default" args={{}} />
<Story name="Filled 40dp" args={{size: '40dp', style: 'filled'}} />
<Story name="Filled 56dp" args={{size: '56dp', style: 'filled'}} />
