<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import {Modal} from 'Catalyst/components/Modal';
  import {Button} from 'Catalyst/components/Button';
  import {TextInput} from 'Catalyst/components/TextInput';
  import {TextArea} from 'Catalyst/components/TextArea';
  import {SelectInput} from 'Catalyst/components/SelectInput';
  import type {Option} from 'Catalyst/components/SelectInput';
  import {updateIncident} from 'Utility/IncidentDashboard/api';
  import type {
    Incident,
    IncidentSeverity,
  } from 'Utility/IncidentDashboard/types';

  export let open: boolean = false;
  export let incident: Incident | null = null;

  const dispatch = createEventDispatcher<{updated: Incident}>();

  const severityOptions: Option[] = [
    {value: 'p1', label: 'P1'},
    {value: 'p2', label: 'P2'},
    {value: 'p3', label: 'P3'},
    {value: 'p4', label: 'P4'},
  ];

  let title: string = '';
  let summary: string = '';
  let goal: string = '';
  let usersImpacted: string = '';
  let selectedSeverity: Option | null = null;
  let googleMeetUrl: string = '';
  let incidentTicketUrl: string = '';
  let loading: boolean = false;

  function populateFields(): void {
    if (!incident) return;
    title = incident.title ?? '';
    summary = incident.summary ?? '';
    goal = incident.goal ?? '';
    usersImpacted =
      incident.users_impacted !== null ? String(incident.users_impacted) : '';
    selectedSeverity =
      severityOptions.find(o => o.value === incident.severity) ?? null;
    googleMeetUrl = incident.google_meet_url ?? '';
    incidentTicketUrl = incident.incident_ticket_url ?? '';
  }

  $: if (open) populateFields();

  function handleClose(): void {
    open = false;
  }

  async function handleSubmit(): Promise<void> {
    if (!incident) return;
    loading = true;
    try {
      const updated = await updateIncident(incident.uuid, {
        title,
        summary: summary || null,
        goal: goal || null,
        users_impacted: usersImpacted !== '' ? Number(usersImpacted) : null,
        severity: (selectedSeverity?.value ?? null) as IncidentSeverity | null,
        google_meet_url: googleMeetUrl || null,
        incident_ticket_url: incidentTicketUrl || null,
      });
      dispatch('updated', updated);
      open = false;
    } finally {
      loading = false;
    }
  }
</script>

<Modal bind:open title="Edit Incident" size="sm" on:close={handleClose}>
  <div slot="body" class="modal-body">
    <TextInput label="Title" placeholder="Incident title" bind:value={title} />
    <TextArea
      label="Incident Summary"
      placeholder="Describe the incident..."
      bind:value={summary}
    />
    <TextArea
      label="Incident Goal"
      placeholder="What is the goal to resolve this incident?"
      bind:value={goal}
    />
    <TextInput
      label="Users Impacted"
      placeholder="Number of affected users"
      type="number"
      min="0"
      bind:value={usersImpacted}
    />
    <SelectInput
      labelText="Severity"
      placeholder="Select severity"
      options={severityOptions}
      bind:value={selectedSeverity}
    />
    <TextInput
      label="Google Meet Link"
      placeholder="https://meet.google.com/..."
      bind:value={googleMeetUrl}
    />
    <TextInput
      label="Incident Ticket Link"
      placeholder="https://..."
      bind:value={incidentTicketUrl}
    />
  </div>
  <div slot="footer" class="modal-footer">
    <Button
      label="Cancel"
      style="outlined"
      semantic="neutral"
      on:click={handleClose}
    />
    <Button
      label="Save"
      semantic="brand"
      disabled={!title || loading}
      on:click={handleSubmit}
    />
  </div>
</Modal>

<style lang="scss">
  .modal-body {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding: 1.25rem 1.5rem;
  }

  .modal-footer {
    display: flex;
    justify-content: flex-end;
    gap: 0.5rem;
  }
</style>
