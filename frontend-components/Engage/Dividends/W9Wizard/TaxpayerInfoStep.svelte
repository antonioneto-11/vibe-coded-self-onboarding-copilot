<script lang="ts">
  import {TextInput} from 'Catalyst/components/TextInput';
  import {SelectInput} from 'Catalyst/components/SelectInput';
  import type {Option} from 'Catalyst/components/SelectInput';
  import {w9FormData} from 'Store/engage/w9FormStore';
  import type {TaxClassification} from 'Store/engage/w9FormStore';

  const taxClassificationOptions: Option[] = [
    {
      value: 'individual',
      label: 'Individual / sole proprietor or single-member LLC',
    },
    {value: 'c_corporation', label: 'C Corporation'},
    {value: 's_corporation', label: 'S Corporation'},
    {value: 'partnership', label: 'Partnership'},
    {value: 'trust_estate', label: 'Trust/estate'},
    {value: 'llc_c', label: 'LLC - C corporation'},
    {value: 'llc_s', label: 'LLC - S corporation'},
    {value: 'llc_p', label: 'LLC - Partnership'},
    {value: 'other', label: 'Other'},
  ];

  $: selectedClassification =
    taxClassificationOptions.find(
      opt => opt.value === $w9FormData.taxClassification
    ) ?? null;

  const handleClassificationChange = (e: CustomEvent<Option>) => {
    w9FormData.update(d => ({
      ...d,
      taxClassification: (e.detail.value as TaxClassification) || '',
    }));
  };
</script>

<div class="flex flex-col gap-5">
  <TextInput
    id="w9-name"
    label="Name-as shown in your income tax return document."
    bind:value={$w9FormData.name}
    placeholder="Full legal name"
  />

  <TextInput
    id="w9-business-name"
    label="Business Name / Disregarded Entity Name (optional)"
    bind:value={$w9FormData.businessName}
    placeholder="Business or DBA name (if different from above)"
  />

  <SelectInput
    id="w9-tax-classification"
    labelText="Federal tax classification"
    placeholder="Select classification"
    options={taxClassificationOptions}
    value={selectedClassification}
    on:select={handleClassificationChange}
  />

  <div class="grid grid-cols-2 gap-4">
    <TextInput
      id="w9-exempt-payee"
      label="Exempt payee code (optional)"
      bind:value={$w9FormData.exemptPayeeCode}
      placeholder="eg. 1"
    />

    <TextInput
      id="w9-fatca"
      label="FATCA exemption code (optional)"
      bind:value={$w9FormData.fatcaExemptionCode}
      placeholder="eg. A"
    />
  </div>
</div>
