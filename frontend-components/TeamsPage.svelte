<script lang="ts" context="module">
  export type Role = {
    role: {
      name: string;
    };
  };

  export type SavedMember = {
    id: number;
    user: {
      email: string;
      profile: {
        first_name: string;
        last_name: string;
      };
    };
    roles: Role[];
  };

  export type CurrentUser = {
    user: SchemaUser;
    roles: string[];
    canDelete: boolean;
    canEdit: boolean;
    canAdd: boolean;
  };
</script>

<script lang="ts">
  import {
    teamMembers,
    deal,
    user,
    userRoles,
    userCanDelete,
    userCanEdit,
    userCanAdd,
    exclusiveRoles,
  } from 'Store/teamsPageStore';
  import TeamMemberInvitationCard from 'Components/deals/teams/TeamMemberInvitationCard.svelte';
  import TeamMemberTable from './deals/teams/TeamMemberTable.svelte';
  import EnterpriseStaffTable from './deals/teams/EnterpriseStaffTable.svelte';
  import CollapsibleTable from './deals/teams/CollapsibleTable.svelte';
  import RemoveTeamMemberConfirmModal from './deals/teams/RemoveTeamMemberConfirmModal.svelte';
  import EnterprisePermissionsModal from 'Components/deals/teams/EnterprisePermissionsModal.svelte';
  import EditMemberPermissionsModal from './deals/teams/EditMemberPermissionsModal.svelte';
  import type {
    ITeamMember,
    Role as SchemaRole,
    Deal as SchemaDeal,
    User as SchemaUser,
    Enterprise as SchemaEnterprise,
  } from 'Types/teams';

  export let roles: SchemaRole[] = [];
  export let currentDeal: SchemaDeal;
  export let currentUser: CurrentUser;
  export let existingMembers: SavedMember[] = [];
  export let enterprises: SchemaEnterprise[] = [];

  $teamMembers = existingMembers.reduce((acc: ITeamMember[], member) => {
    const check = acc.filter(n => n.email === member.user.email);

    if (check.length > 0) {
      acc[acc.indexOf(check[0])].permissions.push(member.roles[0].role.name);
    } else {
      acc.push({
        id: member.id,
        email: member.user.email || '',
        firstName: member.user.profile?.first_name || '',
        lastName: member.user.profile?.last_name || '',
        permissions: member.roles.map((role: Role) => role.role.name),
      });
    }

    return acc;
  }, []);

  $deal = currentDeal;
  $user = currentUser.user;
  $userRoles = currentUser.roles;
  $userCanDelete = currentUser.canDelete;
  $userCanEdit = currentUser.canEdit;
  $userCanAdd = currentUser.canAdd;
  $exclusiveRoles = roles.filter(r => r.exclusive === true);

  const filterRoles = () => {
    return $userCanDelete
      ? roles
      : roles.filter(r => r.name && $userRoles.includes(r.name));
  };
</script>

{#if $userCanAdd}
  <div class="row mb-3">
    <TeamMemberInvitationCard />
  </div>
{/if}
<div class="row">
  <CollapsibleTable name={'Regular'}>
    <TeamMemberTable />
  </CollapsibleTable>
</div>
{#if enterprises !== null}
  <br />
  {#each enterprises as enterprise}
    <div class="row">
      <EnterpriseStaffTable {enterprise} />
    </div>
    <br />
  {/each}
{/if}

<EditMemberPermissionsModal roles={filterRoles()} />
<RemoveTeamMemberConfirmModal />
<EnterprisePermissionsModal />
