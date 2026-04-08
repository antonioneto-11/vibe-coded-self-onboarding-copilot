<script lang="ts">
  import {Label} from 'flowbite-svelte';
  import MultiSelect from 'Components/Common/MultiSelect/MultiSelect.svelte';
  import {selectedShareholder} from 'Store/engage/issuer/CompanyCommunicationsStore';
  import type {Shareholder} from 'Store/companiesStore';

  export let selectedValues: string[] = [];
  export let inputValue: string = '';
  export let shareholdersFiltered: Shareholder[] = [];
  export let shareholders: Shareholder[] = [];
  export let sliceShareholders: Function;
  export let shareholderOptions: Function;
</script>

<div data-testId="add-individual-members-component">
  <Label
    for="multi-select"
    class="block mb-2"
    data-testId="add-individual-members-label"
  >
    Add individual members
  </Label>

  <MultiSelect
    placeholder="Search by name or email"
    selectName="shareholder_ids"
    selectedOptions={$selectedShareholder}
    bind:values={selectedValues}
    bind:inputValue
    splitContent={true}
    options={sliceShareholders(shareholdersFiltered).map(shareholder => {
      return {
        value: shareholder.id.toString(),
        name: shareholderOptions(shareholder),
      };
    })}
  >
    {#each sliceShareholders(shareholders) as shareholder}
      <option value={shareholder.id}>
        {shareholderOptions(shareholder)}
      </option>
    {/each}
  </MultiSelect>
</div>
