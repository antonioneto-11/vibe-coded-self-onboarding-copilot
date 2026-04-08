<script lang="ts">
  import {onMount} from 'svelte';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import ToggleInputWrapper from './ToggleInputWrapper.svelte';
  import ToggleFrequency from './ToggleFrequency.svelte';

  type Preference = {
    id: string;
    label: string;
    email: boolean;
    email_frequency: string;
    has_email_frequency: boolean;
    description?: string;
  };

  export let preferences: Preference[];
  $: allMessagesEnabled = preferences.every(preference => preference.email);

  const toggleAllMessages = () => {
    allMessagesEnabled = !allMessagesEnabled;

    for (const preference in preferences) {
      preferences[preference].email = allMessagesEnabled;
    }
  };

  onMount(() => {
    for (const preference in preferences) {
      if (Object.prototype.hasOwnProperty.call(preferences, preference)) {
        const element = preferences[preference];

        const hasFrequency = ['daily', 'weekly'].includes(
          element.email_frequency
        );

        // Persists the email enabler when the email frequency is daily or weekly
        preferences[preference].email = element.email || hasFrequency;
      }
    }
  });
</script>

<CatalystApp>
  <div class="container-wrapper">
    <ToggleInputWrapper
      title="All messages"
      name="all-messages"
      isChecked={allMessagesEnabled}
      on:toggle={() => toggleAllMessages()}
    />

    {#each preferences as preference, idx}
      {@const defaultName = `user[message_preferences_attributes][${idx}]`}

      <input
        type="hidden"
        name="{defaultName}[id]"
        value={preference.id}
        data-testid="input-{defaultName}[id]"
      />

      <div class="flex justify-between items-center">
        <ToggleInputWrapper
          name="{defaultName}[email]"
          title={preference.label}
          subText={preference.description}
          bind:isChecked={preference.email}
        />

        {#if preference.has_email_frequency && preference.email}
          <div class="flex items-center gap-3">
            <p class="frequency-text">Send every</p>
            <ToggleFrequency
              name="{defaultName}[email_frequency]"
              selectedFrequency={preference.email_frequency}
            />
          </div>
        {:else}
          <input
            type="hidden"
            name="{defaultName}[email_frequency]"
            value="never"
            data-testid="input-{defaultName}[email_frequency]"
          />
        {/if}
      </div>
    {/each}
  </div>
</CatalystApp>

<style lang="scss">
  .container-wrapper {
    & :global(.toggle-container) {
      padding: 0.5rem;

      & :global(.sub-text) {
        color: #667085;
      }
    }

    .frequency-text {
      color: var(--Gray-600, #475467);
      font-size: 0.75rem;
      font-style: normal;
      font-weight: 500;
      line-height: 1.25rem;
    }
  }
</style>
