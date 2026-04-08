<script lang="ts">
  import Field from 'Components/AgreementTab/OfferingOverview/locals/Field.svelte';
  import Label from 'Components/AgreementTab/OfferingOverview/locals/Label.svelte';
  import LogoUploadInput from './LogoUploadInput.svelte';
  import {offeringDetailsStore} from 'Store/deals/agreements/offeringDetailsStore';

  const handleChange = async (files: FileList) => {
    const file: File = files[0];

    if (!file) return;

    offeringDetailsStore.set({
      ...$offeringDetailsStore,
      footer_logo: file,
    });
  };
</script>

<Field>
  <Label
    slot="label"
    text="Footer logo"
    description="The footer logo will appear in the footer at the bottom of the screen, for both investors and team members."
  />
  <div class="input-container" slot="input">
    <LogoUploadInput
      name="footer-logo"
      on:logoUpload={event => handleChange(event.detail)}
    />
  </div>
</Field>

<style lang="scss">
  .input-container {
    display: flex;
    width: 50%;
  }
</style>
