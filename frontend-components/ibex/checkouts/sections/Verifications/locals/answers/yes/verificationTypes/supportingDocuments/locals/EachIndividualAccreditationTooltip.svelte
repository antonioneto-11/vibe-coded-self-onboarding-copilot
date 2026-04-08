<script lang="ts">
  import CorporationDocumentationTooltip from './CorporationDocumentationTooltip.svelte';

  const acceptedDocumentation = [
    'Accredited investor verification letters dated within three months from an attorney, CPA, broker-dealer, or SEC-registered advisor.',
    'Proof of $200K+ individual or $300K+ joint income for the last two years, plus employer confirmation for this year.',
    'Proof of net worth, or joint net worth with a spouse, over $1M USD, dated within the last 90 days.',
  ];

  const sectionNotice =
    "Proof of the entity's net worth over $5M USD, dated within the last 90 days.";
</script>

<CorporationDocumentationTooltip {acceptedDocumentation} {sectionNotice} />
