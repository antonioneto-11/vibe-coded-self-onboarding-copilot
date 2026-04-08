<script lang="ts">
  import SectionContainer from 'Components/AgreementTab/OfferingDetails/locals/SectionContainer.svelte';
  import UploadTermsAndConditions from 'Components/AgreementTab/DocumentUpload/UploadTermsAndConditions.svelte';
  import AgreementDocument from 'Components/AgreementTab/DocumentUpload/AgreementDocument.svelte';
</script>

<div class="content">
  <SectionContainer title="Upload terms & conditions">
    <UploadTermsAndConditions />
    <AgreementDocument />
  </SectionContainer>
</div>

<style lang="scss">
  .content {
    width: 44rem;
    margin-top: 1.5rem;
  }
</style>
