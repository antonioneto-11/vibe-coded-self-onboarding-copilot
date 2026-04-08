<script lang="ts">
  import {
    fetchInvestor,
    investor,
  } from 'Store/ibex/checkouts/investorCheckoutStore';
  import {
    isSectionFinished,
    selectedVerificationMethod,
  } from 'Components/ibex/checkouts/sections/Verifications/locals/stores/isSectionFinished';

  import Finished from 'Components/ibex/checkouts/sections/Verifications/locals/states/Finished.svelte';
  import Opened from 'Components/ibex/checkouts/sections/Verifications/locals/states/Opened.svelte';
  import {getStatusBadgeProps} from 'Components/ibex/checkouts/sections/Verifications/locals/stores/badgeStatus';
  import {onMount} from 'svelte';
  import {isSkipped} from 'Components/ibex/checkouts/sections/Verifications/locals/stores/isSkipped';

  export let opened = false;

  $: badgeStatus = $investor
    ? getStatusBadgeProps($investor, $isSkipped)
    : null;

  $: if (badgeStatus) {
    isSectionFinished.set(!opened && badgeStatus.label !== 'Action required');
  }

  onMount(async () => {
    if ($investor?.id) {
      await fetchInvestor($investor.id);
    }
  });
</script>

<div class="mb-3">
  {#if opened}
    <Opened />
  {:else if $isSectionFinished}
    <Finished verificationMethod={$selectedVerificationMethod} />
  {/if}
</div>
