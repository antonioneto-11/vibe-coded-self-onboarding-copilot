<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import {Card} from 'Catalyst/components/Card';
  import {Button} from 'Catalyst/components/Button';
  import {Badge} from 'Catalyst/components/Badge';
  import type {DividendSetupStatus} from 'Utility/companies/dividends/types';
  import {
    createConnectAccount,
    createAccountLink,
    disconnectStripe,
    getFundingWireInstructions,
  } from 'Utility/companies/dividends/api';
  import WireInstructionsModal from 'Components/Enterprise/Dividends/views/WireInstructionsModal.svelte';
  import {alerts} from 'Store/globalStore';

  export let status: DividendSetupStatus;
  export let companyId: number;

  const dispatch = createEventDispatcher<{updated: void}>();

  let settingUp = false;
  let disconnecting = false;
  let showDisconnectConfirm = false;
  let showWireInstructions = false;

  $: conn = status.connection;
  $: hasConnection = conn !== null;

  const handleSetupStripeAccount = async () => {
    settingUp = true;
    try {
      await createConnectAccount(companyId);
      const linkResult = await createAccountLink(companyId);
      window.location.href = linkResult.url;
    } catch (error) {
      console.error(error);
      alerts.add(
        'danger',
        error instanceof Error
          ? error.message
          : 'Failed to set up Stripe account.',
        true,
        true
      );
      settingUp = false;
    }
  };

  const handleCompleteOnboarding = async () => {
    settingUp = true;
    try {
      const linkResult = await createAccountLink(companyId);
      window.location.href = linkResult.url;
    } catch (error) {
      console.error(error);
      alerts.add(
        'danger',
        error instanceof Error
          ? error.message
          : 'Failed to generate Stripe onboarding link.',
        true,
        true
      );
      settingUp = false;
    }
  };

  const handleDisconnect = async () => {
    disconnecting = true;
    try {
      await disconnectStripe(companyId);
      alerts.add('success', 'Stripe connection removed successfully.');
      showDisconnectConfirm = false;
      dispatch('updated');
    } catch (error) {
      console.error(error);
      alerts.add(
        'danger',
        error instanceof Error
          ? error.message
          : 'Failed to remove Stripe connection.',
        true,
        true
      );
    } finally {
      disconnecting = false;
    }
  };

  const treasuryLabel = (s: string) => {
    const labels: Record<string, string> = {
      active: 'Active',
      pending: 'Pending',
      inactive: 'Inactive',
      unrequested: 'Unrequested',
    };
    return labels[s] ?? s;
  };

  const treasurySemantic = (
    s: string
  ): 'success' | 'warning' | 'error' | 'info' => {
    if (s === 'active') return 'success';
    if (s === 'pending') return 'warning';
    return 'error';
  };
</script>

