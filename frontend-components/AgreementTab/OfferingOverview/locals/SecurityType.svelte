<script lang="ts">
  import {offeringDetailsStore} from 'Store/deals/agreements/offeringDetailsStore';
  import Field from './Field.svelte';
  import Label from './Label.svelte';
  import Select from 'Components/Common/FormManager/Select.svelte';

  const security_types: string[] = $offeringDetailsStore.security_types;
</script>

<Field>
  <Label slot="label" text="Security type being offered" />
  <div class="input-container" slot="input">
    <Select
      searchable={true}
      bind:value={$offeringDetailsStore.security_type}
      selectedLabel={$offeringDetailsStore.security_type}
      items={security_types}
      placeholder="None Selected..."
      name="security-type"
      id="security-type"
    />
  </div>
</Field>

<style lang="scss">
  .input-container {
    display: flex;
    width: 50%;
  }
  .input-container {
    display: flex;
    flex-grow: 1;

    & > :global(*) {
      width: 100%;
    }
  }
  :global(.select-item) {
    text-overflow: ellipsis;
    white-space: nowrap;
    overflow: hidden;
  }
</style>
