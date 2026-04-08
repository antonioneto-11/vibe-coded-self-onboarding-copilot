<script lang="ts">
  import AcceptedDocumentationTooltip from './AcceptedDocumentationTooltip.svelte';

  const acceptedDocumentation = [
    'An accredited investor letter confirming the Trust grantor(s) as accredited investor(s).',
    'Proof that the Trust grantor(s) has a net worth over $1M USD, individually or jointly with a spouse, dated within the last 90 days.',
    'Proof the Trust grantor(s) has an income of $200K individually or $300K jointly for the past two years and the current year.',
    'Proof the Trust grantor(s) currently hold a FINRA Series 7 or Series 63 license as per SEC rules.',
  ];

  const sectionNotice =
    'Document(s) indicating net worth exceeds $1M USD must be dated within the past 90 days of the date of the request.';
</script>

<AcceptedDocumentationTooltip {acceptedDocumentation} {sectionNotice} />
