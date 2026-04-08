<script lang="ts">
  import {onMount} from 'svelte';
  import Table, {
    Pagination,
    Row,
  } from 'Components/Common/DataTable/Table.svelte';
  import {enterpriseTeamStore} from 'Store/enterprise/setting/teamStore';
  import type {EnterpriseTeamMemberResponse} from 'Types/Enterprise/teams';
  import AddMemberModal from 'Components/Enterprise/Teams/AddMemberModal.svelte';
  import Button from 'Components/shared/Button/Button.svelte';
  import {userPermission} from 'Store/enterpriseStore';
  import ThreeDotsDropdown from 'Components/Common/Dropdowns/ThreeDotsDropdown.svelte';
  import ConfirmationModal from 'Components/Common/Modal/Confirmation.svelte';
  import {alerts} from 'Store/globalStore';
  import PageSize from 'Components/Common/DataTable/PageSize.svelte';
  import NewEditMemberContent from 'Components/Enterprise/Teams/NewEditMemberContent.svelte';

  const LOADING_DELAY_IN_MS = 500;

  const message: string = 'Are you sure to remove this Member?';
  const pageSizes: number[] = [10, 20, 50];

  let currentMember: EnterpriseTeamMemberResponse;
  let isAddMemberModalOpen = false;
  let isConfirmationModalOpen = false;
  let isRequestPending: boolean = false;
  let isEditingMember = false;
  let loading = true;
  let page = 0;
  let pageSize = 20;
  let rows: EnterpriseTeamMemberResponse[] = [];
  let rowsCount = 0;
  let selectedMemberId = 0;

  $: {
    if (typeof $enterpriseTeamStore !== 'undefined') {
      rows = $enterpriseTeamStore.data;
      rowsCount = $enterpriseTeamStore.rowsCount;
    }
  }

  const toggleAddMemberModal = (): void => {
    isAddMemberModalOpen = !isAddMemberModalOpen;
  };

  const toggleConfirmationModal = (memberId: number): void => {
    isConfirmationModalOpen = !isConfirmationModalOpen;
    selectedMemberId = memberId;
  };

  const toggleEditingMember = (): void => {
    isEditingMember = !isEditingMember;
  };

  const refreshMembers = async (): Promise<void> => {
    const timeoutId = setTimeout(() => (loading = true), LOADING_DELAY_IN_MS);

    const {data} = await enterpriseTeamStore.getTeamMembers(page, pageSize);

    clearInterval(timeoutId);

    loading = false;
    rows = data;
  };

  const handleMemberDelete = async (): Promise<void> => {
    try {
      isRequestPending = true;
      await enterpriseTeamStore.removeMember(selectedMemberId);
      await refreshMembers();
      alerts.add('success', 'Member removed successfully.', true, true);
    } catch (error) {
      alerts.add('danger', error, true, true);
    } finally {
      isConfirmationModalOpen = false;
      isRequestPending = false;
    }
  };

  onMount(async () => {
    const {data} = await enterpriseTeamStore.getTeamMembers(page, pageSize);

    loading = false;
    rows = data;
  });

  const handleLoad = async (): Promise<void> => {
    const timeoutId = setTimeout(() => (loading = true), LOADING_DELAY_IN_MS);

    await enterpriseTeamStore.getTeamMembers(page, pageSize);

    clearInterval(timeoutId);

    loading = false;
  };

  const handlePageChange = (event: CustomEvent): void => {
    page = event.detail.page;

    handleLoad();
  };
</script>

{#if isAddMemberModalOpen}
  <AddMemberModal
    bind:isModalOpen={isAddMemberModalOpen}
    on:click={toggleAddMemberModal}
    on:addMember={refreshMembers}
  />
{/if}

{#if isEditingMember}
  <NewEditMemberContent
    member={currentMember}
    on:cancel={toggleEditingMember}
    on:save={refreshMembers}
  />
{:else}
  <Table {loading} {pageSize} {page} {rows} searchLabel="Search team members">
    <div slot="buttons">
      {#if $userPermission.isEnterpriseAdmin}
        <Button
          type="button"
          on:click={toggleAddMemberModal}
          class="btn btn-primary"
        >
          <i class="mr-1 add-icon fas fa-plus" />
          Invite Team Member
        </Button>
      {/if}
    </div>
    <thead slot="head">
      <tr>
        <th>Name</th>
        <th>Role</th>
        <th>Email address</th>
        {#if $userPermission.isEnterpriseAdmin}
          <th class="action-column" />
        {/if}
      </tr>
    </thead>
    <tbody>
      {#each rows as member, index (member.id)}
        <Row {index}>
          <td data-label="name" data-testid="full_name">
            {member.full_name}
          </td>
          <td data-label="role">{member.role}</td>
          <td data-label="email">
            {member.email}
          </td>
          {#if $userPermission.isEnterpriseAdmin}
            <td class="action-column">
              <ThreeDotsDropdown>
                <div
                  slot="buttons-list"
                  class="buttons-list"
                  data-testid="action-buttons"
                >
                  <button
                    class="btn btn-sm"
                    on:click={() => {
                      currentMember = member;

                      toggleEditingMember();
                    }}
                  >
                    Edit
                  </button>
                  <button
                    class="btn btn-sm text-red"
                    on:click={() => toggleConfirmationModal(member.id)}
                  >
                    Remove
                  </button>
                </div>
              </ThreeDotsDropdown>
            </td>
          {/if}
        </Row>
      {/each}
    </tbody>
    <div slot="bottom" class="table-footer">
      <PageSize
        bind:pageSize
        {page}
        {pageSizes}
        {rowsCount}
        on:load={handleLoad}
      />
      <Pagination
        bind:pageSize
        {page}
        count={rowsCount - 1}
        serverSide
        on:pageChange={handlePageChange}
      />
    </div>
  </Table>
{/if}

<ConfirmationModal
  bind:show={isConfirmationModalOpen}
  bind:isButtonDisabled={isRequestPending}
  action={handleMemberDelete}
  {message}
/>

<style lang="postcss">
  .buttons-list {
    min-width: 5rem;
    width: auto;

    & button {
      display: block;
      width: 100%;
      color: #262626;
      font-style: normal;
      font-weight: 400;
      font-size: 1rem;
      line-height: 1.5rem;
      text-decoration: none;
      text-align: right;

      &:hover {
        background-color: #f5f5f5;
      }
    }
  }

  .action-column {
    width: 1rem;
    white-space: nowrap;
  }

  .table-footer {
    background: #ffffff;
    border-radius: 0 0 0.25rem 0.25rem;
    border-top: none;
    border: 0.065rem solid #eaecf0;
    box-shadow:
      0 0.065rem 0.185rem rgb(16 24 40 / 10%),
      0px 0.065rem 0.125rem rgb(16 24 40 / 6%);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.75rem 1.5rem;
  }
</style>
