<script lang="ts">
  import {onMount} from 'svelte';
  import LoadingSpinner from 'Ui/LoadingSpinner.svelte';
  import BankAccountItem from 'Components/ibex/checkouts/sections/Payment/BankAccountItem.svelte';
  import {acssBankAccountsStore} from 'Store/stripe/BankAccountsStore';
  import {paymentInfoStore} from 'Store/ibex/checkouts/paymentInfoStore';
  import type {BankAccount} from 'Store/stripe/BankAccountsStore';

  let isLoading: boolean = false;

  const selectedAccount = (bankAccountId: string) => {
    acssBankAccountsStore.select(bankAccountId);
  };

  const disconnectBankAccount = async (bankAccountId: string) => {
    await paymentInfoStore.detachBankAccount(bankAccountId);

    acssBankAccountsStore.remove(bankAccountId);
  };

  onMount(async () => {
    isLoading = true;

    const bankAccounts: BankAccount[] =
      await paymentInfoStore.fetchSavedBankAccounts('acss');
    acssBankAccountsStore.set(bankAccounts);
    isLoading = false;
  });
</script>

<div>
  <p>Select an existing connected account or connect a new one.</p>
  {#if isLoading}
    <LoadingSpinner />
  {:else}
    {#each $acssBankAccountsStore as bankAccount (bankAccount.id)}
      <BankAccountItem
        bankAccountId={bankAccount.id}
        pending={bankAccount.state === 'pending'}
        bankName={bankAccount.bank_name}
        selected={bankAccount.selected}
        last4={bankAccount.last4}
        accountBalanceFormatted={bankAccount.account_balance_formatted}
        verificationLink={bankAccount.verificationLink}
        selectAccount={() => selectedAccount(bankAccount.id)}
        disconnectBankAccount={() => disconnectBankAccount(bankAccount.id)}
      />
    {/each}
  {/if}
</div>
