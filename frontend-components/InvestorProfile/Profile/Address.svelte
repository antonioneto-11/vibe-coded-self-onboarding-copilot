<script lang="ts">
  import {entitiesProfile} from 'Utility/checkoutFlow/investorProfile';
  import type {Profile} from 'Store/investorProfile/profilesStore';
  import {formatAddressTwoLine} from 'Utility/commons/addressDisplay';
  export let profile: Profile;

  const [primary] = entitiesProfile(profile);
  const {line1, line2} = formatAddressTwoLine(primary?.address);
</script>

<div class="address" data-testid="investor-profile-address">
  <div>{line1}</div>
  <div>{line2}</div>
</div>

<style lang="css">
  .address {
    font-weight: 400;
    font-size: 0.875rem;
    line-height: 1.25rem;
    color: #667085;
  }
</style>
