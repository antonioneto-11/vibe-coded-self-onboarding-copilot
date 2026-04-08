<script lang="ts">
  import type {AccreditedName} from 'Utility/investorCheckout/investorConfirmation/accreditationOptions';
  import type {Option} from 'Catalyst/components/SelectInput';

  import SelectInput from 'Catalyst/components/SelectInput/SelectInput.svelte';

  export let name: AccreditedName;
  export let options: Option[];
  export let value: Option | null;

  export let onSelect: (event: CustomEvent) => void;
</script>

<div class="flex flex-col gap-6">
  <span
    class="font-inter font-normal text-base leading-7 tracking-normal text-[--palettes-neutral-600]"
  >
    based on
  </span>

  <SelectInput
    id={name}
    {name}
    {options}
    {value}
    on:select={onSelect}
    class="[&_ul]:max-h-[17.25rem]"
  />
</div>
