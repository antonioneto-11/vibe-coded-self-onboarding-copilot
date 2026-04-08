<script lang="ts">
  import {Badge} from 'Catalyst/components/Badge';
  import type {EntityType} from 'Store/investorProfile/entityStore';
  import {EntityTypes} from 'Store/investorProfile/profilesStore';
  import {SHORT_PROFILE_TITLES} from 'Utility/taAutomations/investorProfiles';

  export let profileType: EntityType;

  $: label = SHORT_PROFILE_TITLES[profileType];

  const semanticMap = {
    [EntityTypes.INDIVIDUAL]: 'brand',
    [EntityTypes.JOINT]: 'error',
    [EntityTypes.TRUST]: 'info',
    [EntityTypes.CORPORATION]: 'neutral',
    [EntityTypes.MANAGED]: 'success',
  };

  $: semantic = semanticMap[profileType] ?? 'neutral';
</script>

{#key profileType}
  <Badge {label} {semantic} />
{/key}
