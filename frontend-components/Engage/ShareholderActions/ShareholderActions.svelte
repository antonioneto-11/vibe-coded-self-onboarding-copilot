<script lang="ts">
  import AddressChangeModal from 'Components/Engage/ShareholderActions/AddressChangeModal.svelte';
  import ShareTransferModal from 'Components/Engage/ShareholderActions/ShareTransferModal.svelte';
  import ActionButton from 'Components/Engage/ShareholderActions/ActionButton.svelte';
</script>

<div class="shareholder-actions" data-testid="main-shareholder_actions">
  <div class="request-container">
    <div class="request-info">
      <h5 class="title">Request Address Change</h5>
      <p class="description">
        Change the address associated with this shareholder
      </p>
    </div>
    <AddressChangeModal />
  </div>
  <div class="request-container" data-testid="share-transfer-container">
    <div class="request-info">
      <h5 class="title" data-testid="share-transfer-title">
        Request Share Transfer
      </h5>
      <p class="description" data-testid="share-transfer-description">
        Transfer shares from investments in this company to another shareholder
        OR update the registration name for one of your holdings.
      </p>
    </div>
    <ShareTransferModal />
  </div>
  <div class="request-container">
    <div class="request-info">
      <h5 class="title">Additional Inquiries</h5>
      <p class="description">
        Contact DealMaker Shareholder Services for further requests
      </p>
    </div>
    <ActionButton
      href="https://support.dealmaker.tech/hc/en-us/categories/18016454215060-Shareholder-Services"
      content="Contact Us"
    />
  </div>
</div>

<style lang="postcss">
  .shareholder-actions {
    background-color: white;
    border-radius: 0.25rem;
    height: auto;
    max-width: 58.75rem;
    margin: 1rem auto;
    width: auto;
    padding: 1.625rem 1.5rem 0;
  }

  .request-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 1.625rem;
  }

  .title {
    font-weight: 500;
    font-size: 1rem;
    line-height: 1.75rem;
    color: #101828;
    margin-bottom: 0;
  }

  .description {
    font-weight: 500;
    font-size: 0.875rem;
    line-height: 1.375rem;
    color: #595959;
    min-height: 2rem;
    margin-bottom: 0;
  }
</style>
