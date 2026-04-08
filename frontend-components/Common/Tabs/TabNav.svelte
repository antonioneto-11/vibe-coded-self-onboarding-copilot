<script lang="ts">
  import NumberBadge from 'Components/Common/Badge/NumberBadge.svelte';
  import {newStyleStore} from 'Store/newStyleStore';

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let items: Array<any> = [];
  export let activeTabValue: string = 'home';
  export let fullWidth: boolean = false;
  export let forceOldStyle = false;

  $: newStyle = $newStyleStore && !forceOldStyle;

  const handleClick = (tabValue: string) => () => (activeTabValue = tabValue);
</script>

<div
  class={!newStyle ? 'tab-container list' : ''}
  class:full-width={fullWidth && !newStyle}
  style={newStyle ? 'padding-right: 1rem' : ''}
  data-testid="tab-container"
>
  {#if Array.isArray(items)}
    {#each items as item}
      <div class:active={activeTabValue === item.value && !newStyle}>
        <span
          data-testid="{item.value}-tab-button"
          class:active-item={activeTabValue === item.value && newStyle}
          class:list-item={newStyle}
          class:button={!newStyle}
          on:click={handleClick(item.value)}
          role="button"
          tabindex="0"
          on:keydown={event => {
            if (event.key === 'Enter' || event.key === '') {
              handleClick(item.value);
            }
          }}
        >
          {item.label}
          <NumberBadge badge={item.badge} />
        </span>
        {#if !newStyle}
          <div class="under-line" data-testid="under-line" />
        {/if}
      </div>
    {/each}
  {/if}

  <div class="trailing-container">
    <slot name="trailing" />
  </div>
</div>

<style lang="postcss">
  .tab-container {
    background: #ffffff;
    font-style: normal;
    font-weight: 500;
    font-size: 0.875rem;
    line-height: 1.375rem;
    color: #262626;
    border-top: 1px solid #f0f0f0;
    width: auto;
    height: auto;
    margin: auto;
    position: relative;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .list {
    display: flex;
    flex-wrap: wrap;
    padding-left: 0;
    margin-bottom: 0;
    list-style: none;
    border-bottom: 1px solid #dee2e6;
    width: 100%;
  }

  .list-item {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    flex: 1 0 0;
    overflow: hidden;
    color: #60728e;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.25rem;
    cursor: pointer;
    width: 15.5rem;
    height: 2.25rem;
    padding: 0.5rem 1rem;
    border-radius: 9999px;
  }

  .button {
    border: 1px solid transparent;
    border-top-left-radius: 0.25rem;
    border-top-right-radius: 0.25rem;
    display: flex;
    padding: 0.65rem 1rem;
    cursor: pointer;
  }

  div.active > span {
    font-style: normal;
    font-weight: 600;
    color: var(--primary);
  }

  .under-line {
    width: 0;
    transition: width 0.3s ease;
  }

  div.active > .under-line {
    width: 100%;
    height: 0.125rem;
    background: var(--primary);
    border-radius: 0.125rem;
    transform: matrix(1, 0, 0, -1, 0, 0);
    margin: auto;
  }

  .active-item {
    background: #d5efec;
    color: #00857c;
  }

  .full-width {
    background: #fcfcfd;
    border-top: none;

    & span {
      padding: 0.065rem 0.75rem 0.935rem;

      &:hover {
        border-color: transparent;
      }
    }

    & li.active > .under-line {
      width: 100%;
    }
  }

  .trailing-container {
    margin-left: auto;
    padding-right: 1rem;
    display: flex;
    align-items: center;
    flex-shrink: 0;
  }
</style>
