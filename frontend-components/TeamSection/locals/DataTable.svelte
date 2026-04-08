<script lang="ts">
  import Table, {Row} from 'Components/Common/DataTable/Table.svelte';
  import ActionsDropdown from 'Components/deals/teams/ActionsDropdown.svelte';
  import Badge from './Badge.svelte';
  import {teamMembers} from 'Store/teamsPageStore';

  $: teamMembersDataTable = $teamMembers.map(member => ({
    ...member,
    id: Number(member.id),
  }));
</script>

<div class="table-container">
  <Table rows={teamMembersDataTable} let:rows={rowsSort} pageSize={100}>
    <span slot="top" />
    <thead slot="head">
      <tr>
        <th>People</th>
        <th>Permissions</th>
        <th>Available actions</th>
      </tr>
    </thead>
    <tbody>
      {#each rowsSort as row, index (row)}
        <Row {index}>
          <td>
            <div class="people">
              <div class="name">{`${row.firstName} ${row.lastName}`}</div>
              <div class="email" title={row.email}>{row.email}</div>
            </div>
          </td>
          <td>
            <div class="permissions">
              {#each row.permissions as permission}
                <Badge text={permission} type={'green'} />
              {/each}
            </div>
          </td>
          <td>
            <ActionsDropdown member={row} />
          </td>
        </Row>
      {/each}
    </tbody>
    <span slot="bottom" />
  </Table>
</div>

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
