<script lang="ts">
  import SectionContainer from 'Components/AgreementTab/OfferingDetails/locals/SectionContainer.svelte';
  import AdditionalDocumentsContainer from './Container.svelte';
</script>

<div class="content">
  <SectionContainer title="Upload supporting documents" closable={true}>
    <AdditionalDocumentsContainer />
  </SectionContainer>
</div>

<style lang="scss">
  .content {
    width: 44rem;
    margin-top: 1.5rem;
  }
</style>
