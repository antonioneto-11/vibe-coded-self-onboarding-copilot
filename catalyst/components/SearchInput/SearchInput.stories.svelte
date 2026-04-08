<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {SearchInput} from '.';

  export const meta = {
    title: 'Molecules/SearchInput',
    component: SearchInput,
  };
</script>

<script lang="ts">
  export let predefinedValue = 'Initial value';

  const handleInput = (event: Event) => {
    console.log((event.target as HTMLInputElement).value);
  };

  const handleClear = () => {
    console.log('Search input cleared');
  };
</script>

<Template>
  <div class="space-y-4">
    <div>
      <p>Predefined value: {predefinedValue}</p>
    </div>
    <SearchInput on:input={handleInput} on:clear={handleClear} />
    <SearchInput
      bind:value={predefinedValue}
      on:input={handleInput}
      on:clear={handleClear}
    />
    <SearchInput disabled />
  </div>
</Template>

<Story name="Basic" />
