<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {FormControl} from '.';

  export const meta = {
    title: 'Molecules/FormControl',
    component: FormControl,
  };
</script>

<script lang="ts">
  import Form from 'Components/Common/FormManager/Form.svelte';
  import {TextInput} from 'Catalyst/components/TextInput';
  import {MaskedInputV2} from 'Catalyst/components/MaskedInput';
  import * as yup from 'yup';
  import {writable} from 'svelte/store';
  import {validateTIN} from 'Utility/commons/validateTIN';
  import {DateInputV2} from 'Catalyst/components/DateInput';
  import {validateLegalAge} from 'Utility/commons/validateLegalAge';

  let errorList = writable({});

  const name: string = 'Email 40dp';
  const name2: string = 'Email 56dp';
  const nameMaskedInput: string = 'Masked Input 40dp';

  let value: string = '';
  const nameDateInput: string = 'DateInput 40dp';

  const validationSchema = yup.object().shape({
    [name]: yup.string().email().label(name),
    [name2]: yup.string().email().label(name2),
    [nameMaskedInput]: yup
      .string()
      .label(nameMaskedInput)
      .test('invalid', 'Please enter a valid TIN', value => {
        return validateTIN(value, 'US');
      }),
    [nameDateInput]: yup
      .string()
      .label(nameDateInput)
      .test('illegal-age', 'You must be 18 or older.', validateLegalAge),
  });
</script>

<Template let:args>
  <Form
    validateOnBlur
    id="from-control-wrapper"
    schema={validationSchema}
    bind:errorList
  >
    <h3 class="text-lg font-semibold mb-4">Default Variants (40dp)</h3>
    <FormControl {...args} size="40dp">
      <TextInput
        id={args.forName}
        name={args.forName}
        invalid={$errorList[args.forName]}
        size="40dp"
        style={args.style}
      />
    </FormControl>

    <FormControl
      helperText="Please enter your age"
      forName={nameDateInput}
      size="40dp"
    >
      <DateInputV2
        id={nameDateInput}
        name={nameDateInput}
        invalid={$errorList[nameDateInput]}
        size="40dp"
        style={args.style}
        labelText="Date of birth"
      />
    </FormControl>

    <h3 class="text-lg font-semibold mb-4 mt-8">Custom Variants (56dp)</h3>
    <FormControl {...args} size="56dp" forName={name2}>
      <TextInput
        id={name2}
        name={name2}
        invalid={$errorList[name2]}
        size="56dp"
        style={args.style}
      />
    </FormControl>

    <h3 class="text-lg font-semibold mb-4 mt-8">Masked Input (40dp)</h3>
    <FormControl
      helperText="Please enter your TIN"
      size="40dp"
      forName={nameMaskedInput}
    >
      <MaskedInputV2
        id={nameMaskedInput}
        name={nameMaskedInput}
        mask="000 - 00 - 0000"
        invalid={$errorList[nameMaskedInput]}
        size="40dp"
        style={args.style}
        bind:value
      />
    </FormControl>
  </Form>
</Template>

<Story
  name="Default with helperText"
  args={{forName: name, helperText: 'Please enter your email'}}
/>

<Story name="Default without helperText" args={{forName: name}} />
<Story
  name="Filled with helperText"
  args={{forName: name, helperText: 'Please enter your email', style: 'filled'}}
/>
<Story
  name="Filled without helperText"
  args={{forName: name, style: 'filled'}}
/>
