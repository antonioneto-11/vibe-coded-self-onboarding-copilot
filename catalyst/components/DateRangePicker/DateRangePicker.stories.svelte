<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {DateRangePicker} from '.';

  export const meta = {
    title: 'Molecules/DateRangePicker',
    component: DateRangePicker,
  };
</script>

<Template>
  <div dir="ltr">
    <DateRangePicker startDate="2024-09-03" endDate="2024-09-12" isOpen />
  </div>
</Template>

<Story name="Overview" />
