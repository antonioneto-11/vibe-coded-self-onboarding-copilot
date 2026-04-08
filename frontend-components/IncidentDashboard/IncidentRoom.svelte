<script lang="ts">
  import {Card} from 'Catalyst/components/Card';
  import {Button} from 'Catalyst/components/Button';
  import {Badge} from 'Catalyst/components/Badge';
  import type {BadgeProps} from 'Catalyst/components/Badge';
  import {Timeline} from 'Catalyst/components/Timeline';
  import type {TimelineItem as CatalystTimelineItem} from 'Catalyst/components/Timeline';
  import AddEventModal from './AddEventModal.svelte';
  import EditIncidentModal from './EditIncidentModal.svelte';
  import CloseIncidentModal from './CloseIncidentModal.svelte';
  import type {Incident, TimelineEvent} from 'Utility/IncidentDashboard/types';

  let addEventModalOpen: boolean = false;
  let editModalOpen: boolean = false;
  let closeIncidentModalOpen: boolean = false;

  export let incident: Incident | null = null;

  function eventToTimelineItem(event: TimelineEvent): CatalystTimelineItem {
    const date = new Date(event.created_at);
    return {
      title: event.title,
      date: date.toLocaleDateString('en-US', {month: 'short', day: 'numeric'}),
      time: date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      badgeLabel: event.label ?? undefined,
      badgeSemantic: (event.label_semantic ?? undefined) as
        | BadgeProps['semantic']
        | undefined,
    };
  }

  $: timelineItems = (incident?.incident_timeline_events ?? [])
    .slice()
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    )
    .map(eventToTimelineItem);

  function handleEventAdded(e: CustomEvent<TimelineEvent>): void {
    if (!incident) return;
    incident = {
      ...incident,
      incident_timeline_events: [
        ...incident.incident_timeline_events,
        e.detail,
      ],
    };
  }

  $: status = incident?.status ?? 'active';
  $: badgeSemantic = (
    status === 'active' ? 'success' : 'neutral'
  ) as NonNullable<BadgeProps['semantic']>;
  $: badgeLabel = status === 'active' ? 'Active' : 'Closed';
</script>

<Card>
  <div class="incident-room-header">
    <span class="incident-room-title">{incident?.title ?? 'Incident Room'}</span
    >
    <Badge label={badgeLabel} semantic={badgeSemantic} leadingIcon={true} />
    <div class="incident-room-header-actions">
      {#if status === 'active'}
        <Button
          label="Close Incident"
          style="outlined"
          semantic="error"
          size="32dp"
          leadingIcon="cancel"
          on:click={() => (closeIncidentModalOpen = true)}
        />
      {/if}
      <Button
        label="Edit"
        style="outlined"
        semantic="neutral"
        size="32dp"
        leadingIcon="edit"
        on:click={() => (editModalOpen = true)}
      />
    </div>
  </div>
  <div class="incident-room-fields">
    <div class="incident-room-field">
      <span class="field-label">Commander</span>
      <span class="field-value">{incident?.commander?.full_name ?? '--'}</span>
    </div>
    <div class="incident-room-field">
      <span class="field-label">Scribe</span>
      <span class="field-value">{incident?.scribe?.full_name ?? '--'}</span>
    </div>
    <div class="incident-room-field">
      <span class="field-label">Stakeholders</span>
      <span class="field-value"
        >{incident?.stakeholders?.map(u => u.full_name).join(', ') ||
          '--'}</span
      >
    </div>
    <div class="incident-room-field">
      <span class="field-label">Responders</span>
      <span class="field-value"
        >{incident?.responders?.map(u => u.full_name).join(', ') || '--'}</span
      >
    </div>
    <div class="incident-room-field">
      <span class="field-label">Resources</span>
      <div class="button-row">
        <Button
          label="Join Google Meet"
          style="outlined"
          semantic="neutral"
          size="32dp"
          leadingIcon="video_call"
          href={incident?.google_meet_url}
          disabled={!incident?.google_meet_url}
          target={incident?.google_meet_url ? '_blank' : null}
        />
        <Button
          label="View Incident Ticket"
          style="outlined"
          semantic="neutral"
          size="32dp"
          leadingIcon="confirmation_number"
          href={incident?.incident_ticket_url}
          disabled={!incident?.incident_ticket_url}
          target={incident?.incident_ticket_url ? '_blank' : null}
        />
      </div>
    </div>
  </div>
  <div class="incident-room-summary">
    <div class="incident-room-field">
      <span class="field-label">Incident Summary</span>
      <span class="field-value field-value--multiline"
        >{incident?.summary || '--'}</span
      >
    </div>
    <div class="incident-room-field">
      <span class="field-label">Incident Goal</span>
      <span class="field-value field-value--multiline"
        >{incident?.goal || '--'}</span
      >
    </div>
    <div class="incident-timeline">
      <div class="incident-timeline-header">
        <span class="field-label">Incident Timeline</span>
        <Button
          label="Add Event"
          style="outlined"
          semantic="neutral"
          size="32dp"
          leadingIcon="add"
          on:click={() => (addEventModalOpen = true)}
        />
      </div>
      {#if timelineItems.length === 0}
        <span class="timeline-empty">No events yet.</span>
      {:else}
        <Timeline items={timelineItems} />
      {/if}
    </div>
  </div>
</Card>

<AddEventModal
  bind:open={addEventModalOpen}
  incidentUuid={incident?.uuid}
  on:eventAdded={handleEventAdded}
/>
<EditIncidentModal
  bind:open={editModalOpen}
  {incident}
  on:updated={e => (incident = e.detail)}
/>
<CloseIncidentModal
  bind:open={closeIncidentModalOpen}
  {incident}
  on:closed={e => (incident = e.detail)}
/>

<style lang="scss">
  .incident-room-header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid var(--color-border, #eaecf0);
  }

  .incident-room-header-actions {
    margin-left: auto;
    display: flex;
    gap: 0.5rem;
  }

  .incident-room-title {
    font-size: 1rem;
    font-weight: 600;
    color: var(--color-text-primary, #101828);
  }

  .incident-room-fields {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
    padding-top: 1rem;
  }

  .incident-room-field {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .field-label {
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--color-text-tertiary, #98a2b3);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .timeline-empty {
    font-size: 0.875rem;
    color: var(--color-text-tertiary, #98a2b3);
  }

  .incident-timeline {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .incident-timeline-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
  }

  .incident-room-summary {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding-top: 1rem;
  }

  .button-row {
    display: flex;
    gap: 0.5rem;
  }

  .field-value {
    font-size: 0.875rem;
    color: var(--color-text-primary, #101828);

    &--multiline {
      white-space: pre-wrap;
    }
  }
</style>
