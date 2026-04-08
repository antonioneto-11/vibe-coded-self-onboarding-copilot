<script lang="ts">
  import type {Writable} from 'svelte/store';
  import {isValidPhoneNumber} from 'libphonenumber-js/max';
  import type {BaseEntity} from 'Store/investorProfile/entityStore';

  import {EntityTypes} from 'Store/investorProfile/profilesStore';

  import {dateIsEmpty} from 'Utility/commons/dateField';
  import {hasAddressForDisplay} from 'Utility/commons/addressDisplay';
  import {validSupportedTinCountry} from 'Utility/checkoutFlow/contactInformation/tinMask';
  import {formatNational} from 'Utility/formatters/phone';
  import {formatSlashDate} from 'Utility/formatters/dates';

  import {Badge} from 'Catalyst/components/Badge';
  import SecondaryItem from 'Components/ibex/checkouts/SectionsV2/ContactInformation/Summary/SecondaryItem.svelte';
  import MaskedItem from 'Components/ibex/checkouts/SectionsV2/ContactInformation/Summary/MaskedItem.svelte';

  export let entity: Writable<BaseEntity>;
  export let label: string;

  $: isCorporation = $entity.type === EntityTypes.CORPORATION;
  $: isManaged = $entity.type === EntityTypes.MANAGED;

  $: fullName = [$entity.firstName, $entity.lastName].filter(Boolean).join(' ');
  $: address = hasAddressForDisplay($entity)
    ? [
        $entity.addressLine1,
        $entity.city,
        $entity.regionCode,
        $entity.postalCode,
      ]
        .filter(Boolean)
        .join(', ')
    : '';
  $: phoneNumber =
    $entity.phoneNumber && isValidPhoneNumber($entity.phoneNumber)
      ? formatNational($entity.phoneNumber, {nationalPrefix: true})
      : '';
  $: date = !dateIsEmpty($entity.date) ? formatSlashDate($entity.date) : '';
  $: dateOfBirth = !dateIsEmpty($entity.dateOfBirth)
    ? formatSlashDate($entity.dateOfBirth)
    : '';
  $: tinTitle = isCorporation || isManaged ? 'EIN' : 'TIN';
</script>

<div
  class="flex flex-col gap-1"
  data-testid="contact-information-summary-{label}"
>
  <div class="flex flex-row gap-2">
    {#if fullName}
      <p
        class="text-sm text-[--palettes-neutral-800] font-normal text-ellipsis"
        data-testid="summary-name"
      >
        {fullName}
      </p>
    {/if}
    <Badge {label} semantic="neutral" size="xs" class="whitespace-nowrap" />
  </div>
  {#if $entity.title}
    <SecondaryItem value={$entity.title} dataTestId="summary-title" />
  {/if}
  {#if address}
    <SecondaryItem value={address} dataTestId="summary-address" />
    {#if $entity.addressLine2}
      <SecondaryItem
        value={$entity.addressLine2}
        dataTestId="summary-address-line-2"
      />
    {/if}
  {/if}
  <div class="flex flex-row flex-wrap gap-x-4 gap-y-1">
    {#if $entity.emailAlternate}
      <SecondaryItem
        value={$entity.emailAlternate}
        dataTestId="summary-email"
      />
    {/if}
    {#if phoneNumber}
      <SecondaryItem value={phoneNumber} dataTestId="summary-phone" nowrap />
    {/if}
    {#if date}
      <SecondaryItem
        value={date}
        label="Established"
        dataTestId="summary-date"
        nowrap
      />
    {/if}
    <div class="flex flex-row flex-wrap gap-x-4 gap-y-1">
      {#if dateOfBirth}
        <SecondaryItem
          value={dateOfBirth}
          label="DOB"
          dataTestId="summary-dob"
          nowrap
        />
      {/if}
      {#if validSupportedTinCountry($entity.countryCode) && $entity.tin}
        <MaskedItem
          value={$entity.tin}
          label={tinTitle}
          visibleLength={4}
          dataTestId="summary-tin"
        />
      {/if}
    </div>
    {#if $entity.accountNumber}
      <MaskedItem
        value={$entity.accountNumber}
        label="Account"
        visibleLength={3}
        dataTestId="summary-account-number"
      />
    {/if}
  </div>
</div>
