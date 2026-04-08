<script lang="ts" context="module">
  export const ModalActions: {[key: string]: string} = {
    Show: 'show',
    Edit: 'edit',
    Create: 'create',
  };
</script>

<script lang="ts">
  import {createEventDispatcher, onMount} from 'svelte';

  import {Permissions} from 'Store/developer/apiSettingsStore';
  import type {
    Application,
    ApiSettingsStore,
    Owner,
  } from 'Store/developer/apiSettingsStore';

  import PermissionsSelect from './PermissionsSelect.svelte';

  import Modal from 'Ui/Modal.svelte';
  import Select from 'Components/Common/Form/Select.svelte';
  import CopyToClipboardBox from 'Components/deals/settings/Common/CopyToClipboardBox.svelte';
  import {createScopeString} from 'Store/developer/apiSettingsStore';
  import Form from 'Components/Common/Form/Form.svelte';

  const dispatch = createEventDispatcher();

  export let isModalOpened: boolean;
  export let action: string;
  export let application: Application = null;
  export let entityName = 'Application';
  export let keysStore: ApiSettingsStore;

  $: title = getTitle(action);

  let name: string;
  let dealPermissions: string;
  let investorPermissions: string;
  let companyPermissions: string;
  let webhookPermissions: string;
  let errors: string[];
  let inProgress: boolean;

  let owners: Owner[] = [];
  let showOwnerPicker: boolean = false;
  let selectedOwnerId: string;
  let selectedOwnerName: string;

  const isEmpty = (str: string | string[]) => {
    return !str || str.length === 0;
  };

  const addError = (error: string) => {
    errors = [...errors, error];
  };

  const validate = () => {
    errors = [];

    if (showOwnerPicker && isEmpty(selectedOwnerId))
      addError("Company can't be blank");

    if (isEmpty(name)) addError("Key Name can't be blank");

    if (
      isEmpty(dealPermissions) &&
      isEmpty(investorPermissions) &&
      isEmpty(companyPermissions) &&
      isEmpty(webhookPermissions)
    )
      addError("Permissions can't be blank");

    return isEmpty(errors);
  };

  const setSelectedOwner = () => {
    if (!showOwnerPicker) return;

    if (application?.ownerId) {
      const selectedOwner = owners.find(
        owner => owner.id === application.ownerId
      );

      selectedOwnerName = selectedOwner.name;
      selectedOwnerId = selectedOwner.id;
    } else {
      selectedOwnerName = null;
      selectedOwnerId = null;
    }
  };

  const resetForm = () => {
    errors = [];
    inProgress = false;
    name = application ? application.name : '';
    dealPermissions = application
      ? application.dealPermissions
      : Permissions.None;
    investorPermissions = application
      ? application.investorPermissions
      : Permissions.None;
    companyPermissions = application
      ? application.companyPermissions
      : Permissions.None;
    webhookPermissions = application
      ? application.webhookPermissions
      : Permissions.None;
    setSelectedOwner();
  };

  const closeModal = () => {
    isModalOpened = false;
    resetForm();
    dispatch('closeModal', {isModalOpened});
  };

  const onSubmitAction = async () => {
    const params = {
      name,
      dealPermissions,
      investorPermissions,
      companyPermissions,
      webhookPermissions,
      owner_id: showOwnerPicker ? selectedOwnerId : null,
    };

    if (action === ModalActions.Create) {
      await keysStore.createApplication(params);
    } else {
      await keysStore.updateApplication(application, params);
    }
  };

  const onSubmit = async () => {
    if (action === ModalActions.Show) return;

    if (validate()) {
      inProgress = true;
      try {
        await onSubmitAction();
        closeModal();
      } catch (error) {
        addError(error.message);
      } finally {
        inProgress = false;
      }
    }
  };

  const onDelete = async () => {
    if (action !== ModalActions.Edit) return;

    inProgress = true;

    try {
      await keysStore.deleteApplication(application);
      closeModal();
    } catch (error) {
      addError(error.message);
    } finally {
      inProgress = false;
    }
  };

  const getTitle = (titleAction: string): string => {
    switch (titleAction) {
      case ModalActions.Create:
        return `Create ${entityName} Key`;
      case ModalActions.Show:
        return `View ${entityName} Key`;
      case ModalActions.Edit:
        return `Edit ${entityName} Key`;
      default:
        return '';
    }
  };

  resetForm();

  onMount(async () => {
    if (!keysStore.isCompanyStore()) return;

    owners = await keysStore.loadPossibleOwners();

    if (owners.length > 1) {
      showOwnerPicker = true;
      setSelectedOwner();
    }
  });
