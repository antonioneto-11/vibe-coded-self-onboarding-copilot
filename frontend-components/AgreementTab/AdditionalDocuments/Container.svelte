<script lang="ts">
  import api from 'Utility/api';
  import {ApiTarget} from 'Types/api';
  import {alerts} from 'Store/globalStore';
  import type {Item} from 'Components/AgreementTab/ComponentLibrary/locals/shared';
  import AdditionalDocumentsUpload from './Upload.svelte';
  import AdditionalDocumentsList from './List.svelte';
  import {offeringDetailsStore} from 'Store/deals/agreements/offeringDetailsStore';
  import {
    additionalDocumentsStore,
    refreshDocuments,
  } from 'Store/deals/agreements/documentsStore';
  import type {RemoveEvent} from 'Components/AgreementTab/ComponentLibrary/locals/shared';

  const fetchDocuments = async () => {
    await refreshDocuments($offeringDetailsStore.id);
  };

  const removeDocument = async (document: Item) => {
    const body = JSON.stringify({
      id: document.id,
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
    }

    fetchDocuments();
  };

  const handleRemove = (event: RemoveEvent) => {
    removeDocument(event.detail.item);
  };
</script>

<div>
  <AdditionalDocumentsUpload />
  <AdditionalDocumentsList
    items={$additionalDocumentsStore}
    on:remove={handleRemove}
  />
</div>
