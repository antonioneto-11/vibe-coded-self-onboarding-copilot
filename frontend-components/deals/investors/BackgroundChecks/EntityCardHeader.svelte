<script lang="ts">
  import RequestNewDocument from 'Components/deals/investors/BackgroundChecks/RequestNewDocument.svelte';
  import EnforcementsModal from 'Components/deals/investors/BackgroundChecks/Enforcements/EnforcementsModal.svelte';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';
  import type {SearchEntity} from 'Store/deals/investors/BackgroundChecksStore';
  import {
    SearchEntityStatus,
    dealId,
    investorId,
    openSearchEntityId,
    searchEntityReview,
    modalOptionStore,
    sendReview,
    acceptedStatuses,
  } from 'Store/deals/investors/BackgroundChecksStore';

  export let searchEntity: SearchEntity;

  $: showViewDocumentsLink =
    $searchEntityReview && searchEntity.showViewDocuments;
  $: showApproveButton =
    $searchEntityReview && acceptedStatuses.includes(searchEntity.status);
  $: canRerunEvaluation = !searchEntity.cleared && $searchEntityReview;
  $: showRequestDocumentUpload =
    searchEntity.status === SearchEntityStatus.DOCUMENT_REVIEW_PENDING ||
    searchEntity.status === SearchEntityStatus.FLAGGED;

  const approveBackgroundCheck = async () => {
    openSearchEntityId.set(searchEntity.id);

    await sendReview('approved');
  };
</script>

<div
  class="search-entity-card-header d-flex flex-column align-items-start justify-content-between flex-sm-row align-items-sm-center align-self-sm-stretch"
>
  <div class="title-name">
    <span class="name-text">
      {searchEntity.name}
    </span>
    <span class="jurisdiction-text">
      {searchEntity.jurisdictionAndType}
    </span>
  </div>
  <div class="title-buttons">
    {#if showViewDocumentsLink}
      <a
        class={'btn btn-sm btn-link'}
        data-remote="true"
        data-method="get"
        href={`/deals/${$dealId}/investors/${$investorId}/search_entities/${searchEntity.id}`}
      >
        View documents
      </a>
    {/if}
    {#if showApproveButton}
      <button
        class="btn btn-sm btn-primary"
        data-testid="approve-button"
        on:click={approveBackgroundCheck}
      >
        Approve
      </button>
    {/if}
    {#if searchEntity.resultTags.enforcementsMatched || canRerunEvaluation}
      <div class="dropdown">
        <button
          class="btn btn-sm btn-outline-primary dropdown-toggle"
          type="button"
          id="dropdownMenuButton"
          data-toggle="dropdown"
          aria-haspopup="true"
          aria-expanded="false"
          data-flip="false"
          data-boundary="window"
          data-testid="three-dots"
        >
          <i class="fas fa-ellipsis-v" />
        </button>
        <div
          class="dropdown-menu dropdown-menu-right buttons-list"
          aria-labelledby="dropdownMenuButton"
        >
          {#if canRerunEvaluation}
            <a
              class="dropdown-item action-item"
              href={`/deals/${$dealId}/investors/${$investorId}/search_entities/${searchEntity.id}/run_search`}
            >
              Rerun Alloy search
            </a>
          {/if}
          {#if searchEntity.resultTags.enforcementsMatched}
            <div
              class="dropdown-item action-item"
              use:accessibilityClick={() => {
                openSearchEntityId.set(searchEntity.id);
                modalOptionStore.set(EnforcementsModal);
              }}
            >
              View enforcements
            </div>
          {/if}
          {#if showRequestDocumentUpload}
            <div
              class="dropdown-item action-item"
              use:accessibilityClick={() => {
                openSearchEntityId.set(searchEntity.id);
                modalOptionStore.set(RequestNewDocument);
              }}
            >
              Request New Document
            </div>
          {/if}
        </div>
      </div>
    {/if}
  </div>
</div>

<style lang="scss">
  .search-entity-card-header {
    gap: 0.25rem;

    & .dropdown-toggle::after {
      display: none;
    }

    & .dropdown-toggle {
      padding: 0.25rem 0.75rem;
    }

    & .title-name,
    & .title-buttons {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    & .name-text {
      color: #101828;
      font-weight: 500;
    }

    & .buttons-list {
      & .action-item {
        padding: 0.625rem 1rem;
        color: #344054;
        cursor: pointer;
        font-size: 0.875rem;
        font-weight: 400;
      }

      & .action-item:hover {
        background-color: #f9fafb;
      }
    }

    & .jurisdiction-text {
      display: flex;
      padding: 0.125rem 0.5rem;
      justify-content: center;
      align-items: center;
      border-radius: 0.25rem;
      background: #f2f4f7;
      color: #344054;
      font-size: 0.75rem;
      line-height: 1.125rem;
    }
  }
</style>
