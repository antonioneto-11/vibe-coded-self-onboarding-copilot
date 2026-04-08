<script lang="ts">
  import Checkbox from 'Components/Common/Form/Checkbox.svelte';
  import Field from './Field.svelte';
  import Label from './Label.svelte';
  import {offeringDetailsStore} from 'Store/deals/agreements/offeringDetailsStore';
</script>

<Field>
  <Label slot="label" text="Accepting investors from" />
  <div
    class="input-container checkbox-container"
    slot="input"
    data-testid="agreement-jurisdictions"
  >
    <Checkbox
      name="subs_in_ca"
      label="Canada"
      bind:isChecked={$offeringDetailsStore.subs_in_ca}
    />
    <Checkbox
      name="subs_in_us"
      label="United States"
      bind:isChecked={$offeringDetailsStore.subs_in_us}
    />
    <Checkbox
      name="subs_int"
      label="International"
      bind:isChecked={$offeringDetailsStore.subs_int}
    />
  </div>
</Field>
