<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import Select from 'Components/Common/Form/Select.svelte';

  let value: string = '';

  const dispatch = createEventDispatcher();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onChange = (e: CustomEvent<any>) => {
    dispatch('change', {id: e.detail.item.id});
  };
</script>

<div class="d-flex">
  <Select
    data-testid="deal-picker"
    searchable={true}
    inserted={true}
    disabled={false}
    emitChange={true}
    bind:value
    selectedLabel={value}
    labelField="label"
    searchUrl={'/webhooks/deals/search'}
    placeholder="Quick Search by Name to Add Deals"
    on:change={e => onChange(e)}
  />
</div>
