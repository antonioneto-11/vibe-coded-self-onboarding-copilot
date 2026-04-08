<script lang="ts">
  import AcceptedDocumentationTooltip from './AcceptedDocumentationTooltip.svelte';

  const acceptedDocumentation = [
    'Proof that the Trustee or co-trustee is a bank, insurance company, registered investment company, business development company, or small business investment company.',
  ];
</script>

<AcceptedDocumentationTooltip {acceptedDocumentation} />
