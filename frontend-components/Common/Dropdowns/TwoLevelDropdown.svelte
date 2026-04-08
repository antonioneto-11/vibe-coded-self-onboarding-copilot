<script lang="ts">
  import AngleDown from 'Components/Common/icons/AngleDown.svelte';
  import LightDownload from 'Components/Common/icons/LightDownload.svelte';
  import {createEventDispatcher} from 'svelte';
  import type {SubMenu} from 'Types/common/Dropdown/twoLevelDropdown';

  export let mainButtonLabel: string = 'Export';
  export let subMenu: SubMenu[] = [];

  const dispatch = createEventDispatcher();

  const clickEvent = (props: {type: string; filtered: boolean}) => {
    dispatch('clickEvent', {
      type: props.type,
      filtered: props.filtered,
    });
  };
</script>

<li class="nav-item dropdown">
  <button
    class="btn btn-outline-primary dropdown-toggle export-button"
    id="dropdownMenuButton"
    data-toggle="dropdown"
    aria-haspopup="true"
    data-testid="export-button"
  >
    <slot name="main-button-content">
      <span class="icon-margin mx-1">
        <LightDownload />
      </span>
      {mainButtonLabel}
      <AngleDown />
    </slot>
  </button>
  <ul class="dropdown-menu">
    <slot name="li-submenu-content">
      {#each subMenu as item}
        <li class="dropdown-submenu">
          <button
            class="dropdown-item dropdown-toggle btn-sm"
            data-toggle="dropdown"
          >
            <div class="submenu">
              {item.name}
              <AngleDown />
            </div>
          </button>
          <ul class="dropdown-menu">
            {#each item.items as subitem}
              <button
                class="dropdown-item"
                on:click={() =>
                  clickEvent({type: subitem, filtered: item.filtered})}
              >
                {subitem}
              </button>
            {/each}
          </ul>
        </li>
      {/each}
    </slot>
  </ul>
</li>

<style lang="postcss">
  .export-button {
    & :global(path) {
      stroke: var(--primary);
    }

    &:focus {
      & :global(path) {
        stroke: #fff;
      }
    }

    &:hover {
      & :global(path) {
        stroke: #fff;
      }
    }
  }
  .dropdown-submenu {
    position: relative;
  }

  .dropdown-submenu:hover .dropdown-menu,
  .dropdown-submenu:focus .dropdown-menu {
    display: flex;
    flex-direction: column;
    position: absolute !important;
    margin-top: -2rem;
    margin-left: -10rem;
    right: 100%;
  }
  @media (max-width: 992px) {
    .dropdown-menu {
      width: 50%;
    }
    .dropdown-menu .dropdown-submenu {
      width: auto;
      bottom: 0;
    }
  }
  .nav-item {
    list-style: none;

    & .dropdown-toggle::after {
      display: none;
    }

    & .submenu {
      display: flex;
      justify-content: space-between;
      align-items: center;

      & :global(svg) {
        transform: rotate(270deg);
      }
    }
  }
</style>
