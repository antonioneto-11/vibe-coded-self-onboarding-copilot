<script lang="ts">
  import Badge from 'Catalyst/components/Badge/Badge.svelte';
  import {BaseInput} from 'Catalyst/components/BaseInput';
  import {noop} from 'lodash';
  import type {BadgeInputProps} from '.';
  import {badgeInputTvProps} from '.';
  import {BadgeColor} from 'Catalyst/components/Badge';
  import IconButton from 'Catalyst/components/IconButton/IconButton.svelte';

  export const name: string = 'badge-input';
  export let values: Array<string> = [];
  export let id: BadgeInputProps['id'] = '';
  export let label: BadgeInputProps['label'] = '';
  export let placeholder: BadgeInputProps['placeholder'];
  export let disabled: BadgeInputProps['disabled'] = false;
  export let invalid: BadgeInputProps['invalid'] = false;

  let searchString: string = '';
  let inputRef: HTMLInputElement;

  const badgeColorValues = Object.values(BadgeColor);

  const removeTag = (code: string) => {
    if (disabled) return;
    values = values.filter(value => value !== code);
  };

  const clearAllTags = () => {
    if (disabled) return;
    values = [];
  };

  const handleInput = (e: KeyboardEvent): void => {
    if (e.key !== 'Enter') return;
    if (values.includes(searchString)) {
      searchString = '';
      e.preventDefault();
      return;
    }

    values = [...values, searchString];
    searchString = '';
    e.preventDefault();
  };

  $: showPlaceholder = values.length === 0;
  $: badgeInputTvSlots = badgeInputTvProps();
  $: isFloating = !!values.length || !!searchString || !!placeholder;
</script>

<BaseInput
  {...$$restProps}
  {id}
  {invalid}
  {label}
  {disabled}
  floating={isFloating}
  on:click={() => inputRef.focus()}
>
  <div slot="input" class="inline-block" data-testid="badge-input-container">
    <div class={badgeInputTvSlots.badgeInputWrapper()}>
      {#each values as value, index (value)}
        <div data-testid="badge-tag" class="p-1">
          <Badge
            label={value}
            semantic={badgeColorValues[index % badgeColorValues.length]}
            onClose={disabled ? noop : () => removeTag(value)}
          />
        </div>
      {/each}
      <input
        data-testid="badge-input"
        bind:this={inputRef}
        class={badgeInputTvSlots.input()}
        placeholder={showPlaceholder ? placeholder : null}
        {disabled}
        bind:value={searchString}
        on:keydown={handleInput}
      />
    </div>
  </div>
  <div slot="suffix" class={badgeInputTvSlots.suffix()}>
    {#if values.length > 0 && !disabled}
      <IconButton
        icon="close"
        size="sm"
        style="standard"
        on:click={clearAllTags}
        class={badgeInputTvSlots.suffix()}
      />
    {/if}
  </div>
</BaseInput>
