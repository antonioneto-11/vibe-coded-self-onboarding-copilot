<script lang="ts">
  import {
    currentMemberSelectedPermissions,
    selectedMember,
    user,
    exclusiveRoles,
    teamMembers,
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

  $: selected = $currentMemberSelectedPermissions.includes(role.name);
  $: showUniqueWarning = () =>
    role.unique_per_deal &&
    checkMembersForRole() &&
    !$selectedMember.permissions.includes(role.name);
  $: disableSelectedUniqueRole = () =>
    role.unique_per_deal &&
    selected &&
    $selectedMember.permissions.includes(role.name);
  $: disabled = toggleGuard();
  $: disabledForUniqueRole = disableSelectedUniqueRole();

  // TODO: see if there is a way to refactor this to be more dynamic, instead of using hard coded role names
  $: toggleGuard = () => {
    const guards = [];

    if ($selectedMember.permissions.includes('Admin')) {
      guards.push('Admin', 'Read Only');
    }

    if ($selectedMember.permissions.includes('Signatory')) {
      guards.push('Signatory');
    }

    return guardRoles([...new Set(guards)]);
  };

  const guardRoles = (roles: string | Array<string>) =>
    $user && $user.email === $selectedMember.email && roles.includes(role.name);

  let hover = false;
  const toggleHover = (state: boolean) => (hover = state);

  const toggleSelect = () => {
    if (disabled || disabledForUniqueRole) return;

    if (!$currentMemberSelectedPermissions.includes(role.name)) {
      currentMemberSelectedPermissions.update(n => [...n, role.name]);
      if (role.exclusive === true) {
        currentMemberSelectedPermissions.set([role.name]);
      } else {
        // check if any exclusive roles are set, and remove them
        for (const exclusiveRole of $exclusiveRoles) {
          if (
            exclusiveRole.name &&
            $currentMemberSelectedPermissions.includes(exclusiveRole.name)
          ) {
            currentMemberSelectedPermissions.update(existing =>
              existing.filter(permission => permission !== exclusiveRole.name)
            );
          }
        }
      }
    } else {
      currentMemberSelectedPermissions.update(existing =>
        existing.filter(permission => permission !== role.name)
      );
    }
  };
</script>

<div class="col mb-4" data-testid="role_tile_card">
  <div
    class="card h-100 bg-secondary text-primary shadow-none"
    class:hover={hover || selected}
    class:disabled={disabled || disabledForUniqueRole}
    on:mouseenter={() => toggleHover(true)}
    on:mouseleave={() => toggleHover(false)}
    on:click={toggleSelect}
    on:keydown={toggleSelect}
    role="button"
    tabindex="0"
  >
    <div class="card-body">
      <h3
        class="d-flex justify-content-between text-capitalize font-weight-bolder"
      >
        {role.name}
        {#if selected}
          <span>
            <i class="fa-fw fa-md fas fa-check-circle" />
          </span>
        {/if}
      </h3>
      <p>
        {role.description || ''}
      </p>
      {#if showUniqueWarning()}
        <p>
          <strong>
            There may only be one {role.name} per deal. Setting {$selectedMember.firstName}
            {$selectedMember.lastName} as the {role.name}
            will remove this permission from anyone it is currently assigned to
          </strong>
        </p>
      {/if}
      {#if disabledForUniqueRole}
        <p>
          <strong>
            You need to keep at least one {role.name}. If you want to reassign
            the {role.name}, please assign another team member as {role.name}.
          </strong>
        </p>
      {/if}
    </div>
  </div>
</div>

<style>
  .card {
    cursor: pointer;
  }

  .card h3 {
    line-height: inherit;
  }

  .hover {
    background-color: var(--primary) !important;
    color: #fff !important;
    transition: 0.3s all;
  }

  .disabled {
    cursor: not-allowed;
    background-color: var(--light) !important;
    color: var(--gray) !important;
  }
</style>
