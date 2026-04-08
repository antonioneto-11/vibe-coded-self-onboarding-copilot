<script lang="ts">
  import {offeringDetailsStore} from 'Store/deals/agreements/offeringDetailsStore';
  import Select from 'Components/Common/FormManager/Select.svelte';
  import Field from 'Components/AgreementTab/OfferingOverview/locals/Field.svelte';
  import Label from 'Components/AgreementTab/OfferingOverview/locals/Label.svelte';

  const types = [
    {
      id: 'Public Issuer',
      name: 'Reporting Issuer',
    },
    {
      id: 'Private Issuer',
      name: 'Non-reporting Issuer',
    },
  ];

  let selectedIssuerTypeLabel = types.find(
    type => type.id === $offeringDetailsStore.type_of_issuer
  )?.name;
</script>

<Field>
  <Label slot="label" text="Issuer Type" />

  <div class="input-container" slot="input" data-testid="issuer-type-select">
    <Select
      name="type_of_issuer"
      placeholder="Select type..."
      prompt="Select type"
      labelField="name"
      valueField="id"
      items={types}
      bind:value={$offeringDetailsStore.type_of_issuer}
      bind:selectedLabel={selectedIssuerTypeLabel}
      isEditable
      includeBlank
      emitChange
      disabled={false}
      data-testid="issuer-type-select"
    />
  </div>
</Field>

<style lang="scss">
  .input {
    background: #fff;
    border: 1px solid #d0d5dd;
    border-radius: 4px;
    color: #667085;
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.5;
    padding: 0.625rem 0.875rem;
    width: 100%;

    &::placeholder {
      color: #101828 !important;
      opacity: 0.8;
    }

    &:focus {
      border-color: #2e9990;
      box-shadow:
        inset 0 1px 0 rgb(255 255 255 / 15%),
        0 1px 1px rgb(0 0 0 / 8%),
        0 0 0 0.2rem rgb(73 177 170 / 50%);
      outline: none;
    }
  }

  .input-container {
    display: flex;
    width: 50%;
  }
</style>
