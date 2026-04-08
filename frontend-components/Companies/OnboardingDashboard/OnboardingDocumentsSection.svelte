<script lang="ts">
  import Button from 'Catalyst/components/Button/Button.svelte';
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import Modal from 'Catalyst/components/Modal/Modal.svelte';
  import {Switch} from 'Catalyst/components/Switch';
  import {slide} from 'svelte/transition';
  import {getElementById} from 'Utility/document';
  import {
    onboardingDashboardStore,
    type DocumentCategory,
    type OnboardingDocument,
  } from 'Store/company/onboardingDashboardStore';

  type DocumentStatus = OnboardingDocument['status'];

  export let categories: DocumentCategory[] = [];
  export let companyId: string;
  export let canApprove = false;
  export let canViewDocuments = false;

  let expandedSections: Record<string, boolean> = {};
  let initialized = false;

  $: if (categories.length > 0 && !initialized) {
    expandedSections = Object.fromEntries(categories.map(c => [c.id, true]));
    initialized = true;
  }

  let uploadingDoc: string = null;
  let reviewingDoc: string = null;
  let togglingDoc: string = null;

  let changesModalOpen = false;
  let changesDocType: string = null;
  let changesDocTitle = '';
  let changesMessage = '';

  const pageUrl = typeof window !== 'undefined' ? window.location.href : '';

  const defaultChangesMessage = (docTitle: string): string =>
    `The document "${docTitle}" has been reviewed by the DealMaker Securities team and requires additional information.\n\nPlease upload an updated version at:\n${pageUrl}\n\nIf you have questions, please contact your onboarding representative.`;

  const openChangesModal = (documentType: string, title: string) => {
    changesDocType = documentType;
    changesDocTitle = title;
    changesMessage = defaultChangesMessage(title);
    changesModalOpen = true;
  };

  const submitChangesRequest = async () => {
    if (!changesDocType) return;
    try {
      reviewingDoc = changesDocType;
      await onboardingDashboardStore.reviewDocument(
        companyId,
        changesDocType,
        'rejected',
        changesMessage
      );
      changesModalOpen = false;
      changesDocType = null;
    } catch {
      // alertStore handles user-facing error from the store
    } finally {
      reviewingDoc = null;
    }
  };

  const toggleSection = (id: string) => {
    expandedSections = {
      ...expandedSections,
      [id]: !expandedSections[id],
    };
  };

  const statusLabel = (status: DocumentStatus): string => {
    switch (status) {
      case 'not_uploaded':
        return 'Not Uploaded';
      case 'pending_review':
        return 'Pending Review';
      case 'approved':
        return 'Approved';
      case 'rejected':
        return 'Changes Requested';
      case 'disabled':
        return 'Not Required';
      default:
        return status;
    }
  };

  const statusClasses = (status: DocumentStatus): string => {
    switch (status) {
      case 'pending_review':
        return 'border-amber-200 bg-amber-50 text-amber-700';
      case 'approved':
        return 'border-green-200 bg-green-50 text-green-700';
      case 'rejected':
        return 'border-amber-200 bg-amber-50 text-amber-700';
      case 'disabled':
        return 'border-gray-200 bg-gray-50 text-gray-400';
      default:
        return 'text-gray-500';
    }
  };

  const handleFileSelect = async (documentType: string, event: Event) => {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    try {
      uploadingDoc = documentType;
      await onboardingDashboardStore.uploadDocument(
        companyId,
        documentType,
        file
      );
    } catch {
      // alertStore handles user-facing error from the store
    } finally {
      uploadingDoc = null;
      input.value = '';
    }
  };

  const triggerFileInput = (documentType: string) => {
    const input = getElementById(
      `file-input-${documentType}`
    ) as HTMLInputElement;
    input?.click();
  };

  const handleDownload = async (documentType: string) => {
    try {
      await onboardingDashboardStore.downloadDocument(companyId, documentType);
    } catch {
      // alertStore handles user-facing error from the store
    }
  };

  const handleApprove = async (documentType: string) => {
    try {
      reviewingDoc = documentType;
      await onboardingDashboardStore.reviewDocument(
        companyId,
        documentType,
        'approved'
      );
    } catch {
      // alertStore handles user-facing error from the store
    } finally {
      reviewingDoc = null;
    }
  };

  const handleToggle = async (documentType: string, enabled: boolean) => {
    try {
      togglingDoc = documentType;
      await onboardingDashboardStore.toggleDocument(
        companyId,
        documentType,
        enabled
      );
    } catch {
      // alertStore handles user-facing error from the store
    } finally {
      togglingDoc = null;
    }
  };

  const visibleDocuments = (
    docs: OnboardingDocument[]
  ): OnboardingDocument[] =>
    canApprove ? docs : docs.filter(d => d.status !== 'disabled');
</script>

