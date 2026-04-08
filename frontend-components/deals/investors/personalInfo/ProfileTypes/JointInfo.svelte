<script lang="ts">
  import {onMount} from 'svelte';
  import ProfileInfo from 'Components/deals/investors/personalInfo/Common/ProfileInfo.svelte';
  import {
    profileDetail,
    buildHolderData,
    entityHolders,
  } from 'Utility/deals/investors/personalInfo';

  export let maskPiiEnabled: boolean = false;
  onMount(() => {
    entityHolders.set([
      buildHolderData($profileDetail.primary_holder, 'Primary Holder', true),
      buildHolderData($profileDetail.joint_holder, 'Secondary Holder'),
    ]);
  });
</script>

<ProfileInfo
  headerName="{$profileDetail.primary_holder.first_name} {$profileDetail
    .primary_holder.last_name}"
  profileType="joint"
  entityHolders={$entityHolders}
  {maskPiiEnabled}
/>
