<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {JourneyWorkflow} from '.';

  export const meta = {
    title: 'Molecules/Journey Workflow',
    component: JourneyWorkflow,
  };

  const workflowData = [
    {
      type: 'trigger',
      subject: 'Trigger flow',
    },
    {
      type: 'wait',
      title: '1 hour wait',
    },
    {
      type: 'email',
      subject: 'Welcome series email #1',
      customized: false,
    },
    {
      type: 'wait',
      title: '1 day wait',
    },
    {
      type: 'email',
      subject: 'Welcome series email #2',
    },
    {
      type: 'wait',
      title: '1 day wait',
    },
    {
      type: 'email',
      subject: 'Welcome series email #3',
    },
    {
      type: 'wait',
      title: '1 day wait',
    },
    {
      type: 'email',
      subject: 'Welcome series email #4',
    },
  ];
</script>

<script>
  const handleEditNode = node => {
    console.log('Edit node clicked:', node);
  };

  const handlePreviewNode = node => {
    console.log('Preview node clicked:', node);
  };
</script>

<Template>
  <div class="space-y-4 p-4 bg-gray-100">
    <JourneyWorkflow
      {workflowData}
      onEditNode={handleEditNode}
      onPreviewNode={handlePreviewNode}
      isEditable={true}
    />
  </div>
</Template>

<Story name="Overview" />

<Story name="With infinite loop">
  <div class="space-y-4 p-4 bg-gray-100">
    <JourneyWorkflow
      {workflowData}
      showInfiniteLoop={true}
      onEditNode={handleEditNode}
      onPreviewNode={handlePreviewNode}
      isEditable={true}
    />
  </div>
</Story>