{#if !hasConnection}
  <Card elevation={1} class="mb-6" data-testid="setup-status-banner">
    <div class="flex items-center gap-4 px-5 py-4">
      <div
        class="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-warning-50"
      >
        <span class="material-symbols-rounded text-xl text-warning-600"
          >warning</span
        >
      </div>
      <div class="flex-1 min-w-0">
        <div class="flex items-center gap-2 mb-0.5">
          <span class="text-sm font-semibold text-neutral-900"
            >Dividend Setup</span
          >
          <Badge label="Action Required" semantic="warning" size="sm" />
        </div>
        <p class="text-[13px] text-neutral-600 m-0">{status.message}</p>
      </div>
      <div class="flex-shrink-0">
        <Button
          label="Set up Stripe account"
          size="md"
          leadingIcon="account_balance"
          on:click={handleSetupStripeAccount}
          disabled={settingUp}
          data-testid="create-connect-account-btn"
        />
      </div>
    </div>
  </Card>
{:else}
  <Card elevation={1} class="mb-6" data-testid="setup-status-banner">
    <div class="p-5">
      <div class="mb-4">
        <div class="flex items-center gap-2 mb-1.5">
          <span class="material-symbols-rounded text-xl text-brand-600"
            >account_balance</span
          >
          <span class="text-[15px] font-semibold text-neutral-900"
            >Stripe Connection</span
          >
          {#if status.status === 'ready'}
            <Badge label="Ready" semantic="success" size="sm" />
          {:else if status.status === 'pending_verification'}
            <Badge label="Verification Pending" semantic="warning" size="sm" />
          {:else if status.status === 'needs_onboarding' || status.status === 'needs_fa'}
            <Badge label="Onboarding Required" semantic="warning" size="sm" />
          {/if}
        </div>
        <p class="text-[13px] text-neutral-600 m-0">{status.message}</p>
      </div>

      <div class="flex flex-col gap-2 bg-neutral-50 rounded-lg px-4 py-3 mb-4">
        <div class="flex items-center justify-between gap-4">
          <span class="text-[13px] text-neutral-500 whitespace-nowrap"
            >Connect Account</span
          >
          <span
            class="text-[13px] text-neutral-900 font-mono text-xs text-right"
            >{conn.connectAccountId}</span
          >
        </div>

        {#if conn.businessName}
          <div class="flex items-center justify-between gap-4">
            <span class="text-[13px] text-neutral-500 whitespace-nowrap"
              >Business Name</span
            >
            <span class="text-[13px] text-neutral-900 text-right"
              >{conn.businessName}</span
            >
          </div>
        {/if}

        <div class="flex items-center justify-between gap-4">
          <span class="text-[13px] text-neutral-500 whitespace-nowrap"
            >Treasury</span
          >
          <Badge
            label={treasuryLabel(conn.treasuryStatus)}
            semantic={treasurySemantic(conn.treasuryStatus)}
            size="sm"
          />
        </div>

        {#if conn.financialAccountId}
          <div class="flex items-center justify-between gap-4">
            <span class="text-[13px] text-neutral-500 whitespace-nowrap"
              >Financial Account</span
            >
            <span
              class="text-[13px] text-neutral-900 font-mono text-xs text-right"
              >{conn.financialAccountId}</span
            >
          </div>
        {/if}

        {#if conn.fundingBank}
          <div class="flex items-center justify-between gap-4">
            <span class="text-[13px] text-neutral-500 whitespace-nowrap"
              >Funding Bank</span
            >
            <span
              class="text-[13px] text-neutral-900 text-right flex items-center gap-1.5"
            >
              {conn.fundingBank.bankName ?? 'Bank'}
              {#if conn.fundingBank.last4}
                <span class="font-mono text-xs"
                  >&bull;&bull;&bull;&bull; {conn.fundingBank.last4}</span
                >
              {/if}
              {#if conn.fundingBank.accountType}
                <span class="text-neutral-500 text-xs"
                  >({conn.fundingBank.accountType})</span
                >
              {/if}
            </span>
          </div>
        {/if}
      </div>

      <div class="flex items-center gap-3 flex-wrap">
        {#if status.status === 'needs_onboarding' || status.status === 'needs_fa'}
          <Button
            label="Complete Stripe onboarding"
            size="md"
            leadingIcon="open_in_new"
            on:click={handleCompleteOnboarding}
            disabled={settingUp}
            data-testid="complete-onboarding-btn"
          />
        {:else if status.status === 'needs_bank_link'}
          <Button
            label="View Funding Instructions"
            style="outlined"
            semantic="neutral"
            size="md"
            leadingIcon="account_balance"
            on:click={() => (showWireInstructions = true)}
            data-testid="view-funding-instructions-btn"
          />
        {/if}

        {#if showDisconnectConfirm}
          <div class="flex items-center gap-3 flex-wrap">
            <p class="text-[13px] text-error-600 m-0">
              This will permanently delete the Stripe account and all associated
              data. Are you sure?
            </p>
            <div class="flex gap-2">
              <Button
                label="Cancel"
                style="outlined"
                semantic="neutral"
                size="sm"
                on:click={() => (showDisconnectConfirm = false)}
              />
              <Button
                label={disconnecting ? 'Removing...' : 'Yes, remove'}
                semantic="error"
                size="sm"
                disabled={disconnecting}
                on:click={handleDisconnect}
                data-testid="confirm-disconnect-btn"
              />
            </div>
          </div>
        {:else}
          <Button
            label="Remove connection"
            style="outlined"
            semantic="error"
            size="sm"
            leadingIcon="link_off"
            on:click={() => (showDisconnectConfirm = true)}
            data-testid="disconnect-btn"
          />
        {/if}
      </div>
    </div>
  </Card>

  <WireInstructionsModal
    bind:open={showWireInstructions}
    {companyId}
    fetchFn={() => getFundingWireInstructions(companyId)}
    onClose={() => (showWireInstructions = false)}
  />
{/if}
