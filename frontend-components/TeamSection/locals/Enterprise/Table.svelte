<script lang="ts">
  import Table, {Row} from 'Components/Common/DataTable/Table.svelte';
  import Badge from '../Badge.svelte';
  import type {Enterprise} from 'Types/teams';
  import PermissionModal from './PermissionModal.svelte';
  import {
    deal,
    getEnterprisePermissions,
    selectedEnterprise,
    selectedEnterprisePermissions,
    showEnterprisePermissionsModal,
  } from 'Store/teamsPageStore';

  export let enterprises: Enterprise[];

  const openPermissionsModal = async (enterprise: Enterprise) => {
    await setEnterpriseAndPermissions(enterprise);

    showEnterprisePermissionsModal.set(true);
  };

  const setEnterpriseAndPermissions = async (enterprise: Enterprise) => {
    selectedEnterprise.set(enterprise);
    const permissions = await getEnterprisePermissions($deal.id, enterprise.id);
    selectedEnterprisePermissions.set(permissions);
  };
</script>

{#each enterprises as enterprise}
  <div class="table-container">
    <Table rows={enterprise.staff} let:rows={rowsSort} pageSize={100}>
      <span slot="top" />
      <thead slot="head">
        <tr>
          <th>{enterprise.enterpriseName}</th>
          <th class="text-right">
            {#if !enterprise.isPrimary}
              <button
                class="btn btn-sm btn-link"
                data-testid="edit-permissions-button"
                on:click={() => openPermissionsModal(enterprise)}
                >Edit Permissions</button
              >
            {/if}
          </th>
        </tr>
        <tr>
          <th>People</th>
          <th>Permissions</th>
        </tr>
      </thead>
      <tbody>
        {#each rowsSort as row, index (row)}
          <Row {index}>
            <td>
              <div class="people">
                <div class="name">
                  {`${row.user.profile.first_name} ${row.user.profile.last_name}`}
                </div>
                <div class="email" title={row.user.email}>{row.user.email}</div>
              </div>
            </td>
            <td>
              <div class="permissions">
                <Badge text="Enterprise" type={'green'} />
              </div>
            </td>
          </Row>
        {/each}
      </tbody>
      <span slot="bottom" />
    </Table>
  </div>
{/each}

{#if $showEnterprisePermissionsModal}
  <PermissionModal />
{/if}

<style lang="scss">
  .table-container {
    width: 100%;
    overflow-x: auto;
    margin-top: 1rem;
  }

  th {
    color: #667085;
    font-size: 0.75rem;
    font-weight: 500;
    line-height: 1.125rem;
    text-wrap: nowrap;
    border: none !important;
  }

  .people {
    display: flex;
    flex-direction: column;
    align-items: flex-start;

    & > .name,
    & > .email {
      text-overflow: ellipsis;
      overflow: hidden;
      white-space: nowrap;
      width: 10rem;
      font-size: 0.875rem;
      line-height: 1.25rem;
    }

    & > .name {
      color: #101828;
      font-weight: 500;
    }

    & > .email {
      color: #667085;
      font-weight: 400;
    }
  }

  .permissions {
    display: flex;
    align-items: center;
    align-content: center;
    gap: 0.25rem;
    flex: 1 0 0;
    align-self: stretch;
    flex-wrap: wrap;
  }
</style>
