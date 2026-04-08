<script lang="ts">
  import * as yup from 'yup';
  import type {Role, SavedMember} from 'Store/teamsPageStore';
  import {
    existingRoles,
    selectedMember,
    showPermissionsModal,
    showRemoveConfirmationModal,
    teamMembers,
    userCanAdd,
    userCanEdit,
    deal,
  } from 'Store/teamsPageStore';
  import SectionContainer from './locals/SectionContainer.svelte';
  import InputField from './locals/InputField.svelte';
  import InviteButton from './locals/InviteButton.svelte';
  import PermissionsModal from './locals/PermissionsModal.svelte';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import type {
    CurrentUser,
    ITeamMember,
    Role as SchemaRole,
    Deal as SchemaDeal,
    Enterprise as SchemaEnterprise,
  } from 'Types/teams';
  import {user, userCanDelete} from 'Store/teamsPageStore';
  import DataTable from './locals/DataTable.svelte';
  import Permissions from './locals/Permissions.svelte';
  import RemoveTeamMemberConfirmModal from 'Components/deals/teams/RemoveTeamMemberConfirmModal.svelte';
  import EnterpriseTable from './locals/Enterprise/Table.svelte';

  export let roles: SchemaRole[] = [];
  export let currentUser: CurrentUser;
  export let existingMembers: SavedMember[] = [];
  export let currentDeal: SchemaDeal;
  export let enterprises: SchemaEnterprise[] = [];

  $user = currentUser.user;
  $userCanDelete = currentUser.canDelete;
  $userCanEdit = currentUser.canEdit;
  $userCanAdd = currentUser.canAdd;
  $existingRoles = roles;
  $deal = currentDeal;
  $teamMembers = existingMembers.reduce((acc: ITeamMember[], member) => {
    const index = acc.findIndex(n => n.email === member.user.email);

    if (index !== -1) {
      acc[index].permissions.push(member.roles[0].role.name);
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

  const filterRoles = () => {
    return $userCanDelete
      ? $existingRoles
      : $existingRoles.filter(
          r => r.name && currentUser.roles.includes(r.name)
        );
  };

  const validationSchema = yup.object().shape({
    email: yup.string().email().required(),
  });

  let isValid: boolean = false;
</script>

<div class="content">
  <SectionContainer
    title="Invite a team member"
    description="An email will be sent after a permissions update or 5 minutes after being initially added."
  >
    <Form schema={validationSchema} bind:valid={isValid}>
      <InputField
        label="Email *"
        placeholder="Email"
        type="email"
        name="email"
        data-testid="email-input"
        bind:value={$selectedMember.email}
      />
      <div class="first-last-name">
        <InputField
          label="First Name"
          name="firstName"
          placeholder="First Name"
          data-testid="first-name-input"
          bind:value={$selectedMember.firstName}
        />
        <InputField
          label="Last Name"
          name="lastName"
          placeholder="Last Name"
          data-testid="last-name-input"
          bind:value={$selectedMember.lastName}
        />
      </div>
      <Permissions />
    </Form>
  </SectionContainer>
  <div class="invite-button-container">
    <InviteButton isInviteButtonEnabled={isValid} />
  </div>
  {#if $teamMembers.length > 0}
    <DataTable />
  {/if}
  {#if enterprises.length > 0}
    <EnterpriseTable {enterprises} />
  {/if}
</div>
{#if $showPermissionsModal}
  <PermissionsModal roles={filterRoles()} />
{/if}

{#if $showRemoveConfirmationModal}
  <RemoveTeamMemberConfirmModal />
{/if}

<style lang="scss">
  .content {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-evenly;
    width: 100%;
  }

  .first-last-name {
    display: flex;
    justify-content: flex-end;
    align-items: flex-start;
    gap: 1rem;
    align-self: stretch;
    margin-bottom: 1rem;
    margin-top: 1rem;
  }

  .invite-button-container {
    margin-top: 2rem;
  }
</style>
