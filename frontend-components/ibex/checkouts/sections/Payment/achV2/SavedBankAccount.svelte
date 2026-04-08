<script lang="ts">
  import {onMount} from 'svelte';
  import LoadingSpinner from 'Ui/LoadingSpinner.svelte';
  import BankAccountItem from 'Components/ibex/checkouts/sections/Payment/BankAccountItem.svelte';
  import {achV2BankAccountsStore} from 'Store/stripe/BankAccountsStore';
  import {paymentInfoStore} from 'Store/ibex/checkouts/paymentInfoStore';
  import type {BankAccount} from 'Store/stripe/BankAccountsStore';

  const message: string =
    'Select an existing connected account or connect a new one.';
  let isLoading: boolean = false;

  onMount(async () => {
    isLoading = true;

    const bankAccounts: BankAccount[] =
      await paymentInfoStore.fetchSavedBankAccounts('ach_transfer_v2');
    achV2BankAccountsStore.set(bankAccounts);
    isLoading = false;
  });

  const selectedAccount = (bankAccountId: string) => {
    achV2BankAccountsStore.select(bankAccountId);
  };

  const disconnectBankAccount = async (bankAccountId: string) => {
    await paymentInfoStore.detachBankAccount(bankAccountId);

    achV2BankAccountsStore.remove(bankAccountId);
  };
</script>

<div>
  <p>{message}</p>
  {#if isLoading}
    <LoadingSpinner />
  {:else}
    {#each $achV2BankAccountsStore as bankAccount (bankAccount.id)}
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
