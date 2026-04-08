<script lang="ts">
  import {getContext, createEventDispatcher} from 'svelte';
  import type {AppContext} from 'Store/sveltekit/store';
  import Spinner from 'Components/Common/Spinner.svelte';
  import ToggleComponent from 'Components/Ttw/Common/ToggleComponent.svelte';
  import FloatingFormActions from 'Catalyst/components/FloatingFormActions/FloatingFormActions.svelte';
  import {
    emailsConfiguration,
    reminderEmailSubSteps,
    initializeEmails,
    reminderEmail,
  } from 'Store/ttwStore';
  import {
    updateCampaignEmails,
    getCampaign,
    currentCampaign,
    updateCampaign,
  } from 'Store/ttw/campaignStore';
  import {kebabCase} from 'lodash';
  import {CampaignState} from 'Types/Ttw/TtwTypes';

  export let campaignId: number;

  const {redirectTo}: AppContext = getContext('sveltekit');

  let currentEmail: string;

  const dispatch = createEventDispatcher();

  const handleAction = async (): Promise<void> => {
    const campaignEmails = $currentCampaign.emails;
    const enabledEmails = campaignEmails.filter(email => email.enabled);
    const allEdited = enabledEmails.every(email => email.edited);

    if (allEdited) {
      currentEmail = campaignEmails.find(email => email.enabled)?.kind;
    } else {
      currentEmail = enabledEmails.find(email => !email.edited)?.kind;
    }

    if (!$currentCampaign.emailConfigured) {
      currentCampaign.set({...$currentCampaign, emailConfigured: true});
      await updateCampaign($currentCampaign);
    }

    dispatch('action', {currentEmail: kebabCase(currentEmail)});
  };

  const handleEditEmail = (event: CustomEvent): void => {
    const emailType = event.detail.name;

    redirectTo(`emails/${emailType}`);
  };

  $: if ($currentCampaign) {
    initializeEmails();
  }

  const handleEmailToggle = async (): Promise<void> => {
    await updateCampaignEmails();
  };

  $: if (
    $emailsConfiguration[2].isChecked ||
    $emailsConfiguration[3].isChecked ||
    $emailsConfiguration[4].isChecked
  ) {
    reminderEmail.set(true);
  } else {
    reminderEmail.set(false);
  }

  $: action =
    $currentCampaign.state === CampaignState.LAUNCHED ? 'Edit email' : null;
</script>

<div class="email-settings-container" data-testId="emails-settings">
  <h2 class="header">Automated Emails</h2>

  {#await getCampaign(campaignId)}
    <Spinner />
  {:then}
    <div class="item">
      <div class="email-settings">
        <ToggleComponent
          name={$emailsConfiguration[0].name}
          title={$emailsConfiguration[0].title}
          subText={$emailsConfiguration[0].subText}
          {action}
          bind:isChecked={$emailsConfiguration[0].isChecked}
          on:toggle
          on:toggle={handleEmailToggle}
          on:action={handleEditEmail}
        />
      </div>

      <div class="email-settings">
        <ToggleComponent
          name={$emailsConfiguration[1].name}
          title={$emailsConfiguration[1].title}
          subText={$emailsConfiguration[1].subText}
          bind:isChecked={$reminderEmail}
          on:toggle
          on:toggle={handleEmailToggle}
        />
        {#each reminderEmailSubSteps as reminderEmail, index}
          <div class="reminder-email">
            <ToggleComponent
              showBorder
              name={reminderEmail}
              title={$emailsConfiguration[index + 2].title}
              subText={$emailsConfiguration[index + 2].subText}
              {action}
              bind:isChecked={$emailsConfiguration[index + 2].isChecked}
              on:toggle
              on:toggle={handleEmailToggle}
              on:action={handleEditEmail}
            />
          </div>
        {/each}
      </div>

      <div class="email-settings">
        <ToggleComponent
          name={$emailsConfiguration[5].name}
          title={$emailsConfiguration[5].title}
          subText={$emailsConfiguration[5].subText}
          {action}
          bind:isChecked={$emailsConfiguration[5].isChecked}
          on:toggle
          on:toggle={handleEmailToggle}
          on:action={handleEditEmail}
        />
      </div>
    </div>
    {#if $currentCampaign.state !== CampaignState.LAUNCHED}
      <FloatingFormActions
        class="fixed bottom-10"
        primaryLabel="Save & Next"
        on:primary-action={handleAction}
      />
    {/if}
  {/await}
</div>

<style lang="scss">
  .email-settings-container {
    max-width: 45rem;
    border-radius: 1rem;
    border: #eaecf5 solid 0.063rem;
    padding: 1.5rem;

    & .header {
      color: #354764;
      font-size: 1.125rem;
      font-weight: 500;
      line-height: 1.75rem;
      padding-bottom: 0.75rem;
      border-bottom: #eaecf5 solid 0.063rem;
    }

    & .item {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      padding-top: 1.5rem;

      & .email-settings {
        border-radius: 0.5rem;
        background: #f9fafb;
      }

      & .reminder-email {
        padding-left: 2.5rem;
      }
    }
  }
</style>
