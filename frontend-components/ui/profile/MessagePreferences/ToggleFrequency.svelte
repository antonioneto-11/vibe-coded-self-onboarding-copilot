<script lang="ts">
  import {onMount} from 'svelte';
  import {ToggleSelect} from 'Catalyst/components/ToggleSelect';

  const dailyFrequency = 'daily';
  const weeklyFrequency = 'weekly';

  export let name: string;
  export let selectedFrequency = dailyFrequency;

  onMount(() => {
    if (![dailyFrequency, weeklyFrequency].includes(selectedFrequency)) {
      selectedFrequency = dailyFrequency;
    }
  });
</script>

<div>
  <input
    type="hidden"
    {name}
    value={selectedFrequency}
    data-testid="input-{name}"
  />

  <ToggleSelect
    name="frequency"
    bind:value={selectedFrequency}
    options={[
      {value: dailyFrequency, label: 'Day'},
      {value: weeklyFrequency, label: 'Week'},
    ]}
  />
</div>
