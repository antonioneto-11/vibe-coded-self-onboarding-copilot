<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {Button} from '.';

  export const meta = {
    title: 'Molecules/Button',
    component: Button,
    argTypes: {
      label: {
        control: 'text',
        description: 'The text label displayed on the button',
      },
      leadingIcon: {
        control: 'text',
        description: 'Icon name to display before the label',
      },
      trailingIcon: {
        control: 'text',
        description: 'Icon name to display after the label',
      },
      size: {
        control: 'select',
        options: ['24dp', '32dp', '36dp', '40dp', '48dp', '56dp'],
        description: 'The size of the button',
      },
      style: {
        control: 'select',
        options: ['filled', 'outlined', 'text', 'tonal'],
        description: 'The visual style of the button',
      },
      semantic: {
        control: 'select',
        options: ['brand', 'neutral', 'info', 'error', 'warning', 'success'],
        description: 'The semantic color scheme of the button',
      },
      disabled: {
        control: 'boolean',
        description: 'Whether the button is disabled',
      },
      href: {
        control: 'text',
        description: 'URL to navigate to when clicked (makes button a link)',
      },
      target: {
        control: 'text',
        description: 'Target attribute for the link (e.g., "_blank")',
      },
      labelClass: {
        control: 'object',
        description: 'CSS classes to apply to the label',
      },
      class: {
        control: 'text',
        description: 'CSS classes to apply to the button',
      },
    },
  };
</script>

<!-- Default template for interactive stories -->
<Template let:args>
  <div class="p-4">
    <Button
      {...args}
      leadingIcon={args.leadingIcon === 'None' ? '' : args.leadingIcon}
      trailingIcon={args.trailingIcon === 'None' ? '' : args.trailingIcon}
    />
  </div>
</Template>

<!-- This story uses the default template and will be interactive -->
<Story
  name="Interactive"
  args={{
    label: 'Label',
    leadingIcon: 'None',
    trailingIcon: 'None',
    size: '40dp',
    style: 'filled',
    semantic: 'brand',
    disabled: false,
    href: '',
    target: '',
    labelClass: {class: ''},
    class: '',
  }}
/>

<!-- These stories define their own content and do not use the default template -->
<Story name="Sizes">
  <div class="p-4 space-y-2">
    <h3 class="font-bold">Sizes</h3>
    <div class="flex items-center space-x-4">
      <Button label="24dp" size="24dp" style="filled" />
      <Button label="32dp" size="32dp" style="filled" />
      <Button label="36dp" size="36dp" style="filled" />
      <Button label="40dp" size="40dp" style="filled" />
      <Button label="48dp" size="48dp" style="filled" />
      <Button label="56dp" size="56dp" style="filled" />
    </div>
  </div>
</Story>

<Story name="Styles">
  <div class="p-4 space-y-2">
    <h3 class="font-bold">Styles</h3>
    <div class="flex items-center space-x-4">
      <Button label="Filled" style="filled" />
      <Button label="Outlined" style="outlined" />
      <Button label="Text" style="text" />
      <Button label="Tonal" style="tonal" />
    </div>
  </div>
</Story>

<Story name="Semantic">
  <div class="p-4 space-y-4">
    <h3 class="font-bold">Semantic Colors</h3>

    <div class="space-y-2">
      <h4 class="font-medium">Filled</h4>
      <div class="flex items-center space-x-4">
        <Button label="Brand" semantic="brand" style="filled" />
        <Button label="Neutral" semantic="neutral" style="filled" />
        <Button label="Info" semantic="info" style="filled" />
        <Button label="Error" semantic="error" style="filled" />
        <Button label="Warning" semantic="warning" style="filled" />
        <Button label="Success" semantic="success" style="filled" />
      </div>
    </div>

    <div class="space-y-2">
      <h4 class="font-medium">Outlined</h4>
      <div class="flex items-center space-x-4">
        <Button label="Brand" semantic="brand" style="outlined" />
        <Button label="Neutral" semantic="neutral" style="outlined" />
        <Button label="Info" semantic="info" style="outlined" />
        <Button label="Error" semantic="error" style="outlined" />
        <Button label="Warning" semantic="warning" style="outlined" />
        <Button label="Success" semantic="success" style="outlined" />
      </div>
    </div>

    <div class="space-y-2">
      <h4 class="font-medium">Tonal</h4>
      <div class="flex items-center space-x-4">
        <Button label="Brand" semantic="brand" style="tonal" />
        <Button label="Neutral" semantic="neutral" style="tonal" />
        <Button label="Info" semantic="info" style="tonal" />
        <Button label="Error" semantic="error" style="tonal" />
        <Button label="Warning" semantic="warning" style="tonal" />
        <Button label="Success" semantic="success" style="tonal" />
      </div>
    </div>

    <div class="space-y-2">
      <h4 class="font-medium">Text</h4>
      <div class="flex items-center space-x-4">
        <Button label="Brand" semantic="brand" style="text" />
        <Button label="Neutral" semantic="neutral" style="text" />
        <Button label="Info" semantic="info" style="text" />
        <Button label="Error" semantic="error" style="text" />
        <Button label="Warning" semantic="warning" style="text" />
        <Button label="Success" semantic="success" style="text" />
      </div>
    </div>
  </div>
