<script lang="ts">
  import {onMount} from 'svelte';
  import Table, {Row, Sort} from 'Components/Common/DataTable/Table.svelte';
  import type {Rows, Sorting} from 'Store/common/tablesStore';
  import type {
    CommunicationResources,
    Communication,
  } from 'Store/engage/issuer/CompanyCommunicationsStore';
  import {originURL} from 'Utility/fetchAuth';
  import {sortString, sortNumber} from 'Components/Common/DataTable/utility';
  import ConfirmationModal from 'Components/Common/Modal/Confirmation.svelte';
  import {communicationsStore} from 'Store/engage/issuer/CompanyCommunicationsStore';
  import {currentCompany, companyFlags} from 'Store/companiesStore';
  import CommunicationPreview from './CommunicationPreview.svelte';
  import Spinner from 'Components/Common/Spinner.svelte';
  import Dropdown from 'Components/Common/Dropdowns/ThreeDotsDropdown.svelte';
  import {humanDate} from 'Utility/formatters/dates';
  import UserView from 'Components/Company/Communications/UserView.svelte';
  import Tooltip from 'Components/Engage/Tooltip.svelte';
  import Search from 'Components/Common/DataTable/Search.svelte';
  import {Button} from 'Catalyst/components/Button';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import EmptyState from 'Components/Common/DataTable/EmptyState/EmptyState.svelte';
  import {newStyleStore} from 'Store/newStyleStore';
  import InformationModal from '../Common/InformationModal.svelte';
  import Modal from 'Catalyst/components/Modal/Modal.svelte';
  import SendInvitation from 'Components/Company/Webinars/SendInvitation.svelte';
  import Notifications from 'Components/Common/Notifications.svelte';

  export let communicationState: string = 'shared';

  let rows: Array<Rows> = [];
  let loading: boolean = true;
  let showConfirmationModal: boolean = false;
  let currentCommunicationId: number = 0;
  let communicationSelected: string = '';
  let showCommunicationPreview = false;
  let currentCommunication: CommunicationResources;
  let showFreemiumEmailValidation = false;
  let showUserView: boolean = false;
  let showModal: boolean = false;

  const page: number = 0;
  const pageSize: number = 10;
  const companyPath: string = `/companies/${$currentCompany.id}`;
  const searchLabel: string = 'Search news releases';
  const isShared: boolean = communicationState === 'shared';
  const isDraft: boolean = communicationState === 'draft';

  const communicationUrl = new URL(
    `companies/${$currentCompany.id}/communications/new`,
    originURL
  );

  onMount(async () => {
    loading = true;
    await communicationsStore.getCompanyCommunications(communicationState);
    rows = $communicationsStore.communications;
    loading = false;
    showFreemiumEmailValidation =
      !$communicationsStore?.freemiumEmailValidation?.success;
  });

  const onSortString = (event: Sorting) => {
    event.detail.rows = sortString(
      event.detail.rows,
      event.detail.dir,
      event.detail.key
    );
  };

  const onSortNumber = (event: Sorting) => {
    event.detail.rows = sortNumber(
      event.detail.rows,
      event.detail.dir,
      event.detail.key
    );
  };

  const handleCommunicationDelete = async () => {
    loading = true;
    await communicationsStore.deleteCommunication(
      currentCommunicationId,
      communicationState
    );
    showConfirmationModal = false;
    loading = false;
    rows = $communicationsStore.communications;
  };

  const previewModal = async (communcationId: string) => {
    loading = true;
    currentCommunication =
      await communicationsStore.getCompanyCommunication(communcationId);

    loading = false;
    showCommunicationPreview = true;
  };

  const openConfirmationModal: Function = (id: number, name: string) => {
    communicationSelected = name;
    currentCommunicationId = id;
    showConfirmationModal = true;
  };

  const openUserView = (id: number) => {
    currentCommunicationId = id;
    showUserView = true;
  };

  const optionalColumn = () => {
    if (isShared) {
      return {title: 'Published on', field: 'published_at'};
    } else {
      return {title: 'Scheduled for', field: 'share_at', icon: 'far fa-clock'};
    }
  };

  const communicationType = (row: Communication) => {
    if (row.sendNotification && !row.updateNewsFeed) {
      return 'Email';
    } else if (!row.sendNotification && row.updateNewsFeed) {
      return 'Post';
    }

    return 'Email & Post';
  };

  const redirectToUrl = (step: string) => {
    communicationUrl.searchParams.set('step', step);
    window.location.href = communicationUrl.toString();
  };
