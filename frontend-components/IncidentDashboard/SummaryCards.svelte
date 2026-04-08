<script lang="ts">
  import {onDestroy} from 'svelte';
  import SummaryCard from './SummaryCard.svelte';
  import type {Incident} from 'Utility/IncidentDashboard/types';
  import {formatDuration} from 'Utility/IncidentDashboard/formatDuration';

  export let incident: Incident | null = null;

  let now = new Date();
  const timer = setInterval(() => {
    now = new Date();
  }, 1000);
  onDestroy(() => clearInterval(timer));

  $: duration = incident?.created_at
    ? formatDuration(incident.created_at, now.getTime())
    : '--';
  $: severity = incident?.severity ? incident.severity.toUpperCase() : '--';
  $: usersImpacted =
    incident?.users_impacted !== null ? String(incident.users_impacted) : '--';
</script>

<div class="cards-row">
  <div class="card-wrapper">
    <SummaryCard
      icon="timer"
      title="Incident Duration"
      value={duration}
      subtitle="Time since incident started"
    />
  </div>
  <div class="card-wrapper">
    <SummaryCard
      icon="group"
      title="Users Impacted"
      value={usersImpacted}
      subtitle="Affected user accounts"
    />
  </div>
  <div class="card-wrapper">
    <SummaryCard
      icon="warning"
      title="Severity Level"
      value={severity}
      subtitle="Current incident severity"
    />
  </div>
</div>

<style lang="scss">
  .cards-row {
    display: flex;
    gap: 1rem;
    padding: 1rem;
    width: 100%;
  }

  .card-wrapper {
    flex: 1;
  }
</style>
