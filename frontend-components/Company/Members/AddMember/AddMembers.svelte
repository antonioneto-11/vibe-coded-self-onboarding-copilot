<script lang="ts">
  import {onMount} from 'svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import SingleShareholderForm from 'Components/Company/Members/AddMember/SingleShareholderForm.svelte';
  import MemberViaCSVForm from 'Components/Company/Members/AddMember/MemberViaCSVForm.svelte';
  import MembersViaML from 'Components/Company/Members/AddMember/MembersViaML.svelte';
  import type {TabItem} from 'Store/engageStore';
  import {magicLinkStore} from 'Store/engage/issuer/ShareholdersStore';
  import UserPlus from 'Components/Common/icons/UserPlus.svelte';
  import PreviewInvitationEmail from 'Components/Company/Members/AddMember/PreviewInvitationEmail.svelte';
  import {currentShareholderStore as currentShareholder} from 'Store/engage/issuer/ShareholdersStore';
  import PlusIcon from 'Components/Common/icons/PlusIcon.svelte';
  import {newStyleStore} from 'Store/newStyleStore';
  import NewAddMember from './new/NewAddMember.svelte';
  import Alert from 'Components/deals/LandingPage/Alert.svelte';
  import {alertStore, type Alert as AlertType} from 'Store/LocalAlertStore';
  import ConfirmationMember from 'Components/Company/Members/AddMember/ConfirmationMember.svelte';
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import {companyFlags, currentCompany} from 'Store/companiesStore';
  import FeedbackTable from 'Components/Company/InvestorFeedback/FeedbackTable.svelte';

  let isOpen: boolean = false;
  let isOpenConfirmationModal: boolean = false;
  let results: string[] = [];
  let openPreview: boolean = false;
  let showAlert = false;
  let alertMessage = '';
  let type: AlertType['type'] = 'success';
  let openFeedbacksModal: boolean = false;

  const tabItems: Array<TabItem> = [
    {label: 'Add a shareholder', value: 'singleShareholderForm'},
    {label: 'Add shareholders via CSV', value: 'shareholdersCSV'},
    {label: 'Add shareholders via link', value: 'shareholdersLink'},
  ];

  let selectedTab = tabItems[0].value;
  const toggleModal = (state: boolean): void => {
    isOpen = state;

    if (state && $magicLinkStore.magic_link_url.length === 0) {
      magicLinkStore.getMagicLinkParams();
    }
  };

  onMount(async () => {
    currentShareholder.resetShareholder();
  });

  const handleClick = (tabValue: string): void => {
    selectedTab = tabValue;
    currentShareholder.resetShareholder();
  };

  const removeAlert = () => {
    setTimeout(() => {
      alertMessage = '';
      showAlert = false;
      type = 'success';
    }, 5000);
  };

  const toggleConfirmationModal = (state: boolean) => {
    isOpenConfirmationModal = state;
  };

  const handleClose = (event: CustomEvent) => {
    if (event.detail?.results?.length) {
      results = event.detail.results;
      toggleModal(false);
      toggleConfirmationModal(true);
    }
  };

  $: {
    if ($alertStore) {
      showAlert = true;
      alertMessage = $alertStore.message;
      type = $alertStore.type;
      removeAlert();
    }
  }

  const toggleFeedbacksModal = (state: boolean) => {
    openFeedbacksModal = state;
  };

  $: investorFeedbackEnabled = $companyFlags?.investorFeedbackEnabled;
  $: companyId = $currentCompany?.id?.toString();
</script>

