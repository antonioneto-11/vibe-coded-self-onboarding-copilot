<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {LaunchChecklist} from '.';
  import {incompleteProgress} from 'Mocks/launchChecklist/launchChecklistMock';

  export const meta = {
    title: 'Molecules/Launch Checklist',
    component: LaunchChecklist,
  };
</script>

<Template>
  <LaunchChecklist progress={incompleteProgress} />
</Template>

<Story name="Overview" />
