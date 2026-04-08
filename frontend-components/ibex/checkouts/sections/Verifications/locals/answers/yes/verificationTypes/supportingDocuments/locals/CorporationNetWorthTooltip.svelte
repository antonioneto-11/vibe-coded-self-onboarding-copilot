<script lang="ts">
  import CorporationDocumentationTooltip from './CorporationDocumentationTooltip.svelte';

  const acceptedDocumentation = [
    'Documents indicating entity assets in excess of $5M USD dated within the past 90 days',
  ];
</script>

<CorporationDocumentationTooltip {acceptedDocumentation} />
