<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {InputButton} from '.';
  import {TextInput} from 'Catalyst/components/TextInput';
  import MaskedInput from 'Catalyst/components/MaskedInput/MaskedInput.svelte';
  import {dollarMaskOption} from 'Utility/formatters/mask';

  export const meta = {
    title: 'Molecules/BaseInput/InputButton',
    component: InputButton,
  };
</script>

<Template>
  <div class="flex flex-row gap-10">
    <div class="flex flex-col items-start space-y-4 mt-2">
      <InputButton label="Search" leadingIcon="keyboard_return" />
      <InputButton label="Search" leadingIcon="keyboard_return" disabled />
      <InputButton label="Search" leadingIcon="keyboard_return" size="48dp" />
      <InputButton
        label="Search"
        leadingIcon="keyboard_return"
        size="48dp"
        disabled
      />
    </div>
    <div class="flex flex-col items-start space-y-4">
      <TextInput
        value="john_doe@mail.com"
        placeholder="placeholder@mail.com"
        label="Email"
        size="40dp"
      >
        <InputButton
          label="Search"
          leadingIcon="keyboard_return"
          slot="suffix"
        />
      </TextInput>
      <TextInput
        value="john_doe@mail.com"
        placeholder="placeholder@mail.com"
        label="Email"
        size="40dp"
        disabled
      >
        <InputButton
          label="Search"
          leadingIcon="keyboard_return"
          slot="suffix"
          disabled
        />
      </TextInput>
      <TextInput
        value="john_doe@mail.com"
        placeholder="placeholder@mail.com"
        label="Email"
        size="56dp"
      >
        <InputButton
          label="Search"
          leadingIcon="keyboard_return"
          slot="suffix"
        />
      </TextInput>
      <TextInput
        value="john_doe@mail.com"
        placeholder="placeholder@mail.com"
        label="Email"
        size="56dp"
        disabled
      >
        <InputButton
          label="Search"
          leadingIcon="keyboard_return"
          slot="suffix"
          disabled
        />
      </TextInput>
      <MaskedInput
        label="Income"
        iMaskOptions={dollarMaskOption()}
        unmask={true}
        placeholder="$100,000.00"
      >
        <InputButton
          label="Search"
          leadingIcon="keyboard_return"
          slot="suffix"
        />
      </MaskedInput>
      <MaskedInput
        label="Income"
        iMaskOptions={dollarMaskOption()}
        unmask={true}
        placeholder="$100,000.00"
        disabled
      >
        <InputButton
          label="Search"
          leadingIcon="keyboard_return"
          slot="suffix"
          disabled
        />
      </MaskedInput>
    </div>
  </div>
</Template>

<Story name="Overview" />