</Story>

<Story name="With Icons">
  <div class="p-4 space-y-2">
    <h3 class="font-bold">With Icons</h3>
    <div class="flex items-center space-x-4">
      <Button
        label="Leading Icon"
        leadingIcon="local_fire_department"
        style="filled"
      />
      <Button
        label="Trailing Icon"
        trailingIcon="local_fire_department"
        style="filled"
      />
      <Button
        label="Both Icons"
        leadingIcon="local_fire_department"
        trailingIcon="local_fire_department"
        style="filled"
      />
    </div>
  </div>
</Story>

<Story name="Disabled States">
  <div class="p-4 space-y-4">
    <h3 class="font-bold">Disabled States - All Style Variants</h3>

    <div class="space-y-2">
      <h4 class="font-medium">Filled (Disabled)</h4>
      <div class="flex items-center space-x-4">
        <Button label="Brand" semantic="brand" style="filled" disabled />
        <Button label="Neutral" semantic="neutral" style="filled" disabled />
        <Button label="Info" semantic="info" style="filled" disabled />
        <Button label="Error" semantic="error" style="filled" disabled />
        <Button label="Warning" semantic="warning" style="filled" disabled />
        <Button label="Success" semantic="success" style="filled" disabled />
      </div>
    </div>

    <div class="space-y-2">
      <h4 class="font-medium">Outlined (Disabled)</h4>
      <div class="flex items-center space-x-4">
        <Button label="Brand" semantic="brand" style="outlined" disabled />
        <Button label="Neutral" semantic="neutral" style="outlined" disabled />
        <Button label="Info" semantic="info" style="outlined" disabled />
        <Button label="Error" semantic="error" style="outlined" disabled />
        <Button label="Warning" semantic="warning" style="outlined" disabled />
        <Button label="Success" semantic="success" style="outlined" disabled />
      </div>
    </div>

    <div class="space-y-2">
      <h4 class="font-medium">Tonal (Disabled)</h4>
      <div class="flex items-center space-x-4">
        <Button label="Brand" semantic="brand" style="tonal" disabled />
        <Button label="Neutral" semantic="neutral" style="tonal" disabled />
        <Button label="Info" semantic="info" style="tonal" disabled />
        <Button label="Error" semantic="error" style="tonal" disabled />
        <Button label="Warning" semantic="warning" style="tonal" disabled />
        <Button label="Success" semantic="success" style="tonal" disabled />
      </div>
    </div>

    <div class="space-y-2">
      <h4 class="font-medium">Text (Disabled)</h4>
      <div class="flex items-center space-x-4">
        <Button label="Brand" semantic="brand" style="text" disabled />
        <Button label="Neutral" semantic="neutral" style="text" disabled />
        <Button label="Info" semantic="info" style="text" disabled />
        <Button label="Error" semantic="error" style="text" disabled />
        <Button label="Warning" semantic="warning" style="text" disabled />
        <Button label="Success" semantic="success" style="text" disabled />
      </div>
    </div>

    <div class="space-y-2">
      <h4 class="font-medium">With Icons (Disabled)</h4>
      <div class="flex items-center space-x-4">
        <Button
          label="Filled"
          leadingIcon="local_fire_department"
          style="filled"
          semantic="brand"
          disabled
        />
        <Button
          label="Outlined"
          leadingIcon="local_fire_department"
          style="outlined"
          semantic="info"
          disabled
        />
        <Button
          label="Tonal"
          leadingIcon="local_fire_department"
          style="tonal"
          semantic="warning"
          disabled
        />
        <Button
          label="Text"
          leadingIcon="local_fire_department"
          style="text"
          semantic="success"
          disabled
        />
      </div>
    </div>
  </div>
</Story>
