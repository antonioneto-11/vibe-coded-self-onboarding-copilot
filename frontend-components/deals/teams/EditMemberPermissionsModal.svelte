<script lang="ts">
  import {alerts} from 'Store/globalStore';
  import {
    showPermissionsModal,
    selectedMember,
    currentMemberSelectedPermissions,
    teamMembers,
    updateMemberPermissions,
    ErrorCode,
  } from 'Store/teamsPageStore';
  import RoleTile from './RoleTile.svelte';
  import type {Role} from 'Types/teams';

  export let roles: Role[] = [];

  const closeModal = () => {
    selectedMember.set({
      id: null,
      firstName: '',
      lastName: '',
      email: '',
      permissions: [],
    });
    showPermissionsModal.set(false);
    currentMemberSelectedPermissions.set([]);
  };

  const saveMember = async () => {
    try {
      const updatedMember = await updateMemberPermissions({
        id: $selectedMember.id,
        permissions: $currentMemberSelectedPermissions,
      });

      if (!updatedMember) {
        throw new Error(
          'An error occurred updating the team member. Please try again or contact support'
        );
      }

      currentMemberSelectedPermissions.set(Object.values(updatedMember));

      teamMembers.update(existingMembers =>
        existingMembers.map(member =>
          member.id === $selectedMember.id
            ? {...member, permissions: $currentMemberSelectedPermissions}
            : member
        )
      );

      updateUniquePerDealPermissions();

      alerts.add('success', 'Team member successfully updated', true, true);
    } catch (error) {
      if (error instanceof Error) {
        let errorMessage: string;

        switch (error.message) {
          case ErrorCode.SIGNATORY_IS_INVESTOR:
            errorMessage = `The user with this email address (${$selectedMember.email}) is already an investor in this deal. Please assign the signatory role to another user.`;

            break;

          default:
            errorMessage = error.message;

            break;
        }

        alerts.add('danger', errorMessage, true, true);
      }
    } finally {
      closeModal();
    }
  };

  $: memberFullName = () => {
    return `${$selectedMember.firstName ?? ''} ${
      $selectedMember.lastName ?? ''
    }`;
  };

  const updateUniquePerDealPermissions = () => {
    const uniqueRoles = roles
      .filter(role => {
        return (
          $currentMemberSelectedPermissions.includes(role.name) &&
          role.unique_per_deal === true
        );
      })
      .map(role => role.name);

    teamMembers.update(existingMembers =>
      existingMembers.map(member =>
        member.id === $selectedMember.id
          ? member
          : {
              ...member,
              permissions: member.permissions.filter(
                permission => !uniqueRoles.includes(permission)
              ),
            }
      )
    );
  };
</script>

<div
  class="modal"
  tabindex="-1"
  data-testid="edit_permissions_modal"
  style="display: {$showPermissionsModal ? 'block' : 'none'}"
>
  <div
    class="modal-dialog modal-dialog-centered modal-xl modal-dialog-scrollable"
  >
    <div class="modal-content">
      <div class="modal-body">
        <h4 class="text-muted">
          Edit permissions for <strong>{memberFullName()}</strong>
        </h4>

        <p class="text-muted">
          Choose permissions for {memberFullName()} by clicking on the tiles below.
          Permissions will affect how {memberFullName()} is able to interact with
          investors in this deal. To learn more about each permission option,
          <a
            href="https://help.dealmaker.tech/roles-and-permissions-1"
            target="_blank"
          >
            read our knowledgebase article here
          </a>
        </p>

        <div class="row row-cols-2">
          {#each roles as role}
            <RoleTile {role} />
          {/each}
        </div>

        <div class="alert alert-info" role="alert" data-no-dismiss="true">
          <div class="media">
            <div class="media-object">
              <i class="fas fa-info-circle mr-2" />
            </div>

            <div class="media-body">
              <strong>Default Member Permissions</strong> (available to everyone
              in addition to options checked above)
              <ul>
                <li>
                  Invite and interact with portal visitors (except <strong
                    >Read-only</strong
                  >
                  members)
                  <ul>
                    <li>
                      Add and edit notes, tags, and update information for each
                      visitor
                    </li>
                    <li>Add documents for each visitor</li>
                    <li>Record transactions for each visitor</li>
                  </ul>
                </li>
                <li>Generate reports containing visitor data</li>
                <li>View the progress page</li>
                <li>
                  Invite new members with the same permissions as themselves
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div class="modal-footer bg-lighter">
        <button class="btn btn-link text-primary" on:click={closeModal}>
          Cancel
        </button>
        <button class="btn btn-primary" on:click={saveMember}>
          Update {memberFullName()}
        </button>
      </div>
    </div>
  </div>
</div>
