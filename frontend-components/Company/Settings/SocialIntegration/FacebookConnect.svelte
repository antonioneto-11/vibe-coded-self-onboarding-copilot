<script lang="ts">
  import {getCompanyIdFromUrl} from 'Utility/url';
  import {socialIntegrationStore} from 'Store/company/socialIntegrationStore';
  import IntegrationCard from 'Components/Company/Settings/SocialIntegration/IntegrationCard.svelte';
  import FacebookIcon from 'Components/Common/icons/footer/facebook.svelte';
  import Spinner from 'Components/Common/Spinner.svelte';

  const companyId = getCompanyIdFromUrl();

  const handleConnect = async () => {
    await socialIntegrationStore.connectFacebook(companyId);
  };

  const handleDisconnect = async () => {
    if (
      !confirm(
        'Are you sure you want to disconnect your Facebook Page? This will remove all Facebook posts from your newsfeed.'
      )
    ) {
      return;
    }

    await socialIntegrationStore.disconnect(companyId);
  };
</script>

{#await socialIntegrationStore.loadIntegration(companyId)}
  <Spinner size="sm" />
{:then}
  <IntegrationCard
    platform="facebook"
    title="Facebook Integration"
    description="Connect your Facebook Page to display posts in your company's newsfeed."
    connectLabel="Connect Facebook Page"
    note="You'll need to be an admin of the Facebook Page you want to connect. Posts from your connected page will appear in your company's newsfeed automatically."
    brandColor="#1877F2"
    icon={FacebookIcon}
    integration={$socialIntegrationStore.integration}
    error={$socialIntegrationStore.error}
    loading={$socialIntegrationStore.loading}
    onConnect={handleConnect}
    onDisconnect={handleDisconnect}
  />
{/await}
