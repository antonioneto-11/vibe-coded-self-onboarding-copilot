<script lang="ts">
  import {selectedContext} from 'Store/selectedContextStore';
  import {allContexts} from 'Store/userContextsStore';
  import {searchMore} from 'Utility/newIssuerNavigation/contextSwitcher/viewContextsMenuItem';
  import {infiniteScroll} from 'Utility/element/infiniteScroll';

  import type {UserDashboardContext} from 'Catalyst/components/NavCompanySelector';
  import {Modal} from 'Catalyst/components/Modal';
  import {Badge} from 'Catalyst/components/Badge';
  import {MenuItemAvatarIcon} from 'Catalyst/components/MenuItemAvatarIcon';
  import {MenuItemAvatarImage} from 'Catalyst/components/MenuItemAvatarImage';
  import {MenuDivider} from 'Catalyst/components/MenuDivider';
  import {getUserContext} from 'Utility/newIssuerNavigation/getUserContext';
  import {currentUser} from 'Store/currentUserStore';
  import {debounce} from 'lodash';
  import Spinner from 'Components/Common/Spinner.svelte';
  import {isBackgroundContextsLoading} from 'Utility/newIssuerNavigation/userContextManager';

  let isModalOpen = false;
  let searchQuery: string;

  const toggleModal = async () => {
    isModalOpen = !isModalOpen;
  };

  const handleClick = (context: UserDashboardContext) => {
    selectedContext.storeContext(context);
    window.location.href = `${window.location.origin}/v2/home`;
  };

  let contextList = [];

  const handleInput = debounce(
    () => {
      getUserContext($currentUser.id, {query: searchQuery}).then(result => {
        if (result) {
          contextList = result.contexts;
        }
      });
    },
    500,
    {maxWait: 1000}
  );

  $: localContexts = searchQuery ? contextList : $allContexts;
</script>

{#if $allContexts?.length > 0}
  <MenuItemAvatarIcon
    icon="grid_view"
    label="View all companies"
    on:click={toggleModal}
  />
  <MenuDivider />
{/if}

<Modal title="All companies" bind:open={isModalOpen} size="sm">
  <div slot="sub_header" class="m-0 my-2">
    <input
      id="search-input"
      type="text"
      class="!w-full p-2 border border-gray-300 rounded-full outline outline-width:--text-input-slots-base-outline-width-default] outline-offset-[--text-input-slots-base-outline-offset-default]"
      placeholder="Search"
      bind:value={searchQuery}
      on:input={handleInput}
    />
  </div>
  <div slot="body">
    {#if $isBackgroundContextsLoading}
      <Spinner />
    {:else}
      <div
        class="flex flex-col p-6 h-96 overflow-auto styled-scrollbar"
        use:infiniteScroll={searchMore()}
      >
        {#if !searchQuery}
          <div class="relative">
            <MenuItemAvatarImage
              class="w-[100%] bg-[#F5F8FD] rounded-lg"
              header={$selectedContext.type}
              label={$selectedContext.name}
              avatar={$selectedContext.logo}
            />

            <Badge class="absolute top-4 right-2" label="Selected" />
          </div>
        {/if}
        {#each localContexts as context}
          <MenuItemAvatarImage
            class="w-auto bg-white rounded-lg"
            avatar={context.logo}
            label={context.name}
            header={context.type}
            on:click={() => handleClick(context)}
          />
        {/each}
      </div>
    {/if}
  </div>
</Modal>

<style lang="scss">
  #search-input {
    background-image: url('data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none"%3E%3Cpath d="M14 14L10.0001 10M11.3333 6.66667C11.3333 9.244 9.244 11.3333 6.66667 11.3333C4.08934 11.3333 2 9.244 2 6.66667C2 4.08934 4.08934 2 6.66667 2C9.244 2 11.3333 4.08934 11.3333 6.66667Z" stroke="%23667085" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/%3E%3C/svg%3E');
    background-position: 1rem center;
    background-repeat: no-repeat;
    background-size: 1.25rem;
    padding-left: 2.75rem !important;
    outline: 1px solid #bec6d3;
    border: none !important;

    &:hover {
      background-color: #f3faf9;
    }

    &:active {
      background-color: #e2f4f1;
    }

    &:focus {
      box-shadow: none;
      outline: 2px solid #70c8be !important;
    }
  }
</style>
