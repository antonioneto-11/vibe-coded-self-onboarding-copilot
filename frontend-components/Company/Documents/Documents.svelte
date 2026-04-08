<script lang="ts">
  import MainDocumentTable from 'Components/Company/Documents/MainDocumentTable.svelte';
  import {companyEntity} from 'Store/companiesStore';
  import {newStyleStore} from 'Store/newStyleStore';
  import {type Company} from 'Utility/companies/entity';
  import {onMount} from 'svelte';

  export let entity: Company = null;
  export let isUnifiedNavEnabled: boolean = false;

  newStyleStore.set(isUnifiedNavEnabled);

  onMount(() => {
    if (entity) {
      companyEntity.set(entity);
    }
  });
</script>

<div class="main-documents" data-testid="main-documents">
  {#if !isUnifiedNavEnabled}
    <div class="content-tab-header">
      <h2 class="title">Documents</h2>
      <p class="subtitle">Share documents with your stakeholders.</p>
    </div>
  {/if}
  <MainDocumentTable />
</div>

<style>
  .main-documents {
    background-color: #fcfcfd;
    background-clip: border-box;
    border: 0;
    margin-bottom: 0.5rem;
    width: 100%;
  }
</style>
