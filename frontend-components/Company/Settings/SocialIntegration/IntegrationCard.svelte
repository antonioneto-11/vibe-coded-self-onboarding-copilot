<script lang="ts">
  import {Card} from 'Catalyst/components/Card';
  import {Button} from 'Catalyst/components/Button';
  import {SectionNotice} from 'Catalyst/components/SectionNotice';
  import Spinner from 'Components/Common/Spinner.svelte';

  export let platform: 'facebook' | 'twitter';
  export let title: string;
  export let description: string;
  export let connectLabel: string;
  export let note: string;
  export let brandColor: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let icon: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let integration: any;
  export let error: string | null;
  export let loading: boolean;
  export let onConnect: () => Promise<void>;
  export let onDisconnect: () => Promise<void>;
</script>

<Card elevation={1} class="integration-card">
  <div class="card-header">
    <div class="platform-icon" style="color: {brandColor}">
      {#if icon}
        <svelte:component this={icon} />
      {/if}
    </div>
    <h3 class="platform-title">{title}</h3>
  </div>

  <p class="card-description">{description}</p>

  {#if error}
    <SectionNotice semantic="error" message={error} class="mb-4" />
  {/if}

  {#if integration}
    {#if integration.expired}
      <SectionNotice semantic="error" class="mb-4">
        <strong>Token Expired:</strong> Your {title} connection has expired. Please
        reconnect to continue displaying posts.
      </SectionNotice>
    {/if}

    <div class="connected-state">
      <div class="integration-info">
        <div class="connection-details">
          <strong>Connected to:</strong>
          <span class="connection-name">
            {#if platform === 'twitter'}@{/if}{integration.page_name}
          </span>
          {#if integration.token_expires_at && platform !== 'twitter'}
            <span class="expiry-date">
              Expires:
              {new Date(integration.token_expires_at).toLocaleDateString()}
            </span>
          {/if}
        </div>
      </div>
      <Button
        label="Disconnect"
        style="outlined"
        semantic="neutral"
        size="sm"
        on:click={onDisconnect}
      />
    </div>
  {:else}
    <Button
      style="filled"
      semantic="brand"
      size="lg"
      on:click={onConnect}
      disabled={loading}
      class="connect-button"
    >
      {#if loading}
        <div class="flex items-center gap-2">
          <Spinner size="sm" />
          <span>Connecting...</span>
        </div>
      {:else}
        {connectLabel}
      {/if}
    </Button>
  {/if}

  {#if note}
    <SectionNotice semantic="info" class="mt-6">
      <strong>Note:</strong>
      {note}
    </SectionNotice>
  {/if}
</Card>

<style>
  .integration-card {
    padding: 1.5rem;
  }

  .card-header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 0.75rem;
  }

  .platform-icon {
    width: 2rem;
    height: 2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .platform-icon :global(svg) {
    width: 100%;
    height: 100%;
  }

  .platform-title {
    font-size: 1.25rem;
    font-weight: 600;
    margin: 0;
    color: #1f2937;
  }

  .card-description {
    color: #6b7280;
    margin-bottom: 1.5rem;
    font-size: 0.875rem;
  }

  .connected-state {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1.25rem;
    background-color: #f3f4f6;
    border-radius: 0.5rem;
    border: 1px solid #e5e7eb;
    gap: 1rem;
  }

  .integration-info {
    flex: 1;
  }

  .connection-details {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .connection-name {
    font-weight: 600;
    color: #1f2937;
  }

  .expiry-date {
    font-size: 0.875rem;
    color: #6b7280;
  }

  .connect-button {
    width: 100%;
  }
</style>