<div class="space-y-3">
  {#each categories as category (category.id)}
    <div class="rounded-xl border bg-white transition-colors border-teal-500">
      <button
        class="flex w-full items-center justify-between px-5 py-4 text-left"
        on:click={() => toggleSection(category.id)}
      >
        <div class="flex items-center gap-3">
          <div
            class="transition-transform duration-300"
            style="transform: rotate({expandedSections[category.id]
              ? '90deg'
              : '0deg'})"
          >
            <Icon name="chevron_right" size="20dp" class="text-gray-400" />
          </div>
          <span class="font-semibold text-gray-900">{category.title}</span>
        </div>
        <div class="flex items-center gap-2">
          {#if category.pending_review_count > 0}
            <span
              class="rounded-full border border-amber-200 bg-amber-50 px-3 py-0.5 text-sm font-medium text-amber-700"
            >
              {category.pending_review_count} in review
            </span>
          {/if}
          <span
            class="rounded-full border border-teal-200 bg-teal-50 px-3 py-0.5 text-sm font-medium text-teal-700"
          >
            {category.approved_count}/{category.total_count} approved
          </span>
        </div>
      </button>

      {#if expandedSections[category.id]}
        <div
          class="overflow-hidden border-t border-gray-100"
          transition:slide={{duration: 300, axis: 'y'}}
        >
          <div class="space-y-1 px-5 py-4">
            {#each visibleDocuments(category.documents) as doc (doc.document_type)}
              <div
                class="flex items-center justify-between rounded-lg px-3 py-3"
                class:opacity-50={doc.status === 'disabled'}
              >
                <div class="flex min-w-0 flex-1 items-center gap-3">
                  {#if canApprove}
                    <Switch
                      name="toggle-{doc.document_type}"
                      checked={doc.status !== 'disabled'}
                      disabled={togglingDoc === doc.document_type}
                      size="20dp"
                      on:change={() =>
                        handleToggle(
                          doc.document_type,
                          doc.status === 'disabled'
                        )}
                    />
                  {/if}
                  <Icon
                    name={doc.has_file ? 'description' : 'draft'}
                    size="20dp"
                    class="shrink-0 text-gray-400"
                  />
                  <div class="min-w-0">
                    <p class="truncate text-sm font-medium text-gray-900">
                      {doc.title}
                    </p>
                    {#if doc.file_name}
                      <p class="mt-0.5 truncate text-xs text-gray-500">
                        {doc.file_name}
                        {#if doc.uploaded_at}
                          &middot; {new Date(
                            doc.uploaded_at
                          ).toLocaleDateString()}
                        {/if}
                      </p>
                    {/if}
                  </div>
                </div>

                <div class="flex shrink-0 items-center gap-2">
                  {#if doc.status === 'disabled'}
                    <span
                      class="rounded-full border px-3 py-0.5 text-xs font-medium {statusClasses(
                        doc.status
                      )}"
                    >
                      {statusLabel(doc.status)}
                    </span>
                  {:else}
                    <input
                      type="file"
                      id="file-input-{doc.document_type}"
                      class="hidden"
                      accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png"
                      on:change={e => handleFileSelect(doc.document_type, e)}
                    />

                    {#if doc.has_file}
                      {#if canViewDocuments}
                        <button
                          class="flex h-8 w-8 items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700"
                          title="View document"
                          on:click={() => handleDownload(doc.document_type)}
                        >
                          <Icon name="visibility" size="20dp" />
                        </button>
                      {/if}
                      {#if doc.status === 'rejected'}
                        <Button
                          semantic="brand"
                          label={uploadingDoc === doc.document_type
                            ? 'Uploading...'
                            : 'Re-upload'}
                          leadingIcon="upload"
                          size="sm"
                          disabled={uploadingDoc === doc.document_type}
                          on:click={() => triggerFileInput(doc.document_type)}
                        />
                      {:else}
                        <button
                          class="flex h-8 w-8 items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700"
                          title="Re-upload document"
                          disabled={uploadingDoc === doc.document_type}
                          on:click={() => triggerFileInput(doc.document_type)}
                        >
                          <Icon
                            name={uploadingDoc === doc.document_type
                              ? 'progress_activity'
                              : 'sync'}
                            size="20dp"
                          />
                        </button>
                      {/if}
                    {:else}
                      <Button
                        semantic="brand"
                        label={uploadingDoc === doc.document_type
                          ? 'Uploading...'
                          : 'Choose file'}
                        leadingIcon="upload"
                        size="sm"
                        disabled={uploadingDoc === doc.document_type}
                        on:click={() => triggerFileInput(doc.document_type)}
                      />
                    {/if}

                    {#if canApprove && doc.status === 'pending_review'}
                      <Button
                        semantic="success"
                        label={reviewingDoc === doc.document_type
                          ? 'Approving...'
                          : 'Approve'}
                        size="sm"
                        disabled={reviewingDoc === doc.document_type}
                        on:click={() => handleApprove(doc.document_type)}
                      />
                      <Button
                        semantic="error"
                        label="Request Changes"
                        size="sm"
                        disabled={reviewingDoc === doc.document_type}
                        on:click={() =>
                          openChangesModal(doc.document_type, doc.title)}
                      />
                    {:else if doc.status !== 'not_uploaded'}
                      <span
                        class="rounded-full border px-3 py-0.5 text-xs font-medium {statusClasses(
                          doc.status
                        )}"
                      >
                        {statusLabel(doc.status)}
                      </span>
                    {:else}
                      <span class="text-sm text-gray-400">Not Uploaded</span>
                    {/if}
                  {/if}
                </div>
              </div>
            {/each}
          </div>
        </div>
      {/if}
    </div>
  {/each}
</div>

<Modal
  bind:open={changesModalOpen}
  title="Request Changes - {changesDocTitle}"
  size="md"
  on:close={() => (changesModalOpen = false)}
>
  <div slot="body" class="space-y-4 p-4">
    <p class="text-sm text-gray-600">
      This message will be sent to the company team members via email.
    </p>
    <textarea
      class="w-full rounded-lg border border-gray-300 p-3 text-sm text-gray-900 focus:border-teal-500 focus:ring-teal-500"
      rows="8"
      bind:value={changesMessage}
    />
  </div>
  <div slot="footer" class="flex justify-end gap-3">
    <Button
      semantic="neutral"
      label="Cancel"
      size="sm"
      on:click={() => (changesModalOpen = false)}
    />
    <Button
      semantic="error"
      label={reviewingDoc ? 'Sending...' : 'Send & Request Changes'}
      size="sm"
      disabled={reviewingDoc !== null}
      on:click={submitChangesRequest}
    />
  </div>
</Modal>
