<script lang="ts">
  import {companyFlags, currentCompany} from 'Store/companiesStore';
  import CommunicationsTable from 'Components/Company/Communications/CommunicationsTable.svelte';
  import {newStyleStore} from 'Store/newStyleStore';
  import Modal from 'Catalyst/components/Modal/Modal.svelte';
  import SendInvitation from 'Components/Company/Webinars/SendInvitation.svelte';
  import {communicationsStore} from 'Store/engage/issuer/CompanyCommunicationsStore';
  import CatalystApp from 'Catalyst/components/CatalystApp/CatalystApp.svelte';

  const newReleaseLink: string = `/companies/${$currentCompany.id}/communications/new`;

  export let communicationState: string = 'shared';

  let showModal: boolean = false;

  const openWebinarModal = () => {
    showModal = true;
  };
</script>

{#if $newStyleStore}
  <CommunicationsTable {communicationState} />
{:else}
  <CommunicationsTable {communicationState}>
    <div class="group" slot="create-button">
      {#if $companyFlags.enableEmailEditor}
        <div class="button-container">
          <a
            class="btn btn-primary create-button"
            data-testid="create-release-button"
            href={`${newReleaseLink}?step=compose_email`}
          >
            <i class="fas fa-plus" />
            Compose email
          </a>
        </div>
        <div class="button-container p-2">
          <a
            class="btn btn-primary create-button"
            data-testid="create-release-button"
            href={`${newReleaseLink}?step=post_news_feed`}
          >
            <i class="fas fa-plus" />
            Post feed update
          </a>
        </div>
        {#await communicationsStore.getCompanyCommunications(communicationState) then}
          {#if $communicationsStore.webinarsEnabled}
            <div class="button-container p-2">
              <a
                class="btn btn-primary create-button"
                data-testid="create-release-button"
                on:click={() => openWebinarModal()}
                tabindex="0"
                role="button"
                href="javascript:void(0)"
              >
                <i class="fas fa-plus" />
                Webinar Invite
              </a>
            </div>
            <CatalystApp>
              <Modal
                bind:open={showModal}
                size="2xl"
                title="Send a invitation for Webinar"
                on:close={() => (showModal = false)}
              >
                <svelte:fragment slot="body"
                  ><SendInvitation bind:showModal /></svelte:fragment
                >
              </Modal>
            </CatalystApp>
          {/if}
        {/await}
      {:else}
        <div class="button-container">
          <a
            class="btn btn-primary create-button"
            data-testid="create-release-button"
            href={newReleaseLink}
          >
            <i class="fas fa-plus" />
            New news release
          </a>
        </div>
      {/if}
    </div>
  </CommunicationsTable>
{/if}

<style lang="scss">
  .button-container {
    display: flex;
    justify-content: end;
  }

  .create-button {
    width: 100%;
    text-transform: capitalize;

    @media screen and (min-width: 768px) {
      width: unset;
    }
  }

  .group {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
</style>
