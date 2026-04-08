<script lang="ts">
  import ReservationTitle from 'Components/Company/Reservations/ReservationTitle.svelte';
  import ReservationsTable from 'Components/Company/Reservations/ReservationsTable.svelte';
  import {onMount} from 'svelte';
  import {newStyleStore} from 'Store/newStyleStore';

  onMount(() => {
    newStyleStore.set(true);
  });
</script>

<ReservationTitle />
<ReservationsTable />
