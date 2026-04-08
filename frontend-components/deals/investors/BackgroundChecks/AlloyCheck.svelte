<script lang="ts">
  import Badge from 'Components/Common/Badge/Badge.svelte';
  import NameIcon from 'Components/Common/icons/Name.svelte';
  import AddressIcon from 'Components/Common/icons/Address.svelte';
  import BirthdayCakeIcon from 'Components/Common/icons/BirthdayCake.svelte';
  import EnforcementIcon from 'Components/Common/icons/ShieldStar.svelte';
  import type {SearchEntity} from 'Store/deals/investors/BackgroundChecksStore';
  import CustomTooltip from 'Components/Common/CustomTooltip.svelte';
  import TaxpayerIdIcon from 'Components/Common/icons/TaxpayerId.svelte';

  export let searchEntity: SearchEntity;
  const {resultTags, tinDescription} = searchEntity;

  const nameBadgeColor = resultTags.nameMatched ? 'success' : 'warning';
  const dobBadgeColor: string = resultTags.dobMatched ? 'success' : 'warning';
  const tinBadgeColor: string = resultTags.tinMatched ? 'success' : 'warning';
  const addressBadgeColor: string = resultTags.addressMatched
    ? 'success'
    : 'warning';
  const enforcementsBadgeColor: string = resultTags.enforcementsMatched
    ? 'warning'
    : 'success';
</script>

<div
  class="d-flex flex-column flex-sm-row align-items-start align-items-sm-center badges-container"
  data-testId="alloy-check-component"
>
  {#if resultTags.addressMatched !== undefined}
    <div data-testId="address-badge">
      <Badge text="Address" type={addressBadgeColor} displayIcon="true">
        <div slot="icon"><AddressIcon /></div>
      </Badge>
    </div>
  {/if}
  {#if resultTags.dobMatched !== undefined}
    <div data-testId="dob-badge">
      <Badge text="DOB" type={dobBadgeColor} displayIcon="true">
        <div slot="icon"><BirthdayCakeIcon /></div>
      </Badge>
    </div>
  {/if}
  {#if resultTags.tinMatched !== undefined}
    <div data-testId="tin-badge">
      {#if tinDescription}
        <CustomTooltip size="small">
          <div slot="source">
            <Badge text="TIN" type={tinBadgeColor} displayIcon="true">
              <div slot="icon"><TaxpayerIdIcon /></div>
            </Badge>
          </div>
          <div slot="htmlMarkup">{tinDescription}</div>
        </CustomTooltip>
      {:else}
        <Badge text="TIN" type={tinBadgeColor} displayIcon="true">
          <div slot="icon"><TaxpayerIdIcon /></div>
        </Badge>
      {/if}
    </div>
  {/if}
  {#if resultTags.nameMatched !== undefined}
    <div data-testId="name-badge" class="alloy-check">
      <Badge text="Name" type={nameBadgeColor} displayIcon="true">
        <div slot="icon"><NameIcon /></div>
      </Badge>
    </div>
  {/if}
  {#if resultTags.enforcementsMatched !== undefined}
    <div data-testId="enforcements-badge">
      <Badge
        text="Enforcements"
        type={enforcementsBadgeColor}
        displayIcon="true"
      >
        <div slot="icon"><EnforcementIcon /></div>
      </Badge>
    </div>
  {/if}
</div>

<style>
  .badges-container {
    gap: 0.25rem;
  }
</style>
