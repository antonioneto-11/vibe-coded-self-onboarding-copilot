<script lang="ts">
  import {Permissions} from 'Store/developer/apiSettingsStore';

  export let title: string;
  export let disabled: boolean;
  export let value: string;
</script>

<tr class="table-permissions-item">
  <td>{title}</td>
  <td>
    <select class="custom-select custom-select-sm" {disabled} bind:value>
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
