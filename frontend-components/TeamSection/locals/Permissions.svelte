<script lang="ts">
  import {
    currentMemberSelectedPermissions,
    showPermissionsModal,
  } from 'Store/teamsPageStore';
  import Badge from './Badge.svelte';
  import Close from 'Components/Common/icons/Close.svelte';
  import Add from 'Components/Common/icons/Add.svelte';

  const removeSelectedPermission = (permission: string) => () => {
    currentMemberSelectedPermissions.update(selectedPermission =>
      selectedPermission.filter(p => p !== permission)
    );
  };

  const openModal = () => {
    $showPermissionsModal = true;
  };
</script>

<div class="permissions">
  <span>Permissions</span>
  <div class="permission-list">
    {#if !$currentMemberSelectedPermissions.length}
      <Badge
        text={'Member'}
        type="gray"
        data-testid="member-permission-badge"
      />
    {/if}
    {#each $currentMemberSelectedPermissions as permission}
      <Badge
        text={permission}
        type="gray"
        displayIcon
        isReverse
        data-testid={`${permission}-permission-badge`}
        on:click={removeSelectedPermission(permission)}
      >
        <div class="badge-icon" slot="icon">
          <Close />
        </div>
      </Badge>
    {/each}

    <Badge
      text="Permissions"
      type="success"
      displayIcon
      on:click={openModal}
      data-testid="add-permissions-button"
    >
      <div class="badge-icon" slot="icon">
        <Add />
      </div>
    </Badge>
  </div>
</div>

<style lang="scss">
  .permissions {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
    align-self: stretch;

    & > span {
      color: #344054;
      font-size: 0.875rem;
      font-weight: 500;
      line-height: 1.25rem;
    }
  }

  .permission-list {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
</style>
