<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {SectionHeader} from '.';

  export const meta = {
    title: 'Molecules/Launch Checklist/Section Header',
    component: SectionHeader,
  };
</script>

<Template>
  <div class="flex gap-x-6">
    <div>
      <div class="mb-2">
        <SectionHeader
          label="Settings"
          completed
          count={10}
          total={10}
          selected
        />
      </div>
      <div class="mb-2">
        <SectionHeader label="Settings" completed count={10} total={10} />
      </div>
      <div class="mb-2">
        <SectionHeader
          label="Settings"
          completed
          count={10}
          total={10}
          disabled
        />
      </div>
      <div class="mb-2">
        <SectionHeader
          label="Settings"
          completed
          count={10}
          total={10}
          topConnector
        />
      </div>
      <div class="mb-2">
        <SectionHeader
          label="Settings"
          completed
          count={10}
          total={10}
          topConnector
          bottomConnector
        />
      </div>
      <div class="mb-2">
        <SectionHeader
          label="Settings"
          completed
          count={10}
          total={10}
          bottomConnector
        />
      </div>
    </div>
    <div>
      <div class="mb-2">
        <SectionHeader
          label="Settings"
          completed={false}
          count={1}
          total={10}
          selected
        />
      </div>
      <div class="mb-2">
        <SectionHeader
          label="Settings"
          completed={false}
          count={1}
          total={10}
        />
      </div>
      <div class="mb-2">
        <SectionHeader
          label="Settings"
          completed={false}
          count={1}
          total={10}
          disabled
        />
      </div>
      <div class="mb-2">
        <SectionHeader
          label="Settings"
          completed={false}
          count={5}
          total={10}
          topConnector
        />
      </div>
      <div class="mb-2">
        <SectionHeader
          label="Settings"
          count={1}
          total={10}
          topConnector
          bottomConnector
        />
      </div>
      <div class="mb-2">
        <SectionHeader label="Settings" count={1} total={10} bottomConnector />
      </div>
    </div>
  </div>
</Template>

<Story name="Overview" />