{#if $newStyleStore}
  <button
    class="button-layout"
    on:click={() => toggleModal(true)}
    data-testid="addShareholder-modal-button"
  >
    <PlusIcon stroke="#006A62" />
    <span>Add contacts</span>
  </button>
  {#if investorFeedbackEnabled}
    <button
      class="button-layout mx-2"
      on:click={() => toggleFeedbacksModal(true)}
      data-testid="feedback-modal-button"
    >
      <Icon name="groups" />
      <span>Testimonials</span>
    </button>
  {/if}
{:else}
  <div class="header-actions">
    <button
      class="btn btn-primary"
      on:click={() => toggleModal(true)}
      data-testid="addShareholder-modal-button"
    >
      <div class="button-add-members">
        <div class="mx-2">
          <UserPlus />
        </div>
        <div>Add Contacts</div>
      </div>
    </button>
  </div>
{/if}

{#if $newStyleStore}
  <NewAddMember bind:open={isOpen} on:close={() => (isOpen = false)} />
  {#if investorFeedbackEnabled && companyId}
    <Modal
      centered
      xLContent
      isOpen={openFeedbacksModal}
      close={() => toggleFeedbacksModal(false)}
      id="investorFeedbackModal"
      class="text-left text-black"
    >
      <div slot="title">
        <h5 class="modal-title font-weight-bold" id="modalFeedbackTitle">
          Testimonials
        </h5>
      </div>
      <div slot="content" class="form-content">
        <FeedbackTable {companyId} />
      </div>
    </Modal>
  {/if}
  {#if showAlert}
    <div data-testid="show-page-alert">
      <Alert {alertMessage} bind:showAlert {type} />
    </div>
  {/if}
{:else}
  <Modal
    centered
    large
    {isOpen}
    close={() => toggleModal(false)}
    id="addShareholdersModal"
    class="text-left text-black"
  >
    <div slot="title">
      <h5 class="modal-title font-weight-bold" id="modalTitle">Add Contact</h5>
      {#if !openPreview}
        <div class="tabs">
          <button
            class="shadow-none btn btn-primary"
            class:btn-primary={selectedTab === 'singleShareholderForm'}
            type="button"
            data-testid="add-contact-button"
            on:click={() => handleClick('singleShareholderForm')}
          >
            <i class="fas fa-fw fa-xs fa-user-plus" /> Add contact
          </button>
          <button
            class="shadow-none btn"
            class:btn-primary={selectedTab === 'shareholdersCSV'}
            type="button"
            data-testid="add-contact-via-csv-button"
            on:click={() => handleClick('shareholdersCSV')}
          >
            <i class="fas fa-fw fa-xs fa-file-csv" /> Add contact via CSV
          </button>
          <button
            class="shadow-none btn"
            class:btn-primary={selectedTab === 'shareholdersLink'}
            type="button"
            data-testid="add-contact-via-link-button"
            on:click={() => handleClick('shareholdersLink')}
          >
            <i class="fas fa-fw fa-xs fa-link" /> Portal Invitation Link
          </button>
        </div>
      {/if}
    </div>
    <div slot="content" class="form-content">
      <div class:hidden={openPreview}>
        {#if 'singleShareholderForm' === selectedTab}
          <SingleShareholderForm {toggleModal} bind:openPreview />
        {:else if 'shareholdersCSV' === selectedTab}
          <MemberViaCSVForm
            {toggleModal}
            bind:openPreview
            on:close={handleClose}
          />
        {:else if 'shareholdersLink' === selectedTab}
          <MembersViaML {toggleModal} />
        {/if}
      </div>
      {#if openPreview}
        <PreviewInvitationEmail bind:openPreview />
      {/if}
    </div>
  </Modal>
  <ConfirmationMember
    isOpen={isOpenConfirmationModal}
    {results}
    toggleMemberModal={toggleModal}
    {toggleConfirmationModal}
  />
{/if}

<style>
  .button-add-members {
    display: flex;
    align-items: center;
  }
  .tabs {
    margin-top: 2rem;
  }

  .header-actions {
    display: flex;
    justify-content: end;
  }

  .button-layout {
    display: flex;
    padding: 0.5rem 1rem;
    justify-content: center;
    align-items: center;
    gap: 0.5rem;
    border-radius: 9999px;
    background: #d5efec;
    color: #006a62;
    border: transparent;
    height: 2.25rem;
    min-width: 9.1rem;
    font-size: 0.875rem;
    font-weight: 500;
  }
</style>
