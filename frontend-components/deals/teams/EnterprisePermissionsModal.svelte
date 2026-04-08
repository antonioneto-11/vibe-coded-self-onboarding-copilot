<script lang="ts">
  import EnterprisePermissionsSelect from './EnterprisePermissionsSelect.svelte';
  import {
    showEnterprisePermissionsModal,
    deal,
    selectedEnterprise,
    selectedEnterprisePermissions,
    updateEnterprisePermissions,
    Permissions,
  } from 'Store/teamsPageStore';
  import {
    addPrefixToScope,
    flatten,
  } from 'Utility/deals/teams/EnterpriseAccess';
  import {alertStore} from 'Store/LocalAlertStore';
  import LocalAlert from 'Components/Common/LocalAlert.svelte';

  let dealPermissions: string;
  let investorPermissions: string;

  const closeModal = () => {
    selectedEnterprise.set(null);
    showEnterprisePermissionsModal.set(false);
  };

  const resetForm = () => {
    dealPermissions = $selectedEnterprisePermissions
      ? $selectedEnterprisePermissions.dealPermissions
      : Permissions.None;
    investorPermissions = $selectedEnterprisePermissions
      ? $selectedEnterprisePermissions.investorPermissions
      : Permissions.None;
  };

  const onUpdatePermissions = async () => {
    const scopes = [
      addPrefixToScope(dealPermissions, 'deals'),
      addPrefixToScope(investorPermissions, 'deals.investors'),
    ];

    await updateEnterprisePermissions(
      $deal.id,
      $selectedEnterprise.id,
      flatten(scopes)
    );

    alertStore.setAlert({type: 'success', message: 'Role updated'});
  };

  selectedEnterprisePermissions.subscribe(() => resetForm());
</script>

{#if $selectedEnterprise}
  <div
    class="modal"
    tabindex="-1"
    data-testid="enterprise_permissions_modal"
    style="display: {$showEnterprisePermissionsModal ? 'block' : 'none'}"
  >
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-body">
          <h4 class="text-muted" data-testid="title">
            {$selectedEnterprise?.enterpriseName} Organization Permissions
          </h4>

          <b class="form-label">Permissions</b>
          <div class="my-2">
            <LocalAlert />
          </div>
          <table class="table table-bordered">
            <tbody>
              <tr>
                <th><b>Data</b></th>
                <th><b>Permissions</b></th>
              </tr>
              <EnterprisePermissionsSelect
                title="Deal Information"
                bind:value={dealPermissions}
                on:change={onUpdatePermissions}
              />
              <EnterprisePermissionsSelect
                title="Investor Information"
                bind:value={investorPermissions}
                on:change={onUpdatePermissions}
              />
            </tbody>
          </table>
        </div>

        <div class="modal-footer bg-lighter">
          <button class="btn btn-link text-primary" on:click={closeModal}>
            Close
          </button>
        </div>
      </div>
    </div>
  </div>
{/if}
