<script lang="ts">
  import {onMount} from 'svelte';
  import InfoField from 'Components/deals/investors/personalInfo/Common/InfoField.svelte';
  import ProfileInfo from 'Components/deals/investors/personalInfo/Common/ProfileInfo.svelte';
  import {
    profileDetail,
    entityHolders,
    formattedAddress,
    setBeneficialHolders,
  } from 'Utility/deals/investors/personalInfo';
  import type {BasicEntityResponse} from 'Utility/investorCheckout/profileTypes';

  export let maskPiiEnabled: boolean = false;
  const signingOfficer: BasicEntityResponse = $profileDetail.signing_officer;
  const beneficialOwners: BasicEntityResponse[] =
    $profileDetail.beneficial_owners;

  onMount(() => {
    setBeneficialHolders(signingOfficer, beneficialOwners);
  });
</script>

<ProfileInfo
  headerName={$profileDetail.corporation.name}
  profileType={$profileDetail.type}
  entityHolders={$entityHolders}
  {maskPiiEnabled}
>
  <div slot="header-details">
    <div class="corporation-info">
      <InfoField
        text={formattedAddress($profileDetail.corporation.address)}
        icon="AddressIcon"
        fullWidth
      />
      <InfoField
        text={$profileDetail.corporation.business_number}
        icon="TaxpayerIdIcon"
        sensitive={!maskPiiEnabled}
        fullWidth
      />
    </div>
  </div>
</ProfileInfo>

<style lang="scss">
  .corporation-info {
    display: flex;
    flex-direction: column;
    width: 100%;
  }
</style>
