<script lang="ts">
  import RocketIcon from './RocketIcon.svelte';
  import {launchChecklistStore} from '../launchChecklistStore';
  import {isLaunchDealModalOpen} from 'Components/Common/SideNavigationMenu/LaunchDeal/launchDealStore';

  const handleOpenLaunchDealModal = async () => {
    isLaunchDealModalOpen.set(true);
  };

  $: isActive = $launchChecklistStore
    .map(({progress}) => progress)
    .flat()
    .every(({isComplete}) => isComplete);
</script>

<button
  class="outer-container"
  class:is-active={isActive}
  disabled={!isActive}
  data-testid="rocket-button"
  on:click={handleOpenLaunchDealModal}
>
  <RocketIcon />
  <span>Ready to launch</span>
</button>

<style lang="scss">
  .outer-container {
    align-items: center;
    background: none;
    border: 2px solid transparent;
    color: #d9d9d9;
    display: flex;
    font-family: Inter, sans-serif;
    font-size: 0.875rem;
    font-weight: 600;
    gap: 0.5rem;
    outline: 0;
    padding: 0.75rem 1rem;
    position: relative;
    width: 100%;

    &.is-active {
      color: #1e9a90;
    }
  }
</style>
