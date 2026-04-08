<script lang="ts">
  import {onMount} from 'svelte';
  import {alerts} from 'Store/globalStore';
  import {ApiTarget} from 'Types/api';
  import api from 'Utility/api';
  import IncludedDocuments from './locals/IncludedDocuments.svelte';
  import type {DnDEvent, Item, RemoveEvent, UpdateEvent} from './locals/shared';
  import {offeringDetailsStore} from 'Store/deals/agreements/offeringDetailsStore';
  import {
    suggestedDocumentsStore,
    refreshDocuments,
  } from 'Store/deals/agreements/documentsStore';

  export let refresh: boolean;

  let isLoading: boolean = false;

  $: includedDocuments = $suggestedDocumentsStore.filter(d => d.is_included);
  $: availableDocuments = $suggestedDocumentsStore.filter(d => !d.is_included);

  const fetchDocuments = async () => {
    isLoading = true;

    await refreshDocuments($offeringDetailsStore.id);

    isLoading = false;
  };

  const reorderDocuments = async (reorderedDocuments: Item[]) => {
    isLoading = true;

    const body = JSON.stringify({
      documents: reorderedDocuments.map(({id, is_included}) => ({
        id,
        is_included,
      })),
    });

    alert();

    const response = await api.patch(
      ApiTarget.Internal,
      `deals/${$offeringDetailsStore.id}/agreements/reordered_documents`,
      {
        headers: {'Content-Type': 'application/json'},
        body,
      }
    );

    const data = await response.json();

    if (!response?.ok) {
      alerts.add('danger', data.error, true, true);
    }

    fetchDocuments();
  };

  const handleReorder = (event: DnDEvent) => {
    const {items, container, reorder} = event.detail;

    const documentsClone = [
      ...items,
      // Add the documents from the opposite container to the one currently being operated on.
      ...(container === 'available' ? includedDocuments : availableDocuments),
    ];

    if (reorder) {
      reorderDocuments(documentsClone);
    } else {
      suggestedDocumentsStore.set(documentsClone);
    }
  };

  const handleItemUpdate = (event: UpdateEvent) => {
    const {item, is_included} = event.detail;

    const documentsClone = [...$suggestedDocumentsStore];
    const documentClone = documentsClone.find(d => d.id === item.id);

    documentClone.is_included = is_included;

    reorderDocuments(documentsClone);
  };

  const handleRemove = async (event: RemoveEvent) => {
    isLoading = true;
    const document = event.detail.item;

    const body = JSON.stringify({
      id: document.id,
      is_terms_and_conditions: true,
    });

    const response = await api.delete(
      ApiTarget.Internal,
      `deals/${$offeringDetailsStore.id}/agreements/remove_document`,
      {
        headers: {'Content-Type': 'application/json'},
        body,
      }
    );

    const data = await response.json();

    if (!response?.ok) {
      alerts.add('danger', data.error, true, true);
      isLoading = false;
    }

    fetchDocuments();
  };

  $: {
    if (refresh) {
      fetchDocuments();
    }
  }

  onMount(fetchDocuments);
</script>

{#if isLoading}
  <div>Loading...</div>
{:else}
  <div>
    <IncludedDocuments
      items={includedDocuments}
      on:itemUpdate={handleItemUpdate}
      on:reorder={handleReorder}
      on:remove={handleRemove}
    />
  </div>
{/if}
