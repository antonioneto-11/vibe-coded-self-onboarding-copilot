<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {Checkbox} from '.';

  export const meta = {
    title: 'Molecules/Checkbox',
    component: Checkbox,
  };
</script>

<Template>
  <div class="flex-row space-y-3">
    <div class="flex-row space-y-1">
      <Checkbox data-testid="card-test-id-component" />
      <Checkbox data-testid="card-test-id-component" checked label="Checked" />
      <Checkbox
        data-testid="card-test-id-component"
        disabled
        label="Disabled"
      />
      <Checkbox
        data-testid="card-test-id-component"
        checked
        disabled
        label="Checked & Disabled"
      />
    </div>

    <div class="flex-row space-y-1">
      <Checkbox
        data-testid="card-test-id-component"
        indeterminate
        label="Indeterminate"
      />
      <Checkbox
        data-testid="card-test-id-component"
        indeterminate
        disabled
        label="Indeterminate & Disabled"
      />
      <Checkbox
        data-testid="card-test-id-component"
        invalid
        indeterminate
        label="Indeterminate & Invalid"
      />
    </div>

    <div class="flex-row space-y-1">
      <Checkbox data-testid="card-test-id-component" invalid label="Invalid" />
      <Checkbox
        data-testid="card-test-id-component"
        invalid
        checked
        label="Checked & Invalid"
      />
      <Checkbox
        data-testid="card-test-id-component"
        invalid
        disabled
        label="Invalid & Disabled"
      />
      <Checkbox
        data-testid="card-test-id-component"
        invalid
        checked
        disabled
        label="Invalid & Checked & Disabled"
      />
    </div>
  </div>
</Template>

<Story name="Overview" />
