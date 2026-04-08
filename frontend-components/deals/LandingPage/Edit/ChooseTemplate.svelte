<script lang="ts">
  import {onMount} from 'svelte';

  import {navLinksStore} from 'Store/navLinksStore';

  import TemplatePicker from 'Components/deals/LandingPage/Common/TemplatePicker.svelte';
  import {
    LandingPageStepName,
    SectionName,
    launchChecklistStore,
    LandingPageStepTarget,
  } from 'Components/Common/SideNavigationMenu/launchChecklist/launchChecklistStore';

  export let companyId: number;
  export let invitationId: number;
  export let pageId: number;
  export let goToStage: Function;

  let mounting = true;

  const onSelect = async (): Promise<void> => {
    launchChecklistStore.updateProgress(
      SectionName.LANDING_PAGE,
      LandingPageStepName.CHOOSE_YOUR_TEMPLATE,
      true
    );

    await navLinksStore.fetchNavLinks();

    goToStage(LandingPageStepTarget.CUSTOMIZE_PAGE);
  };

  onMount(async () => {
    if (pageId) {
      goToStage(LandingPageStepTarget.CUSTOMIZE_PAGE);
    }

    mounting = false;
  });
</script>

{#if !mounting}
  <div data-testid="choose-template-stage">
    <TemplatePicker
      {companyId}
      {invitationId}
      bind:pageId
      on:select={onSelect}
    />
  </div>
{/if}
