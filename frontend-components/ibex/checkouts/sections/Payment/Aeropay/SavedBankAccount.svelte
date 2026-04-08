<script lang="ts">
  import {bankAccountsStore} from 'Store/aeropay/BankAccountsStore';

  import BankAccountItem from 'Components/ibex/checkouts/sections/Payment/BankAccountItem.svelte';
</script>

<div data-testid="aeropay-ach-transfer-saved-bank-account">
  <p>Select an existing connected account or connect a new one.</p>
  {#each $bankAccountsStore as bankAccount (bankAccount.id)}
    <BankAccountItem
      bankAccountId={bankAccount.id}
      bankName={bankAccount.bankName}
      selected={false}
      last4={bankAccount.mask}
      selectAccount={() => {}}
      disconnectBankAccount={async () => {}}
    />
  {/each}
</div>
