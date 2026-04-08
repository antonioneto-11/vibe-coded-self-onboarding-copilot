<script lang="ts">
  import TextInput from 'Catalyst/components/TextInput/TextInput.svelte';

  export let operator: string | null;
  export let columnType: string | null;
  export let value: string | [string, string] | null;
  export let onchange: (v: string | [string, string]) => void;

  const inputType = (type: string | null): string => {
    if (type === 'date') return 'date';
    if (type === 'numeric') return 'number';
    return 'text';
  };

  const val = (e: Event) => (e.currentTarget as HTMLInputElement).value;

  $: singleVal = Array.isArray(value) ? '' : (value ?? '');
  $: lowerVal = Array.isArray(value) ? (value[0] ?? '') : '';
  $: upperVal = Array.isArray(value) ? (value[1] ?? '') : '';
</script>

{#if operator === 'is_null' || operator === 'is_not_null'}
  <!-- no input needed -->
{:else if operator === 'between'}
  <div class="flex flex-1 gap-2">
    <TextInput
      type={inputType(columnType)}
      placeholder="Min"
      value={lowerVal}
      on:input={e => onchange([val(e), upperVal])}
      data-testid="filter-value-lower"
      label="Min {inputType(columnType)}"
    />
    <TextInput
      type={inputType(columnType)}
      placeholder="Max"
      value={upperVal}
      on:input={e => onchange([lowerVal, val(e)])}
      data-testid="filter-value-upper"
      label="Max {inputType(columnType)}"
    />
  </div>
{:else}
  <TextInput
    type={inputType(columnType)}
    placeholder="Value"
    value={singleVal}
    on:input={e => onchange(val(e))}
    data-testid="filter-value-input"
  />
{/if}
