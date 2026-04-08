<script lang="ts">
  import {scale, fly} from 'svelte/transition';
  import {Badge} from 'Catalyst/components/Badge';
  import {Menu} from 'Catalyst/components/Menu';
  import type {FilterBadgeV2Props} from '.';
  import TextFilter from './TextFilter.svelte';
  import NumberFilter from './NumberFilter.svelte';
  import DateFilter from './DateFilter.svelte';
  import {formatLabel} from './utils';

  type $$Props = FilterBadgeV2Props;
  $: props = $$props as $$Props;

  let menuOpen: boolean = false;

  $: labelText = formatLabel(props);

  const handleClose = (e: MouseEvent) => {
    e.stopPropagation();
    if (props.onFilterRemoved) {
      props.onFilterRemoved(props.key);
    }
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleValueChanged = (key: string, value: any) => {
    if (props.onValueChanged) {
      props.onValueChanged(key, value);
    }
  };

  const handleMenuClose = () => {
    menuOpen = false;
  };
</script>

<div
  in:scale={{duration: 150, start: 0.8}}
  out:fly={{x: -20, duration: 150}}
  data-testid="filter-badge-v2"
>
  <button
    type="button"
    class:max-w-52={!props.fitContent}
    data-testid={`filter-badge-button-${props.key}`}
    on:click|stopPropagation={() => (menuOpen = !menuOpen)}
  >
    <Badge
      label={labelText}
      class="[&>span:not(:first-child)]:truncate {props.fitContent
        ? '[&>span:not(:first-child)]:max-w-full'
        : '[&>span:not(:first-child)]:max-w-40'}"
      leadingIcon
      size="sm"
      customLeadingIconGlyph="filter_list"
      semantic={props.pending ? 'warning' : 'brand'}
      onClose={handleClose}
      ping={props.ping}
      trailingIcon={props.trailingIcon}
    />
  </button>

  {#if menuOpen}
    <Menu bind:open={menuOpen}>
      {#if props.type === 'text'}
        <TextFilter
          key={props.key}
          value={props.value}
          config={props.config}
          onValueChanged={handleValueChanged}
          onMenuClose={handleMenuClose}
          {menuOpen}
        />
      {:else if props.type === 'number'}
        <NumberFilter
          key={props.key}
          value={props.value}
          config={props.config}
          onValueChanged={handleValueChanged}
          onMenuClose={handleMenuClose}
        />
      {:else if props.type === 'date'}
        <DateFilter
          key={props.key}
          value={props.value}
          config={props.config}
          onValueChanged={handleValueChanged}
          onMenuClose={handleMenuClose}
        />
      {/if}
    </Menu>
  {/if}
</div>
