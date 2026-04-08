<script pt lang="ts">
  import type {
    SideBarItem,
    OrganizationSideBarParams,
  } from 'Store/organizationDashboardStore';
  import ProgressBar from 'Components/Company/Common/ProgressBar.svelte';
  import BackArrow from '../icons/BackArrow.svelte';
  import MultiTabItem from './MultiTabItem.svelte';
  import TabItem from './TabItem.svelte';
  import ChevronRightIcon from 'Components/Common/icons/ChevronRightIcon.svelte';
  import {baseURL} from 'Utility/fetchAuth';

  export let organizationSideBarParams: OrganizationSideBarParams;
  export let activeTabValue: string = 'home';
  export let items: SideBarItem[] = [];
  export let progress: number = 0;
  export let sidebarOpen: boolean = false;

  const handleClick = (tabItem: SideBarItem) => {
    if (tabItem.href) {
      window.location.assign(tabItem.href);
      return;
    }

    activeTabValue = tabItem.value;
    sidebarOpen = false;
  };

  const handleOpenMenu = (): void => {
    sidebarOpen = !sidebarOpen;
  };
</script>

<div class="panel" data-testid="panel" class:is-open={sidebarOpen}>
  <div class="panel-top">
    {#if organizationSideBarParams.type === 'Company' && progress < 100}
      <ProgressBar
        {progress}
        headerTitle="Set your company up for success!"
        headerSubTitle="Make the most of DealMaker in a few steps"
      />
    {/if}
    <div class="panel-items">
      {#each items as tabItem}
        {#if tabItem.value}
          <div on:click={() => handleClick(tabItem)}>
            <TabItem
              {activeTabValue}
              {tabItem}
              testId={tabItem.value}
              iconWithFill={tabItem.iconWithFill}
            />
          </div>
        {:else}
          <MultiTabItem {activeTabValue} {tabItem}>
            <div slot="sub-items">
              {#each tabItem.subItems as subTabItem}
                <div
                  class="tab-container"
                  on:click={() => handleClick(subTabItem)}
                >
                  <TabItem
                    {activeTabValue}
                    tabItem={subTabItem}
                    testId={tabItem.value}
                    iconWithFill={tabItem.iconWithFill}
                  />
                </div>
              {/each}
            </div>
          </MultiTabItem>
        {/if}
      {/each}
    </div>
  </div>
  <div class="panel-footer">
    <div class="managing-container">
      <div class="managing-container-logo">
        <img
          class="company-logo"
          src={organizationSideBarParams.logo}
          alt={organizationSideBarParams.name}
          data-testid="company-logo"
        />
      </div>
      <div class="managing-container-text">
        MANAGING
        <span class="company-name" data-testid="company-name"
          >{organizationSideBarParams.name}</span
        >
      </div>
    </div>
    <div class="member-portal" data-testid="member-portal">
      <a
        class="link-member-portal"
        data-testid="member-portal-link"
        href={`${baseURL}/portal`}
        target="_blank"
      >
        Visit Contact Portal
        <span class="fas fa-external-link-alt" />
      </a>
    </div>
    <div class="button-container">
      <a class="return-button" href="/dashboard">
        <BackArrow />
        <span class="button-text">Return Home</span>
      </a>
    </div>
  </div>
  <div
    class="collapse-button"
    aria-expanded={sidebarOpen}
    class:is-open={sidebarOpen}
    on:click={handleOpenMenu}
    data-testId="collapse-button"
  >
    <ChevronRightIcon />
  </div>
</div>

<style lang="postcss">
  .panel {
    background-color: #ffffff;
    border-right: 1px solid #eaecf0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 1.5rem 2rem 1.875rem 1rem;
    height: 90vh;
    width: 100%;
    justify-content: space-between;
    position: absolute;
    z-index: 3;
    left: -95%;
    transition: all 0.3s ease-in-out;
    padding-right: 2rem;

    &.is-open {
      left: 0;
    }

    @media screen and (min-width: 576px) {
      left: -97%;
    }
  }

  .panel-top {
    overflow: auto;
  }

  .managing-container {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    background-color: #f9fafb;
    border-radius: 0.5rem;
    padding: 1.25rem 1rem;
  }

  .managing-container-text {
    color: #667085;
    font-size: 0.75rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .company-name {
    color: #1d2939;
    font-weight: 600;
    font-size: 1.125rem;
    line-height: 1.75rem;
    word-break: break-word;
  }

  .company-logo {
    display: block;
    margin-right: 0.5rem;
    width: 2rem;
    height: 2rem;
    border-radius: 6.25rem;
    object-fit: contain;
  }

  .button-container {
    border-top: 1px solid #eaecf0;
    padding-top: 1rem;
    margin-top: 1.5rem;
  }

  .return-button {
    display: flex;
    align-items: center;
    padding: 0.5rem 1.065rem;
    border: none;
    background-color: #ffffff;
    border-radius: 0.5rem;
    transition: all 0.3s ease;
    width: 100%;

    &:hover {
      background-color: #f2f4f7;
    }

    &:focus {
      outline: none;
    }
  }

  .button-text {
    color: #344054;
    font-weight: 500;
    line-height: 1.5rem;
    margin-left: 1.065rem;
  }

  @media screen and (min-width: 992px) {
    .panel {
      position: relative;
      flex-direction: column;
      padding: 1.5rem 1rem 1.875rem 1rem;
      height: 90vh;
      max-width: 19.5rem;
      left: 0;

      &.is-open {
        position: absolute;
        left: -17.5rem;
        padding: 1.5rem 2rem 1.875rem 1rem;
      }
    }

    .panel-footer {
      max-width: 100%;
    }
  }

  .collapse-button {
    position: absolute;
    display: flex;
    cursor: pointer;
    align-items: center;
    justify-content: center;
    background: white;
    border-radius: 50%;
    right: 0;
    top: 0.625rem;
    transform: translateX(50%);
    transition:
      transform 250ms linear 0s,
      background-color 250ms linear 0s,
      color 250ms linear 0s;
    border: 1px solid #d0d5dd;
    height: 28px;
    width: 28px;

    &.is-open {
      transform: translateX(-6%);

      & :global(svg) {
        margin-right: 0.125rem;
        transform: rotate(1.5turn);
        transition: transform 0.2s ease-in;
      }
    }

    &:hover {
      border: 1px solid white;
      background: #29a39b;

      & :global(path) {
        stroke: white;
      }
    }

    @media screen and (min-width: 992px) {
      transform: translateX(50%);

      & :global(svg) {
        transform: rotate(1.5turn);
        margin-right: 0.125rem;
      }

      &.is-open {
        transform: translateX(50%);

        & :global(svg) {
          transform: rotate(0);
          margin-left: 0.125rem;
        }
      }
    }
  }

  .member-portal {
    margin: 1rem;
  }
</style>
