<script lang="ts">
  import type {ITeamMember} from '../../../types/teams';
  import ActionsDropdown from './ActionsDropdown.svelte';

  export let member: ITeamMember = {
    id: null,
    firstName: '',
    lastName: '',
    email: '',
    permissions: [],
  };
</script>

<tr data-testid="team_member_row">
  <td>
    <strong>
      {member.firstName || ''}
      {member.lastName || ''}
    </strong>
    <br />
    <small class="text-muted">
      {member.email}
    </small>
  </td>
  <td>
    {#each member.permissions as permission}
      <span class="badge rounded-pill bg-secondary text-primary mx-1 p-2"
        >{permission.replace('_', '-')}</span
      >
    {/each}
  </td>
  <td>
    <ActionsDropdown {member} />
  </td>
</tr>
