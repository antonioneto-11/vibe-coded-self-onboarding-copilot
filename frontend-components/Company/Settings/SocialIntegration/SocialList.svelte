<script lang="ts">
  import CatalystApp from 'Catalyst/components/CatalystApp/CatalystApp.svelte';
  import FacebookConnect from 'Components/Company/Settings/SocialIntegration/FacebookConnect.svelte';
  import TwitterConnect from 'Components/Company/Settings/SocialIntegration/TwitterConnect.svelte';
</script>

<CatalystApp>
  <div class="social-integrations-container">
    <div class="header">
      <h2 class="title">Social Integrations</h2>
      <p class="subtitle">
        Connect your social media accounts to display posts in your company's
        newsfeed.
      </p>
    </div>

    <div class="integrations-grid">
      <FacebookConnect />
      <TwitterConnect />
    </div>
  </div>
</CatalystApp>

<style>
  .social-integrations-container {
    padding: 1.5rem;
  }

  .header {
    margin-bottom: 2rem;
  }

  .title {
    font-size: 1.875rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
    color: #1f2937;
  }

  .subtitle {
    color: #6b7280;
    font-size: 1rem;
    margin: 0;
  }

  .integrations-grid {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }
</style>
