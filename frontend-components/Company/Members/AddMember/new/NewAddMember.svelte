<script lang="ts">
  import {cn} from 'Catalyst/cn';
  import {Button} from 'Catalyst/components/Button';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {Modal, modalTvProps} from 'Catalyst/components/Modal';
  import {TabItem} from 'Catalyst/components/TabItem';
  import {Tabs} from 'Catalyst/components/Tabs';
  import {currentShareholderStore as currentShareholder} from 'Store/engage/issuer/ShareholdersStore';
  import {alerts} from 'Store/globalStore';
  import {currentCompanyId} from 'Store/ttw/campaignStore';
  import {createEventDispatcher, onMount} from 'svelte';
  import PreviewInvitationEmail from '../PreviewInvitationEmail.svelte';
  import NewMemberViaCSVForm from './NewMemberViaCSVForm.svelte';
  import NewMembersViaML from './NewMembersViaML.svelte';
  import NewSingleShareholderForm from './NewSingleShareholderForm.svelte';

  export let open = false;
  export let redirectToReferrer = false;
  export let referrerUrl: string = null;
  export let companyId: number = null;

  currentCompanyId.set(companyId);

  const CAP_TABLE_PATH = `/v2/companies/${companyId}/contacts`;
  const MAGIC_LINK_TAB_TITLE = 'Invite followers via link';
  const MODAL_FOOTER_CLASS = '-mx-4 pt-6 !px-6 !pb-2 !mt-4';
  const MODAL_SIZE = 'md';
  let bulkUploadResults = [];

  $: modalTvSlots = modalTvProps({
    size: MODAL_SIZE,
    overflow: modalTvProps.defaultVariants.overflow,
  });

  const tabItems = [
    {
      title: 'Add contacts',
      content: NewSingleShareholderForm,
      formId: 'NewSingleShareholderForm',
    },
    {
      title: 'Add contacts via CSV',
      content: NewMemberViaCSVForm,
      formId: 'NewMemberViaCSVForm',
    },
    {
      title: MAGIC_LINK_TAB_TITLE,
      content: NewMembersViaML,
      formId: 'NewMembersViaML',
    },
  ];

  let currentTab = tabItems[0];
  let disabled = false;
  let isPreviewOpen = false;

  onMount(() => {
    currentShareholder.resetShareholder();
  });

  const handleTabItemClick = (tab: (typeof tabItems)[0]) => {
    currentTab = tab;

    currentShareholder.resetShareholder();
  };

  const dispatchEvent = createEventDispatcher();

  const handleClose = (event: CustomEvent) => {
    if (event.detail?.results && event.detail.results.length) {
      bulkUploadResults = event.detail.results;
      referrerUrl = null;
    } else {
      bulkUploadResults = [];
      referrerUrl = null;
      closeModal();
    }
  };

  const closeModal = (): void => {
    if (redirectToReferrer) {
      window.location.href = referrerUrl || CAP_TABLE_PATH;
    } else {
      dispatchEvent('close');
    }
  };

  alerts.add('success', 'Members added successfully.', true, true);
</script>

<CatalystApp>
  {#if bulkUploadResults.length > 0}
    <Modal
      bind:open
      id="bulkUploadResultsModal"
      class="*:w-fit *:overflow-hidden"
      size={MODAL_SIZE}
      title="Import Results"
      on:close={closeModal}
      data-testid="bulk-upload-results-modal"
    >
      <div slot="body" class="!p-4">
        <ul class="list-group list-group-flush">
          {#each bulkUploadResults as result}
            <li class="list-group-item">{result}</li>
          {/each}
        </ul>
      </div>
    </Modal>
  {:else}
    <Modal
      bind:open
      id="addShareholdersModal"
      class="*:w-fit *:overflow-hidden"
      size={MODAL_SIZE}
      title="Add contacts"
      on:close={closeModal}
      on:close
      data-testid="new-add-member-modal"
    >
      <div slot="body" class="!p-4">
        <div class:hidden={isPreviewOpen}>
          <Tabs class="mx-auto w-fit">
            {#each tabItems as tabItem}
              <TabItem
                selected={currentTab.title === tabItem.title}
                title={tabItem.title}
                on:click={() => handleTabItemClick(tabItem)}
              >
                <svelte:component
                  this={tabItem.content}
                  bind:disabled
                  on:close={handleClose}
                />
              </TabItem>
            {/each}
          </Tabs>
        </div>
        {#if isPreviewOpen}
          <PreviewInvitationEmail bind:openPreview={isPreviewOpen} />
        {/if}
        {#if isPreviewOpen}
          <footer class={cn(modalTvSlots.footer(), MODAL_FOOTER_CLASS)}>
            <Button label="Return" on:click={() => (isPreviewOpen = false)} />
          </footer>
        {:else if currentTab.title !== MAGIC_LINK_TAB_TITLE}
          <footer class={cn(modalTvSlots.footer(), MODAL_FOOTER_CLASS)}>
            <Button
              label="Preview"
              style="outlined"
              on:click={() => (isPreviewOpen = true)}
            />
            <Button
              type="submit"
              form={currentTab.formId}
              label="Add contacts"
              data-testid="add-contacts-button"
              {disabled}
            />
          </footer>
        {/if}
      </div>
    </Modal>
  {/if}
</CatalystApp>
