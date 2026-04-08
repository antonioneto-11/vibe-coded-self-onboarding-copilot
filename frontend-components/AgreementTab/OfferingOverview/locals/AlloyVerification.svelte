<script lang="ts">
  import RadioGroup from 'Components/Common/Form/RadioGroup.svelte';
  import Field from './Field.svelte';
  import Label from './Label.svelte';
  import {offeringDetailsStore} from 'Store/deals/agreements/offeringDetailsStore';
</script>

<Field>
  <Label
    slot="label"
    text="Use DealMaker KYC/AML"
    description="Would you like DealMaker to run AML/KYC verification on all investors?"
  />
  <div
    class={$$props.class}
    slot="input"
    data-testid="agreement-alloy-verification"
  >
    <RadioGroup
      name="alloy_search_enabled"
      items={[
        {
          label: 'Yes',
          value: 'true',
        },
        {
          label: 'No',
          value: 'false',
        },
      ]}
      labelField="label"
      valueField="value"
      class="agreement-radio"
      bind:group={$offeringDetailsStore.alloy_search_enabled}
    />
  </div>
</Field>
