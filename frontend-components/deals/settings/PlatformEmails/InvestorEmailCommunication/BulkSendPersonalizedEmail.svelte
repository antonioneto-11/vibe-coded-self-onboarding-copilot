<script lang="ts">
  import {onMount} from 'svelte';
  import Editor from 'Components/deals/settings/PlatformEmails/InvestorEmailCommunication/Components/Editor.svelte';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {
    dealId as dealIdStore,
    investorIds as investorIdsStore,
    personalizedEmailStore,
  } from 'Store/deals/settings/PlatformEmails/InvestorEmailCommunication/personalizedEmailStore';
  import {alertStore} from 'Store/LocalAlertStore';
  import Notifications from 'Components/Common/Notifications.svelte';
  import type {Company} from 'Store/companiesStore';
  import {currentCompany} from 'Store/companiesStore';
  import {camelizeKeys} from 'Utility/commons/transformKeys';

  export let dealId: number;
  export let company: Company;

  const companyId = company.id;

  currentCompany.set(camelizeKeys(company));

  const handleOpenEditor = async (event: CustomEvent) => {
    dealIdStore.set(dealId);
    investorIdsStore.set(event.detail.ids);
    personalizedEmailStore.open();
  };

  const handleSave = async (event: CustomEvent) => {
    const htmlContent = event.detail.htmlFile;

    if (await personalizedEmailStore.send(htmlContent)) {
      personalizedEmailStore.close();
      alertStore.setAlert({
        type: 'success',
        message: 'Email was sent to the investors',
      });
    }
  };

  onMount(() => {
    window.addEventListener('openEditor', handleOpenEditor);
  });
</script>

<CatalystApp>
  <Editor
    title="Personalized email"
    bind:open={$personalizedEmailStore.open}
    bind:jsonContent={$personalizedEmailStore.jsonContent}
    bind:subject={$personalizedEmailStore.subject}
    previewMode={false}
    {companyId}
    on:close={() => personalizedEmailStore.close()}
    on:savetemplate={handleSave}
  />
  <Notifications />
</CatalystApp>
