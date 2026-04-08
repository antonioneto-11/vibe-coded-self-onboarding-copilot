<script lang="ts">
  import ChevronDownIcon from './ChevronDownIcon.svelte';
  import ChevronUpIcon from './ChevronUpIcon.svelte';

  type BaseNavigationItem = {
    label: string;
  };

  type NavigationItem =
    | (BaseNavigationItem & {
        menu?: NavigationItem[];
      })
    | (BaseNavigationItem & {
        path?: string;
      });

  export let label: string;
  export let menu: NavigationItem[] = [];
  export let path = '';
  export let depth = 0;

  let isExpanded = false;

  const handleClick = () => {
    isExpanded = !isExpanded;
  };
</script>

{#if path}
  {#if path}
    <a class="menu-item" href={path} data-testid={`menu-item-${label}`}>
      {label}
    </a>
  {/if}
{:else}
  <button
    class="menu-item"
    style={`padding-left: ${depth + 1}rem`}
    on:click={handleClick}
    data-testid={`menu-item-${label}`}
  >
    <span>
      {label}
    </span>

    {#if isExpanded}
      <ChevronUpIcon />
    {:else}
      <ChevronDownIcon />
    {/if}
  </button>

  {#if isExpanded}
    {#each menu as item}
      {#if 'menu' in item}
        <svelte:self label={item.label} menu={item.menu} depth={depth + 1} />
      {/if}

      {#if 'path' in item}
        <a
          class="menu-item"
          style={`padding-left: ${depth + 2}rem`}
          href={item.path}
          data-testid={`menu-item-${item.label}`}
        >
          {item.label}
        </a>
      {/if}
    {/each}
  {/if}
{/if}

<style lang="scss">
  .menu-item {
    align-items: center;
    background: none;
    border-radius: 999999999px;
    border: 0;
    color: #667085;
    display: flex;
    font-size: 0.875rem;
    font-weight: 600;
    justify-content: space-between;
    line-height: 1.4285714;
    outline: none;
    padding: 0.625rem 1rem;
    width: 100%;

    &:hover {
      background: #f2f4f7;
    }
  }
</style>
