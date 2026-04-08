<script lang="ts">
  import {dateIsEmpty} from 'Utility/commons/dateField';
  import {hasAddressForDisplay} from 'Utility/commons/addressDisplay';
  import {EntityTypes} from 'Store/investorProfile/profilesStore';
  import {sensitiveData} from 'Utility/formatters/sensitiveData';
  import {validSupportedTinCountry} from 'Utility/checkoutFlow/contactInformation/tinMask';
  import type {Writable} from 'svelte/store';
  import type {BaseEntity} from 'Store/investorProfile/entityStore';

  export let store: Writable<BaseEntity>;
  export let title: string = '';

  $: isCorporation = $store?.type === EntityTypes.CORPORATION;
  $: isManaged = $store?.type === EntityTypes.MANAGED;
</script>

<div class="item-container" data-testid="close-state-details-{title}">
  {#if $store !== undefined}
    {#if title}
      <div class="profile-title" data-testid="profile-title">
        {title}
      </div>
    {/if}
    {#if $store.title}
      <div class="item" data-testid="title-holder">
        <div>Title</div>
        <div class="text-right">
          {$store.title}
        </div>
      </div>
    {/if}
    {#if $store.firstName || $store.lastName}
      <div class="item" data-testid="name-holder">
        <div>Name</div>
        <div>{$store.firstName} {$store.lastName}</div>
      </div>
    {/if}
    {#if hasAddressForDisplay($store)}
      <div class="item" data-testid="address-holder">
        <div>Address</div>
        <div class="text-right">
          {$store.addressLine1}
          {#if $store.addressLine2}
            <br />
            {$store.addressLine2}
          {/if}
          <br />
          {[$store.city, $store.regionCode].filter(Boolean).join(', ')}
          {#if $store.postalCode}
            {$store.postalCode}
          {/if}
        </div>
      </div>
    {/if}
    {#if $store.phoneNumber}
      <div class="item" data-testid="phoneNumber-holder">
        <div>Phone Number</div>
        <div class="text-right">
          {$store.phoneNumber}
        </div>
      </div>
    {/if}
    {#if !dateIsEmpty($store.dateOfBirth)}
      <div class="item" data-testid="dateOfBirth-holder">
        <div>Date of birth</div>
        <div class="text-right">
          {$store.dateOfBirth}
        </div>
      </div>
    {/if}
    {#if !dateIsEmpty($store.date)}
      <div class="item" data-testid="date-holder">
        <div>Date</div>
        <div class="text-right">
          {$store.date}
        </div>
      </div>
    {/if}
    {#if (validSupportedTinCountry($store.countryCode) || isCorporation || isManaged) && $store.tin}
      <div class="item" data-testid="tin-holder">
        <div>{isCorporation || isManaged ? 'EIN' : 'TIN'}</div>
        <div class="text-right">
          {sensitiveData($store.tin)}
        </div>
      </div>
    {/if}
    {#if $store.emailAlternate}
      <div class="item" data-testid="emailAlternate-holder">
        <div>Email</div>
        <div class="text-right">
          {$store.emailAlternate}
        </div>
      </div>
    {/if}
    {#if $store.accountNumber}
      <div class="item" data-testid="accountNumber-holder">
        <div>Account Number</div>
        <div class="text-right">
          {sensitiveData($store.accountNumber)}
        </div>
      </div>
    {/if}
  {/if}
</div>

<style lang="postcss">
  .item-container {
    padding: 1rem 0;
  }

  .item {
    display: flex;
    justify-content: space-between;
    padding: 0.25rem 0;
    font-weight: 500;
    font-size: 0.875rem;
    line-height: 1.25rem;
    color: var(--dm-text-secondary-color, var(--palettes-neutral-575, #667085));

    & .text-right {
      text-align: right;
    }

    &:first-child {
      padding: 0 0 0.25rem 0;
    }
  }

  .profile-title {
    font-weight: 600;
    font-size: 1rem;
    line-height: 1.5rem;
    color: var(--dm-text-primary-color, var(--palettes-neutral-950, #1d2939));
    padding: 0 0 0.25rem 0;
  }
</style>
