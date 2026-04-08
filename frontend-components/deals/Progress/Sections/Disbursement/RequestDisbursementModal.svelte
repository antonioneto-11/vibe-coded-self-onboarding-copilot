<script lang="ts">
  import {Modal} from 'Catalyst/components/Modal';
  import {Button} from 'Catalyst/components/Button';
  import {SectionNotice} from 'Catalyst/components/SectionNotice';
  import {disbursementRequestProjectionStore} from 'Store/deals/progress/disbursementRequestsStore';

  export let open: boolean = false;
  export let onCancel: () => void = () => {};
  export let onConfirm: () => void = () => {};
</script>

<Modal bind:open on:close={onCancel} size="md" title="Request Disbursement">
  <div class="p-4" slot="body">
    <div class="mb-3 text-sm font-medium text-gray-800">
      Total amount ready to disburse
    </div>
    <div class="pb-3 mb-3 text-xl font-medium text-gray-800 border-b">
      {#if $disbursementRequestProjectionStore}
        {$disbursementRequestProjectionStore.grossDisbursementAmount
          .formattedAmount}
        USD
      {/if}
    </div>

    {#if $disbursementRequestProjectionStore}
      <div class="grid grid-cols-2 gap-y-2 text-sm">
        <div class="text-gray-500 font-medium"># of Investors</div>
        <div class="text-right text-gray-800 font-medium">
          {$disbursementRequestProjectionStore.numberOfInvestors}
        </div>
        <div class="text-gray-500 font-medium">Gross Disbursement Amount</div>
        <div class="text-right text-gray-800 font-medium">
          {$disbursementRequestProjectionStore.grossDisbursementAmount
            .formattedAmount}
        </div>
        <div class="text-gray-500 font-medium">
          Commission
          {#if $disbursementRequestProjectionStore.commissionPercentage}
            ({$disbursementRequestProjectionStore.commissionPercentage})
          {/if}
        </div>
        <div class="text-right text-gray-800 font-medium">
          {$disbursementRequestProjectionStore.commissionAmount.formattedAmount}
        </div>
        <div class="text-gray-500 font-medium">
          Holdback
          {#if $disbursementRequestProjectionStore.holdbackPercentage}
            ({$disbursementRequestProjectionStore.holdbackPercentage})
          {/if}
        </div>
        <div class="text-right text-gray-800 font-medium">
          {$disbursementRequestProjectionStore.holdbackAmount.formattedAmount}
        </div>
      </div>

      <div class="mt-3 border-t pt-3">
        <div class="flex items-center justify-between text-sm font-bold">
          <div class="text-gray-500">Expected Net Disbursement Amount*</div>
          <div class="text-gray-800">
            {$disbursementRequestProjectionStore.expectedNetDisbursementAmount
              .formattedAmount}
          </div>
        </div>
        <div class="mt-1 text-xs text-gray-600">
          *subject to opt-outs and past due invoices
        </div>
      </div>
    {/if}

    <div class="mt-3">
      <SectionNotice
        semantic="info"
        title=""
        message="You have only 2 disbursement requests per month available."
      />
    </div>
  </div>
  <svelte:fragment slot="footer">
    <Button
      label="Cancel Request"
      style="outlined"
      data-testid="request-disbursement-cancel-button"
      on:click={onCancel}
    />
    <Button
      label="Confirm Request"
      style="filled"
      data-testid="request-disbursement-confirm-button"
      on:click={onConfirm}
    />
  </svelte:fragment>
</Modal>
