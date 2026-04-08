<script lang="ts">
  import {
    selectedMember,
    user,
    exclusiveRoles,
    teamMembers,
    selectedRoles,
  } from 'Store/teamsPageStore';
  import type {Role} from 'Types/teams';

  export let role: Role = {
    name: '',
    description: '',
    exclusive: false,
    unique_per_deal: false,
  };

  const checkMembersForRole = () =>
    $teamMembers.filter(
      member =>
        member.email !== $selectedMember.email &&
        member.permissions.includes(role.name)
    ).length > 0;

  $: selected = $selectedRoles.includes(role.name);

  $: showUniqueWarning =
    role.unique_per_deal &&
    checkMembersForRole() &&
    !$selectedMember.permissions.includes(role.name);
  $: disabled = toggleGuard();
  $: disabledForUniqueSignatoryRole =
    role.unique_per_deal &&
    selected &&
    $selectedMember.permissions.includes('Signatory');

  $: toggleGuard = () => {
    const guards = [];

    const permissions = $selectedMember.permissions;

    if (permissions.includes('Admin')) {
      guards.push('Admin', 'Read Only');
    } else if (permissions.includes('Signatory')) {
      guards.push('Signatory', 'Read Only');
    }

    return guardRoles([...new Set(guards)]);
  };

  const guardRoles = (roles: string | Array<string>) => {
    roles = Array.isArray(roles) ? roles : [roles];
    const isSignatoryMember = $selectedMember.permissions.includes('Signatory');
    const isReadOnlyRole = role.name === 'Read Only';

    return (
      ($user?.email === $selectedMember.email && roles.includes(role.name)) ||
      (isSignatoryMember && isReadOnlyRole)
    );
  };

  const toggleSelect = () => {
    if (disabled || disabledForUniqueSignatoryRole) return;

    let selectedRolesSet = new Set($selectedRoles);
    const exclusiveRolesSet = new Set($exclusiveRoles.map(role => role.name));

    if (!selectedRolesSet.has(role.name)) {
      selectedRolesSet.add(role.name);
      if (role.exclusive) {
        selectedRolesSet = new Set([role.name]);
      } else {
        // check if any exclusive roles are set, and remove them
        for (const role of selectedRolesSet) {
          if (exclusiveRolesSet.has(role)) {
            selectedRolesSet.delete(role);
          }
        }
      }
    } else {
      selectedRolesSet.delete(role.name);
    }

    selectedRoles.set([...selectedRolesSet]);
  };
</script>

<div
  class="permission-card"
  class:selected
  class:disabled={disabled || disabledForUniqueSignatoryRole}
  data-testid="role-tile"
  on:click={toggleSelect}
  on:keydown={toggleSelect}
  tabindex="0"
  role="button"
>
  <div class="permission-title">
    {role.name}
    {#if role.name === 'Signatory'}
      <span class="unique-role-warning">1 Required</span>
    {/if}
    {#if showUniqueWarning}
      <span class="reassign-warning" data-testid="reassign-warning">
        Select to re-assign
      </span>
    {/if}
  </div>
  <div class="permission-description">
    {role.description}
  </div>
</div>

<style lang="scss">
  .permission-card {
    display: flex;
    width: 22rem;
    height: 8rem;
    padding: 0.5rem 1rem;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.25rem;
    flex-shrink: 0;

    border-radius: 0.25rem;
    border: 1px solid #eaecf0;
    background: #fff;

    cursor: pointer;

    &.selected:not(.disabled),
    &:hover:not(.disabled) {
      transition: 0.3s all;

      border: 1px solid #abd6d3;
      background: #fafcfc;

      & > .permission-title,
      & > .permission-description {
        color: #257a73;
      }
    }
  }

  .permission-title {
    display: flex;
    align-items: center;
    color: #344054;
    font-size: 1rem;
    font-weight: 600;
    line-height: 1.5rem;
  }

  .permission-description {
    color: #475467;
    font-size: 0.875rem;
    font-weight: 400;
    line-height: 1.25rem;
  }

  .disabled {
    cursor: not-allowed;
    background-color: #f2f4f7 !important;
    color: #f2f4f7 !important;
  }

  .unique-role-warning {
    display: flex;
    padding: 0.125rem 0.5rem;
    justify-content: center;
    align-items: center;
    border-radius: 0.25rem;
    background: #f2f4f7;
    margin-left: 0.5rem;

    mix-blend-mode: multiply;
    color: #344054;
    text-align: center;
    font-size: 0.75rem;
    font-weight: 500;
    line-height: 1.125rem;
  }

  .reassign-warning {
    color: #475467;
    margin-left: 0.5rem;
    font-size: 0.75rem;
    font-weight: 400;
    line-height: 1.125rem;
  }
</style>
