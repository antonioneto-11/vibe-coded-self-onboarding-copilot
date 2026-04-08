<script lang="ts">
  import ThreeDotsDropdown from 'Components/Common/Dropdowns/ThreeDotsDropdown.svelte';
  import {alerts} from 'Store/globalStore';
  import AlertCircle from 'Components/Common/icons/AlertCircle.svelte';
  import RightArrow from 'Components/Common/icons/RightArrow.svelte';

  export let bankAccountId: string;
  export let pending: boolean = false;
  export let bankName: string;
  export let selected: boolean;
  export let last4: string;
  export let accountBalanceFormatted: string = '';
  export let verificationLink: string = '';
  export let disconnectBankAccount: () => Promise<void>;
  export let selectAccount: () => void;

  let isDisconnecting: boolean = false;
  let isDropdownOpen: boolean = false;

  const onDisconnectAccount = async () => {
    isDisconnecting = true;

    try {
      if (
        confirm(
          `Please confirm you'd like to disconnect your ${bankName} credentials from DealMaker. If you wish to re-connect this institution in the future, simply add it again using the Connect Bank button.`
        )
      ) {
        await disconnectBankAccount();
        isDropdownOpen = false;
      }
    } catch (error) {
      alerts.add('danger', error.message, true, true);
    } finally {
      isDisconnecting = false;
    }
  };
</script>

<div
  class="rounded border position-relative item-container"
  data-testid="bank-account-item-{bankAccountId}"
>
  <div class="p-1">
    <div class="list-group-flush">
      <div
        class="list-group-item list-group-item-action d-flex flex-row flex-sm-row align-items-left justify-content-between pr-1 border-0"
        on:click={selectAccount}
        on:keydown={selectAccount}
        role="button"
        tabindex="0"
      >
        <div class="bank-name-container">
          <div class="d-flex flex-row">
            <input
              type="radio"
              name="selected-bank"
              disabled={pending}
              checked={!!selected && !pending}
            />
            <span class="bank-name" data-testid="bank-name-span">
              {bankName}
            </span>
          </div>
          <div class="d-flex flex-row">
            <span class="account-details" data-testid="last-4-digits">
              ***{last4}
            </span>
          </div>
          {#if pending}
            <div class="d-flex flex-row">
              <span
                class="d-flex account-details"
                data-testid="verification-pending-bank-account-details"
              >
                <AlertCircle />
                <span class="verification-pending">Verification Pending</span>
              </span>
            </div>
          {:else if !!accountBalanceFormatted}
            <div class="d-flex flex-row">
              <span class="account-details" data-testid="account-balance">
                {accountBalanceFormatted} Available
              </span>
            </div>
          {/if}
        </div>
      </div>
      {#if !pending}
        <div class="vertical-dots" data-testid="vertical-dots-icon">
          <ThreeDotsDropdown bind:isOpen={isDropdownOpen}>
            <div slot="buttons-list" class="dropdown-items">
              <button
                class="btn disconnect-button"
                on:click={onDisconnectAccount}
                disabled={isDisconnecting}
              >
                Disconnect account
              </button>
            </div>
          </ThreeDotsDropdown>
        </div>
      {/if}
    </div>
  </div>
  {#if pending}
    <hr class="demarcation-line" />
    <div class="complete-account">
      <a
        class="complete-account-link-text"
        data-testid="pending-verification-link"
        href={verificationLink}
        target="_blank">Complete account verification</a
      >
      <RightArrow colour="#1570EF" size="16" />
    </div>
  {/if}
</div>

<style lang="postcss">
  .complete-account-link-text {
    color: #1570ef;
    margin-right: 0.5rem;
  }
  .complete-account {
    display: flex;
    align-items: center;
    padding-top: 0.5rem;
    padding-bottom: 0.5rem;
    margin-left: 1.6rem;
  }
  .demarcation-line {
    margin: 0;
  }
  .verification-pending {
    color: #b54708;
    margin-top: 0.11rem;
    margin-left: 0.1rem;
  }
  .item-container {
    margin-bottom: 0.5rem;
    border: 0.5rem solid #eaecf0;
    border-radius: 0.4rem;
  }

  .account-details {
    text-align: left;
    font-style: normal;
    font-weight: 400;
    font-size: 0.9rem;
    line-height: 1.25rem;
    color: #667085;
    padding-left: 1rem;
  }

  .bank-name {
    font-weight: 500;
    margin: 0 0.25rem;
  }

  .bank-name-container {
    display: inline-block;
    white-space: nowrap;
    overflow: hidden !important;
    margin-right: 1.85rem;
  }

  .vertical-dots {
    position: absolute;
    top: 1rem;
    right: 0.25rem;
    z-index: 10;

    & :global(.three-dots) {
      &:after {
        color: #667085;
        content: '\FE19';
        font-weight: 1000;
        font-size: 1.25rem;
      }
    }
  }

  .disconnect-button {
    font-weight: 500;
    font-size: 0.875rem;
    color: #b42318;
    white-space: nowrap !important;
    padding: 0.5rem 0.75rem;
    text-decoration: none;

    &:active:focus,
    &:focus {
      box-shadow:
        0 0 0 0.2rem rgb(183 34 27 / 25%),
        inset 0 3px 5px rgb(0 0 0 / 13%) !important;
    }

    &:hover {
      background-color: #f3f2f2;
    }
  }

  .dropdown-items {
    box-shadow: 0px 1px 4px rgb(0 0 0 / 40%);
    border-radius: 0.25rem;
  }
</style>
