<script lang="ts">
  import InfoField from 'Components/deals/investors/personalInfo/Common/InfoField.svelte';
  import {
    profileDetail,
    formattedAddress,
  } from 'Utility/deals/investors/personalInfo';
  import ProfileInfo from 'Components/deals/investors/personalInfo/Common/ProfileInfo.svelte';
  import {maskTin} from 'Utility/maskTin';

  export let maskPiiEnabled: boolean = false;
  const accountHolder = $profileDetail.account_holder;
  $: maskedTin =
    maskPiiEnabled && accountHolder.taxpayer_id
      ? maskTin(accountHolder.taxpayer_id, accountHolder.address?.country)
      : accountHolder.taxpayer_id || '';
</script>

<ProfileInfo
  headerName="{accountHolder.first_name} {accountHolder.last_name}"
  profileType="individual"
  {maskPiiEnabled}
>
  <div slot="header-details">
    <div class="row">
      <InfoField text={$profileDetail.email} icon="MailIcon" />
      <InfoField text={accountHolder.phone_number} icon="PhoneIcon" />
      <InfoField text={accountHolder.date_of_birth} icon="BirthdayCakeIcon" />
      <InfoField
        sensitive={!maskPiiEnabled}
        text={maskedTin}
        icon="TaxpayerIdIcon"
      />
      <InfoField
        text={formattedAddress(accountHolder.address)}
        icon="AddressIcon"
      />
    </div>
  </div>
</ProfileInfo>
