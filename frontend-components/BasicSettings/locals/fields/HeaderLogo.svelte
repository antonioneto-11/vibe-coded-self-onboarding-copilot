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
      header_logo: file,
    });
  };
</script>

<Field>
  <Label
    slot="label"
    text="Header logo"
    description="The header logo appears at the top-left of the screen for visitors of this portal, as well as any collaborators on your team. This logo also appears in emails."
  />
  <div class="input-container" slot="input">
    <LogoUploadInput
      name="header-logo"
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
