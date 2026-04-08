<script lang="ts">
  import {currentCompany} from 'Store/companiesStore';
  import ReservationContainer from './Reservations/ReservationContainer.svelte';

  export let companyId: number;

  currentCompany.set({...$currentCompany, id: companyId});
</script>

<ReservationContainer />
