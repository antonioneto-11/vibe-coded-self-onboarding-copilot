<script lang="ts">
  import {onMount} from 'svelte';
  import {IconButton} from 'Catalyst/components/IconButton';
  import Editor from 'Components/deals/settings/PlatformEmails/InvestorEmailCommunication/Components/Editor.svelte';
  import {
    dealId as dealIdStore,
    investorIds as investorIdsStore,
    personalizedEmailStore,
  } from 'Store/deals/settings/PlatformEmails/InvestorEmailCommunication/personalizedEmailStore';
  import {alertStore} from 'Store/LocalAlertStore';

  export let dealId: number;
  export let companyId: number;
  export let investorId: number;

  const edit = async () => {
    personalizedEmailStore.open();
  };

  const close = () => {
    personalizedEmailStore.close();
  };

  const save = async (event: CustomEvent) => {
    const htmlContent = event.detail.htmlFile;

    if (await personalizedEmailStore.send(htmlContent)) {
      close();
      alertStore.setAlert({
        type: 'success',
        message: 'Email was sent to the investor',
      });
    }
  };

  onMount(() => {
    dealIdStore.set(dealId);
    investorIdsStore.set([investorId]);
  });
</script>

<div class="inline-flex self-stretch flex-col">
  <div
    class="self-stretch p-[1rem] bg-[#fcfcfc] rounded-2xl border border-[#eaecf0] justify-start items-end gap-4 inline-flex"
  >
    <div
      class="grow shrink basis-0 flex-col justify-start items-start gap-2 inline-flex"
    >
      <div class="text-[#344053] text-lg font-medium leading-normal">
        Personalized email
      </div>
      <div
        class="self-stretch text-[#475466] text-sm font-medium leading-tight"
      >
        Send a bespoke personal email to this investor.
      </div>
    </div>
    <div class="justify-start items-start gap-2 flex">
      <IconButton
        icon="edit"
        style="tonal"
        size="md"
        data-testid="personalized-email-edit"
        on:click={edit}
      />
    </div>
  </div>
  <Editor
    title="Personalized email"
    open={$personalizedEmailStore.open}
    bind:jsonContent={$personalizedEmailStore.jsonContent}
    bind:subject={$personalizedEmailStore.subject}
    bind:previewMode={$personalizedEmailStore.previewMode}
    on:close={close}
    {companyId}
    on:savetemplate={save}
  />
</div>
