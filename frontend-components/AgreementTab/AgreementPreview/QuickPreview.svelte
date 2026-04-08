<script lang="ts">
  import {onMount} from 'svelte';
  import {fetchWithAuth} from 'Utility/fetchAuth';
  import Empty from './locals/Empty.svelte';
  import HTML from './locals/HTML.svelte';
  import PDF from './locals/PDF.svelte';
  import type {HTMLDocument, PDFDocument} from './types';

  type Document = HTMLDocument | PDFDocument;

  export let deal_id: number;

  let documents: Document[] = [];

  $: isEmpty = !documents.length;

  onMount(async () => {
    const response = await fetchWithAuth(
      `/deals/${deal_id}/agreement/included_in_deal_documents`
    );
    documents = await response.json();
  });
</script>

{#if isEmpty}
  <Empty />
{:else}
  {#each documents as document}
    {#if document.type === 'PDF'}
      <PDF
        document_id={document.document_id}
        file_name={document.file_name}
        visitor_name={document.visitor_name}
        href={document.href}
      />
    {:else}
      <HTML
        document_id={document.document_id}
        file_name={document.file_name}
        html_content={document.html_content}
      />
    {/if}
  {/each}
{/if}
