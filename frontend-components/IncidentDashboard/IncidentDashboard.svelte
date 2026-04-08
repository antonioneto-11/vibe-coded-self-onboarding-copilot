<script lang="ts">
  import {onMount} from 'svelte';
  import {getIncident} from 'Utility/IncidentDashboard/api';
  import IncidentLayout from './IncidentLayout.svelte';
  import {Button} from 'Catalyst/components/Button';
  import SummaryCards from './SummaryCards.svelte';
  import IncidentRoom from './IncidentRoom.svelte';
  import FactOfTheDay from './FactOfTheDay.svelte';
  import LoadingSpinner from 'Components/ui/LoadingSpinner.svelte';
  import type {Incident} from 'Utility/IncidentDashboard/types';

  export let uuid: string;

  let incident: Incident | null = null;
  let loading: boolean = true;

  onMount(async () => {
    if (!uuid) {
      loading = false;
      return;
    }
    incident = await getIncident(uuid);
    loading = false;
  });
</script>

<IncidentLayout>
  <Button
    slot="header-right"
    label="All Incidents"
    style="outlined"
    semantic="neutral"
    size="32dp"
    leadingIcon="list"
    href="/engines/incident_dashboard"
  />
  {#if loading}
    <LoadingSpinner />
  {:else}
    <SummaryCards {incident} />
    <div class="incident-room-wrapper">
      <IncidentRoom bind:incident />
    </div>
    <div class="incident-room-wrapper">
      <FactOfTheDay />
    </div>
  {/if}
</IncidentLayout>

<style lang="scss">
  .incident-room-wrapper {
    padding: 0 1rem 1rem;
  }
</style>
