<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {Icon} from '.';

  export const meta = {
    title: 'Molecules/Icon',
    component: Icon,
  };
</script>

<Template>
  <div class="space-y-4">
    <div class="flex items-center space-x-4">
      <Icon density="compact" name="skull" size="16dp" />
      <Icon density="compact" name="skull" size="20dp" />
      <Icon density="compact" name="skull" size="24dp" />
      <Icon density="compact" name="skull" size="40dp" />
      <Icon density="compact" name="skull" size="48dp" />
    </div>
    <div class="flex items-center space-x-4">
      <Icon density="default" name="skull" size="16dp" />
      <Icon density="default" name="skull" size="20dp" />
      <Icon density="default" name="skull" size="24dp" />
      <Icon density="default" name="skull" size="40dp" />
      <Icon density="default" name="skull" size="48dp" />
    </div>
    <div class="flex items-center space-x-4">
      <Icon density="compact" name="dot" size="16dp" />
      <Icon density="compact" name="dot" size="20dp" />
      <Icon density="compact" name="dot" size="24dp" />
      <Icon density="compact" name="dot" size="40dp" />
      <Icon density="compact" name="dot" size="48dp" />
    </div>
    <div class="flex items-center space-x-4">
      <Icon density="default" name="dot" size="16dp" />
      <Icon density="default" name="dot" size="20dp" />
      <Icon density="default" name="dot" size="24dp" />
      <Icon density="default" name="dot" size="40dp" />
      <Icon density="default" name="dot" size="48dp" />
    </div>
  </div>
</Template>

<Story name="Overview" />
