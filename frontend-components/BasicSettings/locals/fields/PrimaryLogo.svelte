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
      primary_logo: file,
    });
  };
</script>

<Field>
  <Label
    slot="label"
    text="Primary logo"
    description="The main logo is used in the investor question flow, sign-in page, emails, and admin view header. Recommended size is 227x50 px or similar."
  />
  <div class="input-container" slot="input">
    <LogoUploadInput
      name="primary-logo"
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
