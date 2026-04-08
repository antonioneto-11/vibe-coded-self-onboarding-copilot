<script lang="ts">
  import {onMount} from 'svelte';

  import {LandingPageStepTarget} from 'Components/Common/SideNavigationMenu/launchChecklist/launchChecklistStore';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import ChooseTemplate from 'Components/deals/LandingPage/Edit/ChooseTemplate.svelte';
  import CustomizePage from 'Components/deals/LandingPage/Edit/CustomizePage.svelte';
  import type {DealKind} from 'Types/deals/deals';
  import Notifications from 'Components/Common/Notifications.svelte';

  export let companyId: number;
  export let invitationId: number;
  export let pageId: number;
  export let canPublish: boolean;
  export let dealKind: DealKind;
  export let dealId: number;

  let mounting = true;

  let locationHash;

  const refreshLocationHash = () => (locationHash = window.location.hash);

  const goToStage = stage => {
    window.history.replaceState(null, null, `#${stage}`);

    window.dispatchEvent(new HashChangeEvent('hashchange'));

    refreshLocationHash();
  };

  onMount(() => {
    if (pageId) {
      goToStage(LandingPageStepTarget.CUSTOMIZE_PAGE);
    } else {
      goToStage(LandingPageStepTarget.CHOOSE_TEMPLATE);
    }

    mounting = false;

    window.addEventListener('hashchange', refreshLocationHash);

    return () => window.removeEventListener('hashchange', refreshLocationHash);
  });
</script>

{#if !mounting}
  <CatalystApp class="h-100">
    {#if locationHash === `#${LandingPageStepTarget.CHOOSE_TEMPLATE}`}
      <ChooseTemplate {companyId} {invitationId} bind:pageId {goToStage} />
    {:else if locationHash === `#${LandingPageStepTarget.CUSTOMIZE_PAGE}`}
      <CustomizePage
        {invitationId}
        {dealKind}
        bind:pageId
        {canPublish}
        {goToStage}
        {dealId}
      />
    {/if}

    <Notifications />
  </CatalystApp>
{/if}
