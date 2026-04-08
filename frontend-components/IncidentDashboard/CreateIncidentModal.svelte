<script lang="ts">
  import {Modal} from 'Catalyst/components/Modal';
  import {Button} from 'Catalyst/components/Button';
  import {TextArea} from 'Catalyst/components/TextArea';
  import {SelectInput} from 'Catalyst/components/SelectInput';
  import type {Option} from 'Catalyst/components/SelectInput';
  import {createIncident} from 'Utility/IncidentDashboard/api';
  import type {Incident} from 'Utility/IncidentDashboard/types';

  export let open: boolean = false;

  const severityOptions: Option[] = [
    {value: 'p1', label: 'P1'},
    {value: 'p2', label: 'P2'},
    {value: 'p3', label: 'P3'},
    {value: 'p4', label: 'P4'},
  ];

  let summary: string = '';
  let selectedSeverity: Option | null = null;
  let loading: boolean = false;

  function resetFields(): void {
    summary = '';
    selectedSeverity = null;
  }

  function handleClose(): void {
    open = false;
  }

  async function handleSubmit(): Promise<void> {
    loading = true;
    try {
      const incident: Incident = await createIncident({
        summary,
        severity: selectedSeverity?.value || undefined,
      });
      window.location.href = `/engines/incident_dashboard/${incident.uuid}`;
    } finally {
      loading = false;
    }
  }

  $: if (!open) resetFields();
</script>

<Modal bind:open title="Create Incident" size="sm" on:close={handleClose}>
  <div slot="body" class="modal-body">
    <TextArea
      label="Summary"
      placeholder="Describe the incident..."
      bind:value={summary}
    />
    <SelectInput
      labelText="Severity"
      placeholder="Select severity"
      options={severityOptions}
      bind:value={selectedSeverity}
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
      label="Create Incident"
      semantic="error"
      disabled={!summary || loading}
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
