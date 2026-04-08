<script lang="ts">
  import Field from 'Components/AgreementTab/OfferingOverview/locals/Field.svelte';
  import Label from 'Components/AgreementTab/OfferingOverview/locals/Label.svelte';
  import PhoneNumber from 'Components/Common/FormManager/PhoneNumber.svelte';
  import {offeringDetailsStore} from 'Store/deals/agreements/offeringDetailsStore';
</script>

<Field>
  <Label slot="label" text="Support phone number" />
  <div class="input-container" slot="input">
    <PhoneNumber
      name="support-phone-number"
      newLayout
      bind:value={$offeringDetailsStore.support_phone_number}
    />
  </div>
</Field>

<style lang="scss">
  .input-container {
    display: flex;
    width: 50%;
  }
</style>
