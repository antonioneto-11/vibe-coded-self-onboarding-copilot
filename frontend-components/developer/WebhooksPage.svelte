<script lang="ts">
  import Layout from 'Ui/profile/Layout.svelte';
  import LoadingSpinner from 'Ui/LoadingSpinner.svelte';
  import {webhookSettingsStore} from 'Store/developer/webhookSettingsStore';

  import SettingsForm from './WebhooksPage/SettingsForm.svelte';
  import EndpointsTable from './WebhooksPage/EndpointsTable.svelte';
</script>

<Layout title="Webhook Settings " iconClass="fal fa-globe">
  <p class="text-muted">
    DealMaker provides webhook functionality to help third party applications
    easily receive information about activity on the platform. Refer to the
    <a
      href="https://help.dealmaker.tech/configuring-webhooks-on-dealmaker"
      target="_blank"
      rel="noopener noreferrer"
    >
      Integrations
    </a>
    section of our knowledgebase for further information about implementing webhooks.
  </p>

  {#await webhookSettingsStore.loadWebhookSettings()}
    <LoadingSpinner />
  {:then}
    <SettingsForm />
    <EndpointsTable />
  {/await}
</Layout>
