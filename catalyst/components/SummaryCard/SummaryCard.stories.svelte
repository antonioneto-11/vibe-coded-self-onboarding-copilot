<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {SummaryCard} from '.';

  export const meta = {
    title: 'Organisms/SummaryCard',
    component: SummaryCard,
  };
</script>

<script lang="ts">
  const handleClick = () => {
    alert('Card clicked!');
  };
</script>

<Template>
  <div class="space-y-6 p-6 bg-slate-100">
    <h3 class="text-lg font-semibold text-slate-700">Priority Variants</h3>
    <div class="flex flex-wrap gap-4">
      <SummaryCard
        title="Payment"
        value="12"
        valueLabel="Wire"
        annotations={['$210K', '7D']}
        priority="high"
      />
      <SummaryCard
        title="Verification"
        value="8"
        valueLabel="Pending"
        annotations={['$85K', '3D']}
        priority="medium"
      />
      <SummaryCard
        title="Completed"
        value="45"
        valueLabel="Investors"
        annotations={['$1.2M']}
        priority="low"
      />
    </div>

    <h3 class="text-lg font-semibold text-slate-700 mt-8">
      Interactive (with onClick)
    </h3>
    <div class="flex flex-wrap gap-4">
      <SummaryCard
        title="Payment"
        value="12"
        valueLabel="Wire"
        annotations={['$210K', '7D']}
        priority="high"
        onClick={handleClick}
      />
      <SummaryCard
        title="Verification"
        value="8"
        valueLabel="Pending"
        annotations={['$85K', '3D']}
        priority="medium"
        onClick={handleClick}
      />
    </div>

    <h3 class="text-lg font-semibold text-slate-700 mt-8">
      Interactive (with href)
    </h3>
    <div class="flex flex-wrap gap-4">
      <SummaryCard
        title="Payment"
        value="12"
        valueLabel="Wire"
        annotations={['$210K', '7D']}
        priority="high"
        href="#payment"
      />
      <SummaryCard
        title="Verification"
        value="8"
        valueLabel="Pending"
        annotations={['$85K', '3D']}
        priority="medium"
        href="#verification"
      />
    </div>

    <h3 class="text-lg font-semibold text-slate-700 mt-8">No Annotations</h3>
    <div class="flex flex-wrap gap-4">
      <SummaryCard
        title="Total"
        value="156"
        valueLabel="Investors"
        priority="low"
      />
    </div>

    <h3 class="text-lg font-semibold text-slate-700 mt-8">No Priority</h3>
    <div class="flex flex-wrap gap-4">
      <SummaryCard title="Total" value="156" valueLabel="Investors" />
    </div>
  </div>
</Template>

<Story name="Overview" />
