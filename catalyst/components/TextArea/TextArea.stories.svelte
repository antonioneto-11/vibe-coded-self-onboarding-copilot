<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {TextArea} from '.';

  export const meta = {
    title: 'Molecules/TextArea',
    component: TextArea,
  };
</script>

<Template>
  <div dir="ltr" class="grid grid-cols-4 gap-3">
    <TextArea label="Email" />
    <TextArea
      value="This is a description test"
      placeholder="Description here"
      label="Description"
    />
    <TextArea placeholder="Description here" label="Description" />
    <TextArea placeholder="Description here" />
    <TextArea label="Description" disabled />
    <TextArea
      value="This is a description test"
      placeholder="Description here"
      label="Description"
      disabled
    />
    <TextArea placeholder="Description here" label="Description" disabled />
    <TextArea placeholder="Description here" disabled />
    <TextArea label="Description" invalid />
    <TextArea
      value="This is a description test"
      placeholder="Description here"
      label="Description"
      invalid
    />
    <TextArea placeholder="Description here" label="Description" invalid />
    <TextArea placeholder="Description here" invalid />
  </div>
</Template>

<Story name="Overview" />