</script>

{#if loading}
  <div class="loading" data-testid="iframe-loading">
    <Spinner />
  </div>
{:else if $newStyleStore}
  {#if $companyFlags.enableEmailEditor}
    <div class="unified-issuer-nav-table-header">
      <Search labels={{placeholder: searchLabel}} />
      <CatalystApp>
        <div class="flex space-x-2">
          <Button
            label="Compose email"
            leadingIcon="add"
            style="tonal"
            data-testid="button-compose-email"
            on:click={() => redirectToUrl('compose_email')}
          />

          <Button
            label="Post feed update"
            leadingIcon="add"
            style="tonal"
            data-testid="button-feed-update"
            on:click={() => redirectToUrl('post_news_feed')}
          />

          {#if $communicationsStore.webinarsEnabled}
            <Button
              label="Webinar Invite"
              leadingIcon="add"
              style="tonal"
              data-testid="button-feed-update"
              on:click={() => (showModal = !showModal)}
            />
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
          {/if}
        </div>
        <Notifications />
      </CatalystApp>
    </div>
  {/if}
{/if}

{#if $newStyleStore ? !loading && !rows.length : false}
  <EmptyState
    icon="updates"
    textLine1="You have not shared any updates yet"
    textLine2="Let’s warm up your investors to help your capital raise with a new campaign."
  />
{/if}

{#if $newStyleStore ? !loading && !!rows.length : true}
  <Table
    {loading}
    {page}
    {pageSize}
    {rows}
    let:rows={communicationRow}
    {searchLabel}
    newStyle={$newStyleStore}
    visible={!$newStyleStore}
  >
    <div slot="buttons">
      <slot name="create-button" />
    </div>
    <thead slot="head">
      <tr>
        <th class="titleClass">
          Headline
          <Sort key="title" on:sort={onSortString} />
        </th>
        {#if !isDraft}
          <th>
            {optionalColumn().title}
            <Sort key={optionalColumn().field} on:sort={onSortString} />
          </th>
        {/if}
        {#if isShared}
          <th>Type</th>
          <th>
            <Tooltip
              tooltipText="Successfully delivered emails"
              id="delivered-tooltip">Sent</Tooltip
            >
            <Sort key="delivered" on:sort={onSortNumber} />
          </th>
          <th>
            <Tooltip
              id="opened-tooltip"
              tooltipText="Number of unique opens / number successfully delivered emails"
            >
              Unique Opens
            </Tooltip>
            <Sort key="opened" on:sort={onSortNumber} />
          </th>
          <th>
            <Tooltip
              id="clicked-tooltip"
              tooltipText="Number of unique clicks / number successfully delivered emails"
            >
              Unique Clicks
            </Tooltip>
            <Sort key="clicked" on:sort={onSortNumber} />
          </th>
          <th>
            <Tooltip
              id="ctr-tooltip"
              tooltipText="Number of unique clicks / number of unique opens"
            >
              CTR
            </Tooltip>
            <Sort key="ctr" on:sort={onSortNumber} />
          </th>
          <th>
            <Tooltip
              id="bounced-tooltip"
              tooltipText="Number of bounced emails / total number of emails"
            >
              Bounced
            </Tooltip>
            <Sort key="bounced" on:sort={onSortNumber} />
          </th>
          {#if $companyFlags.unsubscribedColumnEnabled}
            <th>
              <Tooltip
                id="unsubscribe-tooltip"
                tooltipText="Number of unsubscribed emails / total number of emails"
              >
                Unsubscribed
              </Tooltip>
              <Sort key="unsubscribe" on:sort={onSortNumber} />
            </th>
          {/if}
        {/if}
        <th>
          Updated on
          <Sort key="updatedOn" on:sort={onSortString} />
        </th>
        <th>
          Created by
          <Sort key="created_by" on:sort={onSortString} />
        </th>
        <th>&nbsp;</th>
      </tr>
    </thead>
    <tbody>
      {#each communicationRow as row, index (row.id)}
        <Row {index}>
          <td data-label="title" class="titleClass">{row.title}</td>
          {#if !isDraft}
            <td data-label={optionalColumn().field}>
              <span class="sm:row sm:px-3">
                <div class={optionalColumn().icon} />
                <div class="sm:px-2">
                  {humanDate(row[optionalColumn().field])}
                </div>
              </span>
            </td>
          {/if}
          {#if isShared}
            <td data-label="type">{communicationType(row)}</td>
            <td data-label="delivered">{row.emailEventsTracking.delivered}</td>
            <td data-label="opened">{row.emailEventsTracking.opened}</td>
            <td data-label="clicked">{row.emailEventsTracking.clicked}</td>
            <td data-label="ctr">{row.emailEventsTracking.ctr}</td>
            <td data-label="bounced">{row.emailEventsTracking.bounced}</td>
            {#if $companyFlags.unsubscribedColumnEnabled}
              <td data-label="unsubscribe"
                >{row.emailEventsTracking.unsubscribe}</td
              >
            {/if}
          {/if}
          <td data-label="updatedOn">{humanDate(row.updatedOn)}</td>
          <td data-label="created_by">{row.created_by}</td>
          <td data-label="Actions" class="actions">
            <Dropdown>
              <div slot="buttons-list">
                <button
                  class="btn btn-link btn-sm"
                  on:click={() => {
                    previewModal(`${row.id}`);
                  }}>Preview</button
                >
                {#if row.editable}
                  <a
                    class="btn btn-link btn-sm"
                    href={`${companyPath}/communications/${row.id}/edit`}
                    target="_blank"
                    >Edit
                  </a>
                {/if}
                <button
                  class="btn btn-link btn-sm"
                  on:click={openConfirmationModal(row.id, row.title)}
                  >Remove</button
                >
                {#if row.showEmailEvents}
                  <button
                    class="btn btn-link btn-sm"
                    style="width: max-content"
                    on:click={() => {
                      openUserView(row.id);
                    }}>View Users</button
                  >
                {/if}
              </div>
            </Dropdown>
          </td>
        </Row>
      {/each}
    </tbody>
  </Table>
  <CommunicationPreview
    bind:communication={currentCommunication}
    bind:isOpen={showCommunicationPreview}
    class="ql-editor"
  />
  <ConfirmationModal
    bind:show={showConfirmationModal}
    bind:isButtonDisabled={loading}
    action={handleCommunicationDelete}
    message={`Remove ${communicationSelected} from ${$currentCompany.name}?`}
  />
  <InformationModal
    bind:show={showFreemiumEmailValidation}
    title="Upgrade to Premium!"
    body={$communicationsStore?.freemiumEmailValidation?.message}
  />
  <UserView {currentCommunicationId} bind:isOpen={showUserView} />
  <div class="group" />
{/if}

<style lang="postcss">
  .titleClass {
    max-width: 100%;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .group {
    clear: both;
  }

  .actions {
    display: flex !important;
    justify-content: space-between;
    align-items: center;

    & :global(.action-icon) {
      cursor: pointer;
    }
  }

  th {
    white-space: nowrap;
  }

  @media screen and (min-width: 768px) {
    .titleClass {
      max-width: 18rem;
    }
  }

  .unified-issuer-nav-table-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1rem 0;

    & :global([data-testid='table-component-search-container']) {
      float: none;
    }
  }
</style>
