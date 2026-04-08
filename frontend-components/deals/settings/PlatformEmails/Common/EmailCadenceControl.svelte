<script lang="ts">
  import {createEventDispatcher, onMount} from 'svelte';
  import Badge from 'Catalyst/components/Badge/Badge.svelte';
  import RadioButton from 'Catalyst/components/RadioButton/RadioButton.svelte';
  import {loadJourneySettings} from 'Store/deals/settings/PlatformEmails/journeySettingsStore';
  import {dealDetailsStore as dealDetails} from 'Store/deals/settings/PlatformEmails/settingsStore';

  export let value: string = 'static';
  export let relatedJourneyKey: string;
  export let canEditPlatformEmails: boolean = false;

  const dispatch = createEventDispatcher<{change: {value: string}}>();

  $: emailCadenceValue = value === 'dynamic' ? 'dynamic' : 'static';

  const handleChange = (value: string) => {
    dispatch('change', {value});
  };

  onMount(async () => {
    if (relatedJourneyKey) {
      await loadJourneySettings($dealDetails.id, relatedJourneyKey);
    }
  });
</script>

{#if canEditPlatformEmails}
  <div class="flex items-center gap-4 mt-2 ml-14 whitespace-nowrap">
    <RadioButton
      value="static"
      name="journey-flow"
      label="Static email"
      labelClass="text-[--palettes-slate-blue-400] text-xs font-medium leading-5"
      bind:group={emailCadenceValue}
      on:change={() => handleChange('static')}
    />
    <div class="flex gap-1">
      <RadioButton
        value="dynamic"
        name="journey-flow"
        label="Dynamic journey"
        labelClass="text-[--palettes-slate-blue-400] text-xs font-medium leading-5"
        bind:group={emailCadenceValue}
        on:change={() => handleChange('dynamic')}
      />
      <div class="inline-flex">
        <Badge
          label="Beta"
          semantic="info"
          leadingIcon
          leadingIconProps={{
            filled: false,
            name: 'bookmark',
            style: 'rounded',
            color: '',
          }}
        />
      </div>
    </div>
  </div>
{:else}
  <p
    class="mt-2 ml-2 text-xs font-medium leading-5 text-[--palettes-slate-blue-400]"
  >
    {emailCadenceValue === 'dynamic' ? 'Dynamic journey' : 'Static email'}
  </p>
{/if}
