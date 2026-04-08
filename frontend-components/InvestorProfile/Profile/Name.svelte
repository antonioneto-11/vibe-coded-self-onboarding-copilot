<script lang="ts">
  import {entitiesProfile} from 'Utility/checkoutFlow/investorProfile';
  import type {Profile} from 'Store/investorProfile/profilesStore';
  import {getName, getNameLabel} from 'Utility/taAutomations/investorProfiles';

  export let profile: Profile;

  const [primaryEntity, secondaryEntity] = entitiesProfile(profile);
</script>

<div class="d-flex" data-testid="investor-profile-name">
  <div class="name">
    {getNameLabel(getName(primaryEntity), getName(secondaryEntity))}
  </div>
  <div class="type px-2 py-0">{profile.type}</div>
</div>

<style lang="css">
  .name {
    font-weight: 600;
    font-size: 1.125rem;
    line-height: 1.75rem;
    color: #101828;
  }
  .type {
    font-style: italic;
    font-weight: 400;
    font-size: 0.875rem;
    line-height: 1.75rem;
    color: #667085;
  }
</style>
