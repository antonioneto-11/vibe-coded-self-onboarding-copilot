<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import {Modal} from 'Catalyst/components/Modal';
  import {Button} from 'Catalyst/components/Button';
  import {TextInput} from 'Catalyst/components/TextInput';
  import {createTimelineEvent} from 'Utility/IncidentDashboard/api';
  import type {TimelineEvent} from 'Utility/IncidentDashboard/types';

  export let open: boolean = false;
  export let incidentUuid: string;

  const dispatch = createEventDispatcher<{
    close: void;
    eventAdded: TimelineEvent;
  }>();

  let title: string = '';
  let loading: boolean = false;

  function reset(): void {
    title = '';
  }

  function handleClose(): void {
    reset();
    open = false;
    dispatch('close');
  }

  async function handleSubmit(): Promise<void> {
    loading = true;
    try {
      const event = await createTimelineEvent(incidentUuid, {text: title});
      dispatch('eventAdded', event);
      reset();
      open = false;
    } finally {
      loading = false;
    }
  }
</script>

<Modal bind:open title="Add Incident Event" size="sm" on:close={handleClose}>
  <div slot="body" class="modal-body">
    <TextInput
      label="Event"
      placeholder="Brief description of the event..."
      bind:value={title}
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
      label="Add Event"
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
