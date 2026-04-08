<script lang="ts">
  import {alerts} from 'Store/globalStore';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import {
    deal,
    showEnterprisePermissionsModal,
    selectedEnterprisePermissions,
    selectedEnterprise,
    updateEnterprisePermissions,
  } from 'Store/teamsPageStore';
  import {Permissions} from 'Store/teamsPageStore';
  import PermissionInput from './PermissionInput.svelte';
  import {
    addPrefixToScope,
    flatten,
  } from 'Utility/deals/teams/EnterpriseAccess';

  let dealPermissions = $selectedEnterprisePermissions
    ? $selectedEnterprisePermissions.dealPermissions
    : Permissions.None;

  let investorPermissions = $selectedEnterprisePermissions
    ? $selectedEnterprisePermissions.investorPermissions
    : Permissions.None;

  const closeModal = () => {
    selectedEnterprise.set(null);
    showEnterprisePermissionsModal.set(false);
  };

  const savePermissions = async () => {
    const scopes = [
      addPrefixToScope(dealPermissions, 'deals'),
      addPrefixToScope(investorPermissions, 'deals.investors'),
    ];

    await updateEnterprisePermissions(
      $deal.id,
      $selectedEnterprise.id,
      flatten(scopes)
    );

    alerts.add(
      'success',
      `${$selectedEnterprise.enterpriseName} permissions updated`,
      true,
      true
    );

    closeModal();
  };
</script>

<Modal
  centered
  isOpen={$showEnterprisePermissionsModal}
  mediumContent
  showDivider={false}
  close={closeModal}
>
  <div slot="title" class="title-wrapper">
    <div class="title">Permissions</div>
  </div>
  <div slot="content">
    <div class="content">
      <PermissionInput
        id="dealPermission"
        label="Deal Information"
        bind:value={dealPermissions}
      />
      <PermissionInput
        id="investorPermission"
        label="Investor Information"
        bind:value={investorPermissions}
      />
    </div>
    <div class="footer-container">
      <button class="btn btn-outline-dark" on:click={closeModal}>Cancel</button>
      <button
        class="btn btn-primary"
        data-testid="save-button"
        on:click={savePermissions}
      >
        Save
      </button>
    </div>
  </div>
</Modal>

<style lang="scss">
  .content {
    padding: 0.7rem 0;
  }

  .title {
    color: #000;
    font-size: 1.125rem;
    font-weight: 600;
    line-height: 1.75rem;
  }

  .footer-container {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 1rem;
    margin-top: 2rem;
  }
</style>
