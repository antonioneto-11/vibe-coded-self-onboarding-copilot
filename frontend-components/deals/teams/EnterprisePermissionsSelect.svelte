<script lang="ts">
  import {Permissions} from 'Store/teamsPageStore';

  import {createEventDispatcher} from 'svelte';

  export let title: string;
  export let value: string;

  const dispatch = createEventDispatcher();

  const onChange = () => dispatch('change');
</script>

<tr class="table-permissions-item">
  <td>{title}</td>
  <td>
    <select
      class="custom-select custom-select-sm"
      bind:value
      on:change={onChange}
    >
      <option value={Permissions.None}>None</option>
      <option value={Permissions.ReadOnly}>Read Only</option>
      <option value={Permissions.ReadAndWrite}>Read and Write</option>
    </select>
  </td>
</tr>

<style>
  .table-permissions-item td {
    border: 1px solid #ceccca;
  }
</style>
