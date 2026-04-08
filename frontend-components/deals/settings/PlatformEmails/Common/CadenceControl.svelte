<script lang="ts">
  import {ToggleSelect} from 'Catalyst/components/ToggleSelect';
  import Counter from 'Components/deals/settings/PlatformEmails/Common/Counter.svelte';
  import {createEventDispatcher} from 'svelte';

  const dispatchEvent = createEventDispatcher();

  export let reminderNumber: number = 1;
  export let reminderType: string = 'day';
  export let canEditPlatformEmails: boolean = false;

  const MIN_REMINDER_NUMBER = 1;

  const dispatchChange = () => {
    dispatchEvent('change', {reminderNumber, reminderType});
  };
</script>

{#if canEditPlatformEmails}
  <div class="inline-flex items-center justify-start gap-2 h-7">
    <Counter
      bind:value={reminderNumber}
      minValue={MIN_REMINDER_NUMBER}
      on:change={dispatchChange}
    />
    <ToggleSelect
      name="reminder-type"
      bind:value={reminderType}
      options={[
        {value: 'day', label: 'Day'},
        {value: 'week', label: 'Week'},
      ]}
      on:change={dispatchChange}
      data-testid="reminder-type-toggle"
    />
  </div>
{:else}
  <div
    class="inline-flex items-center justify-start gap-2 h-7 text-sm text-gray-500"
  >
    {reminderNumber}
    {reminderType.charAt(0).toUpperCase() +
      reminderType.slice(1)}{reminderNumber > 1 ? 's' : ''}
  </div>
{/if}
