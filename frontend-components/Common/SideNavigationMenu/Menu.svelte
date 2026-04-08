<script lang="ts">
  import {onMount} from 'svelte';
  import LaunchChecklist from './launchChecklist/LaunchChecklist.svelte';
  import NavigationMenu from './navigationMenu/NavigationMenu.svelte';
  import {launchChecklistStore} from './launchChecklist/launchChecklistStore';
  import {navigationMenuStore} from './navigationMenu/navigationMenuStore';
  import type {OnboardingStage} from 'Store/servePaymentsStore';
  import type {Deal, OfflinePaymentProgress} from './models';
  import {teamMembersAssignedRole} from 'Store/teamsPageStore';
  import type {AssignedRole} from 'Store/teamsPageStore';

  import {initialLandingPageProgress} from 'Types/launch_checklist/landingPage';
  import {initialPaymentsProgress} from 'Types/launch_checklist/payment';
  import {initialBasicSettingsProgress} from 'Types/launch_checklist/basicSettings';

  export let deal: Deal = null;
  export let price_per_security: string = '';
  export let has_terms_and_conditions: boolean = false;
  export let onboarding_stage: OnboardingStage = null;
  export let team_members_assigned_role: AssignedRole = null;
  export let offline_payment_progress: OfflinePaymentProgress = null;
  export let landing_page_progress = initialLandingPageProgress;
  export let payments_progress = initialPaymentsProgress;
  export let basic_settings_progress = initialBasicSettingsProgress;
  export let show_analytics = false;
  export let show_marketing_analytics = false;
  export let page_url_configured = false;
  export let shw_onboarding_enabled = false;

  onMount(() => {
    teamMembersAssignedRole.set(team_members_assigned_role);

    launchChecklistStore.initialize(
      {
        ...deal,
        price_per_security,
        has_terms_and_conditions,
        onboarding_stage,
        offline_payment_progress,
        page_url_configured,
        shw_onboarding_enabled,
      },
      landing_page_progress,
      payments_progress,
      basic_settings_progress
    );
    navigationMenuStore.initialize(
      deal,
      show_analytics,
      show_marketing_analytics
    );
  });
</script>

<nav class="menu-container" data-testid="menu-container">
  {#if deal.state === 'draft'}
    <LaunchChecklist />
  {/if}
  <NavigationMenu />
</nav>

<style lang="scss">
  .menu-container {
    display: flex;
    flex-direction: column;
    font-family: Inter, sans-serif;
    overflow: auto;
    padding: 1.5rem 1.5rem 1.5rem 3.375rem;
    width: var(--navigation-menu-width, 23.625rem);
    height: calc(100vh - var(--header-height, 5rem));
  }
</style>