</script>

<Modal isOpened={isModalOpened} {title} on:closeModal={closeModal}>
  <form on:submit|preventDefault={onSubmit}>
    <div class="modal-body">
      <div class="container">
        {#if !isEmpty(errors)}
          {#each errors as error}
            <div class="alert alert-danger">{error}</div>
          {/each}
        {/if}

        {#if showOwnerPicker}
          <div class="mb-3">
            <Form>
              <label for="owner" class="form-label">Company</label>
              <Select
                name="owner"
                items={owners}
                selectedLabel={selectedOwnerName}
                labelField="name"
                valueField="id"
                bind:value={selectedOwnerId}
                disabled={action === ModalActions.Show}
                placeholder="Select"
              />
            </Form>
          </div>
        {/if}

        <div class="mb-3">
          <label for="applicationName" class="form-label">Key Name</label>
          <input
            type="text"
            class="form-control"
            id="applicationName"
            placeholder="Your key name"
            disabled={action === ModalActions.Show}
            bind:value={name}
          />
        </div>

        {#if action === ModalActions.Show || action === ModalActions.Edit}
          <div class="mb-3">
            <label for="publicKey" class="form-label">Public Key</label>
            <div class="public-key">
              <CopyToClipboardBox name="Public Key" value={application.uid} />
            </div>
          </div>
        {/if}

        <div class="mb-3 permissions">
          <b class="form-label">Permissions</b>
          <table class="table table-bordered">
            <tbody>
              <tr>
                <th><b>Data</b></th>
                <th><b>Permissions</b></th>
              </tr>
              <PermissionsSelect
                title="Deal Information"
                disabled={action === ModalActions.Show}
                bind:value={dealPermissions}
              />
              <PermissionsSelect
                title="Investor Information"
                disabled={action === ModalActions.Show}
                bind:value={investorPermissions}
              />
              <PermissionsSelect
                title="Company Information"
                disabled={action === ModalActions.Show}
                bind:value={companyPermissions}
              />
              <PermissionsSelect
                title="Webhook Information"
                disabled={action === ModalActions.Show}
                bind:value={webhookPermissions}
              />
            </tbody>
          </table>
        </div>

        {#if action === ModalActions.Show}
          <div class="mb-3">
            <label for="publicKey" class="form-label">Scope</label>
            <div class="public-key">
              <CopyToClipboardBox
                name="Public Key"
                value={createScopeString(application.scopes)}
              />
            </div>
          </div>
        {/if}

        {#if action === ModalActions.Edit}
          <div class="d-grid gap-2 mb-3">
            <button
              class="btn btn-danger delete-button"
              disabled={inProgress}
              type="button"
              on:click={onDelete}
            >
              Delete this key
            </button>
          </div>
        {/if}
      </div>
    </div>
    <div class="modal-footer">
      {#if action === ModalActions.Show}
        <button
          type="button"
          class="btn btn-primary"
          data-dismiss="modal"
          on:click={closeModal}
        >
          Close
        </button>
      {:else}
        <button
          type="button"
          class="btn btn-link"
          data-dismiss="modal"
          on:click={closeModal}
        >
          Cancel
        </button>
        <button type="submit" class="btn btn-primary" disabled={inProgress}>
          {#if inProgress}
            Saving
          {:else if action === ModalActions.Create}
            Continue
          {:else}
            Save and Close
          {/if}
        </button>
      {/if}
    </div>
  </form>
</Modal>

<style>
  .table-bordered th {
    border: 1px solid #ceccca;
  }

  .delete-button {
    width: 100%;
  }

  .public-key {
    margin-top: -3rem;
  }
</style>
