<script lang="ts">
  import {Permissions} from 'Store/teamsPageStore';

  export let label: string;
  export let id: string;
  export let value: string;
</script>

<div class="permission-input" data-testid="permissions-input-{id}">
  <label for={id}>{label}</label>
  <select
    {id}
    class="custom-select custom-select-sm"
    bind:value
    data-testid="input-{id}"
  >
    <option value={Permissions.None}>None</option>
    <option value={Permissions.ReadOnly}>Read Only</option>
    <option value={Permissions.ReadAndWrite}>Read and Write</option>
  </select>
</div>

<style lang="scss">
  .permission-input {
    margin-bottom: 1rem;
    display: flex;
    justify-content: space-between;
    align-items: center;

    & > label {
      flex: 1;
      color: #344054;
      font-size: 0.9rem;
      font-weight: normal;
      margin: 0;
    }

    & > select {
      flex: 1;
    }
  }
</style>
