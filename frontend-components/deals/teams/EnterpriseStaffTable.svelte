<script lang="ts">
  import type {Command, Enterprise} from 'Types/teams';
  import CollapsibleTable from './CollapsibleTable.svelte';
  import {
    getEnterprisePermissions,
    deal,
    selectedEnterprise,
    selectedEnterprisePermissions,
    showEnterprisePermissionsModal,
  } from 'Store/teamsPageStore';

  export let enterprise: Enterprise;

  const getCommands = (enterprise: Enterprise): Array<Command> => {
    if (enterprise.isPrimary) {
      return [];
    }

    return [
      {
        name: 'View organization permissions',
        callback: viewOrganizationPermissions,
      },
    ];
  };

  const viewOrganizationPermissions = async (): Promise<void> => {
    $selectedEnterprise = enterprise;

    await loadPermissions();

    $showEnterprisePermissionsModal = true;
  };

  const loadPermissions = async (): Promise<void> => {
    const permissions = await getEnterprisePermissions($deal.id, enterprise.id);

    $selectedEnterprisePermissions = permissions;
  };
</script>

<CollapsibleTable
  name={enterprise.enterpriseName}
  commands={getCommands(enterprise)}
>
  {#each enterprise.staff as { user }}
    <tr>
      <td>
        <strong>
          {`${user.profile.first_name} ${user.profile.last_name}`.trim()}
        </strong>
        <br />
        <small class="text-muted">
          {user.email}
        </small>
      </td>
      <td>
        <span class="badge rounded-pill bg-secondary text-primary mx-1 p-2"
          >Enterprise</span
        >
      </td>
    </tr>
  {/each}
</CollapsibleTable>
