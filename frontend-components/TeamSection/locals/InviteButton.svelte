<script lang="ts">
  import {
    incrementMemberList,
    updateChecklistRoles,
  } from 'Components/Common/SideNavigationMenu/helpers';
  import {alerts} from 'Store/globalStore';
  import {selectedMember, postMember} from 'Store/teamsPageStore';
  import type {SavedMember} from 'Store/teamsPageStore';
  import {saveMember} from '../helper';

  export let isInviteButtonEnabled: boolean = false;

  const handleAddMember = async () => {
    if (!isInviteButtonEnabled) {
      return;
    }
    const newMember = {
      id: 'NEW',
      firstName: $selectedMember.firstName,
      lastName: $selectedMember.lastName,
      email: $selectedMember.email,
      permissions: [],
    };

    const savedMember: SavedMember | boolean = await postMember(newMember);

    if (typeof savedMember !== 'boolean' && savedMember) {
      $selectedMember.id = savedMember.id;

      saveMember({isEditting: false});
      incrementMemberList(savedMember);
      updateChecklistRoles();

      alerts.add('success', 'Team member successfully added');
    } else {
      alerts.add(
        'danger',
        'An error occurred adding the team member. Please try again or contact support'
      );
    }

    isInviteButtonEnabled = false;
  };
</script>

<div class="button-container">
  <button
    disabled={!isInviteButtonEnabled}
    class="btn btn-primary save-button"
    on:click={handleAddMember}
  >
    Invite
  </button>
</div>

<style lang="scss">
  .button-container {
    display: flex;
    justify-content: center;
    align-items: center;
    bottom: 1rem;
    width: 10rem;
    gap: 1rem;
    padding: 0.5rem;

    border-radius: 3rem;
    background: #fcfcfd;

    box-shadow:
      0px 2px 4px -2px rgba(16, 24, 40, 0.06),
      0px 4px 8px -2px rgba(16, 24, 40, 0.1);

    .save-button {
      padding: 0.5rem 0.875rem;
      gap: 0.5rem;
      flex: 1 0 0;

      border-radius: 1.75rem;
      border: 1px solid #2e9990;
      background: #2e9990;

      box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);

      font-size: 0.875rem;
      font-weight: 500;
      line-height: 1.25rem;

      &:disabled {
        cursor: not-allowed;
      }
    }
  }
</style>
