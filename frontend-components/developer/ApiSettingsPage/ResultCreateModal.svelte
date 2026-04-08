<script lang="ts">
  import CopyToClipboardBox from 'Components/deals/settings/Common/CopyToClipboardBox.svelte';
  import {
    createApplicationResponseStore,
    createScopeString,
  } from 'Store/developer/apiSettingsStore';

  import Modal from 'Ui/Modal.svelte';

  const closeModal = () => {
    createApplicationResponseStore.reset();
  };
</script>

<Modal
  isOpened={!!$createApplicationResponseStore}
  title="Create Application Key"
  on:closeModal={closeModal}
>
  <div class="modal-body">
    <div class="container">
      <div class="alert alert-success">
        <i class="fas fa-fw fa-check" />
        <strong> Your application has been created </strong>
      </div>

      <div class="mb-3">
        <label for="publicKey" class="form-label">Public Key</label>
        <div class="copy-clipboard">
          <CopyToClipboardBox
            name="Public Key"
            value={$createApplicationResponseStore.uid}
          />
        </div>
      </div>

      <div>
        <label for="secretKey" class="form-label">Secret Key</label>
        <div class="copy-clipboard">
          <CopyToClipboardBox
            name="Secret Key"
            value={$createApplicationResponseStore.secret}
          />
        </div>
        <div id="secretHelpBlock" class="form-text">Hidden after creation.</div>
      </div>

      <div>
        <label for="scopes" class="form-label">Scopes</label>
        <div class="copy-clipboard">
          <CopyToClipboardBox
            name="Scopes"
            value={createScopeString($createApplicationResponseStore.scopes)}
          />
        </div>
      </div>
    </div>
  </div>
  <div class="modal-footer">
    <button
      type="button"
      class="btn btn-primary"
      data-dismiss="modal"
      on:click={closeModal}
    >
      Close
    </button>
  </div>
</Modal>

<style>
  .form-text {
    font-size: 0.875em;
    color: #6c757d;
    margin-top: -1rem;
    margin-bottom: 1rem;
  }

  .copy-clipboard {
    margin-top: -3rem;
  }
</style>
