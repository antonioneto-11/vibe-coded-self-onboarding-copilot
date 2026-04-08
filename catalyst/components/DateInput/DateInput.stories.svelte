<script context="module" lang="ts">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {DateInput, DateInputV2} from '.';
  import {getLocalTimeZone, today} from '@internationalized/date';

  export const meta = {
    title: 'Molecules/DateInput',
    component: DateInput,
  };
</script>

<script lang="ts">
  let date = '';

  const handleChange = (
    event: CustomEvent<{
      date: string;
      formattedDate: string | undefined;
      segments: {day: number; month: number; year: number};
    }>
  ) => {
    console.log(event.detail);
  };
</script>

<Template let:args>
  <div dir="ltr" class="grid grid-cols-4 gap-8">
    <DateInput
      labelText="Date"
      bind:value={date}
      on:change={handleChange}
      format="Do, MMMM YYYY"
      data-testid="date-input-label"
      maxValue={today(getLocalTimeZone()).subtract({years: 18})}
      {...args}
    />
    <DateInputV2 labelText="Date" value="2025/03/21" {...args} />
    <DateInputV2 labelText="Date" floating {...args} />
    <DateInputV2 labelText="Date" disabled {...args} />

    <DateInputV2 labelText="Date" invalid {...args} />
    <DateInputV2 labelText="Date" invalid value="2025-03-21" {...args} />
    <DateInputV2 labelText="Date" floating invalid {...args} />
    <DateInputV2 labelText="Date" disabled invalid {...args} />

    <DateInputV2 labelText="Date" disabled {...args} />
    <DateInputV2 labelText="Date" disabled value="2025-Jan-21" {...args} />
    <DateInputV2 labelText="Date" floating disabled {...args} />
    <DateInputV2 labelText="Date" disabled {...args} />
  </div>
</Template>

<Story name="Default" />
<Story name="Filled with 40dp" args={{size: '40dp', style: 'filled'}} />
<Story name="Filled with 56dp" args={{size: '56dp', style: 'filled'}} />
