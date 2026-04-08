<script lang="ts">
  import {getCompanyIdFromUrl} from 'Utility/url';
  import {socialIntegrationStore} from 'Store/company/socialIntegrationStore';
  import IntegrationCard from 'Components/Company/Settings/SocialIntegration/IntegrationCard.svelte';
  import XIcon from 'Components/Common/icons/footer/x.svelte';
  import Spinner from 'Components/Common/Spinner.svelte';

  const companyId = getCompanyIdFromUrl();

  const handleConnect = async () => {
    await socialIntegrationStore.connectTwitter(companyId);
  };

  const handleDisconnect = async () => {
    if (
      !confirm(
        'Are you sure you want to disconnect your Twitter/X account? This will remove all Twitter posts from your newsfeed.'
      )
    ) {
      return;
    }

    await socialIntegrationStore.disconnectTwitter(companyId);
  };
</script>

{#await socialIntegrationStore.loadTwitterIntegration(companyId)}
  <Spinner size="sm" />
{:then}
  <IntegrationCard
    platform="twitter"
    title="X Integration"
    description="Connect your Twitter/X account to display posts in your company's newsfeed."
    connectLabel="Connect Twitter/X Account"
    note="Posts from your connected Twitter/X account will appear in your company's newsfeed automatically."
    brandColor="#1DA1F2"
    icon={XIcon}
    integration={$socialIntegrationStore.twitterIntegration}
    error={$socialIntegrationStore.twitterError}
    loading={$socialIntegrationStore.twitterLoading}
    onConnect={handleConnect}
    onDisconnect={handleDisconnect}
  />
{/await}
