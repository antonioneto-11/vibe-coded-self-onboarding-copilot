<script lang="ts">
  import {ancillaryFeeSettingsStore} from '../ancillaryFeeSettingsStore';
  import Field from 'Components/AgreementTab/OfferingOverview/locals/Field.svelte';
  import Label from 'Components/AgreementTab/OfferingOverview/locals/Label.svelte';
</script>

<Field row>
  <Label slot="label" text="Message to client (optional)" />
  <div slot="input" class="w-100">
    <textarea
      class="input"
      bind:value={$ancillaryFeeSettingsStore.message_to_client}
      name="message_to_client"
      placeholder="Enter a description..."
    />
  </div>
</Field>

<style>
  .input {
    background: #fff;
    border: 1px solid #d0d5dd;
    border-radius: 4px;
    color: #667085;
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.5;
    padding: 0.625rem 0.875rem;
    resize: none;
    width: 100%;
    height: 10rem;
  }
</style>
