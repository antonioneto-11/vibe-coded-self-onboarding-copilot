<script lang="ts">
  import {onMount} from 'svelte';
  import InfoField from 'Components/deals/investors/personalInfo/Common/InfoField.svelte';
  import ProfileInfo from 'Components/deals/investors/personalInfo/Common/ProfileInfo.svelte';
  import {
    profileDetail,
    entityHolders,
    formattedAddress,
    setTrustHolders,
  } from 'Utility/deals/investors/personalInfo';

  export let maskPiiEnabled: boolean = false;
  onMount(() => {
    setTrustHolders($profileDetail.trustees);
  });
</script>

<ProfileInfo
  headerName={$profileDetail.trust_holder.name}
  profileType={$profileDetail.type}
  entityHolders={$entityHolders}
  {maskPiiEnabled}
>
  <div slot="header-details">
    <div class="address">
      <InfoField
        text={formattedAddress($profileDetail.trust_holder.address)}
        icon="AddressIcon"
        fullWidth
      />
    </div>
  </div>
</ProfileInfo>

<style lang="scss">
  .header-container {
    display: flex;
    flex-direction: column;
  }

  .address {
    display: flex;
    width: 100%;
  }
</style>
