<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import {Modal} from 'Catalyst/components/Modal';
  import {Button} from 'Catalyst/components/Button';
  import {closeIncident} from 'Utility/IncidentDashboard/api';
  import type {Incident} from 'Utility/IncidentDashboard/types';

  export let open: boolean = false;
  export let incident: Incident | null = null;

  const dispatch = createEventDispatcher<{close: void; closed: Incident}>();

  let loading: boolean = false;

  function handleClose(): void {
    open = false;
    dispatch('close');
  }

  async function handleConfirm(): Promise<void> {
    if (!incident) return;
    loading = true;
    try {
      const updated = await closeIncident(incident.uuid);
      dispatch('closed', updated);
      open = false;
    } finally {
      loading = false;
    }
  }
</script>

<Modal bind:open title="Close Incident" size="sm" on:close={handleClose}>
  <div slot="body" class="modal-body">
    <p class="modal-message">
      Are you sure you want to close <strong
        >{incident?.title ?? 'this incident'}</strong
      >? This will mark the incident as resolved.
    </p>
  </div>
  <div slot="footer" class="modal-footer">
    <Button
      label="Cancel"
      style="outlined"
      semantic="neutral"
      on:click={handleClose}
    />
    <Button
      label="Close Incident"
      semantic="error"
      disabled={loading}
      on:click={handleConfirm}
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

  .modal-message {
    font-size: 0.875rem;
    color: var(--color-text-primary, #101828);
    margin: 0;
  }

  .modal-footer {
    display: flex;
    justify-content: flex-end;
    gap: 0.5rem;
  }
</style>
