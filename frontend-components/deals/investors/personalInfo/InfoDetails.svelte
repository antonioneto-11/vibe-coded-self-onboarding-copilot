<script lang="ts">
  import Spinner from 'Components/Common/Spinner.svelte';
  import IndividualInfo from 'Components/deals/investors/personalInfo/ProfileTypes/IndividualInfo.svelte';
  import JointInfo from 'Components/deals/investors/personalInfo/ProfileTypes/JointInfo.svelte';
  import CorporationInfo from 'Components/deals/investors/personalInfo/ProfileTypes/CorporationInfo.svelte';
  import TrustInfo from 'Components/deals/investors/personalInfo/ProfileTypes/TrustInfo.svelte';
  import {
    getInvestorDetails,
    profileDetail,
  } from 'Utility/deals/investors/personalInfo';

  export let investorId: number;
  export let dealId: number;
  export let maskPiiEnabled: boolean = false;

  const detailComponent = {
    individual: IndividualInfo,
    joint: JointInfo,
    corporation: CorporationInfo,
    trust: TrustInfo,
  };
</script>

<div class="info-details">
  {#await getInvestorDetails(dealId, investorId)}
    <div class="loading" data-testid="iframe-loading">
      <Spinner size="sm" />
    </div>
  {:then}
    <svelte:component
      this={detailComponent[$profileDetail?.type]}
      {maskPiiEnabled}
    />
  {/await}
</div>
