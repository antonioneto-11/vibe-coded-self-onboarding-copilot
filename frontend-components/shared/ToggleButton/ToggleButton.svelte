<script lang="ts">
  import {createEventDispatcher} from 'svelte';

  export let activeLabel = '';
  export let inactiveLabel = '';
  export let defaultValue = true;
  let currentValue = defaultValue;

  const dispatch = createEventDispatcher();

  const handleToggle = (value: boolean) => () => {
    currentValue = value;
    dispatch('toggle', {value});
  };
</script>

<button
  data-testid="toggle-btn"
  {...$$restProps}
  aria-checked={currentValue ? 'true' : 'false'}
  role="switch"
  type="button"
  on:click={handleToggle(!currentValue)}
>
  <span>{activeLabel}</span>
  <span>{inactiveLabel}</span>
</button>

<style lang="postcss">
  button {
    --bg-color: #2e9990;

    align-items: center;
    border-radius: 4px;
    border: 1px solid var(--bg-color);
    display: flex;
    font-size: 0.875rem; /* 14px */
    font-weight: 500;
    justify-content: center;
    line-height: 1.4285714; /* 20 / 14 */
    padding: 0;
    transition: 0.2s;

    &[disabled] {
      --bg-color: #d0d5dd;
    }

    &:focus {
      box-shadow:
        inset 0 1px 0 rgb(255 255 255 / 15%),
        0 1px 1px rgb(0 0 0 / 8%),
        0 0 0 0.2rem rgb(73 177 170 / 50%);
      outline: none;
    }

    & :first-child {
      border-radius: 4px 0 0 4px;
    }

    & :last-child {
      border-radius: 0 4px 4px 0;
    }

    & > span {
      min-width: calc(
        14px + 14px + 3.25rem
      ); /* 80px~ = left padding + right padding + 3.25rem */
      padding: 10px 14px;
      transition: 0.2s;
    }

    &[aria-checked='true'] {
      & :first-child {
        background: var(--bg-color);
        color: #fafcfc;
      }

      & :last-child {
        background: #fff;
        color: var(--bg-color);
      }
    }

    &[aria-checked='false'] {
      & :first-child {
        background: #fff;
        color: var(--bg-color);
      }

      & :last-child {
        background: var(--bg-color);
        color: #fafcfc;
      }
    }
  }
</style>
