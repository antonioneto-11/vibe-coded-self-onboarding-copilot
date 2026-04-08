<script lang="ts">
  import Alert from 'Components/ServePayments/Flows/Questionnaire/Alert.svelte';
</script>

<div data-testid="manual-review-required">
  <Alert
    success={false}
    title="Manual Review Is Required"
    paragraphs={[
      'Our team will complete a review of your qualification survey within 1-3 business days and you will be notified about next steps.',
    ]}
  />
</div>
