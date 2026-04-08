<script lang="ts">
  import {accessibilityClick} from 'Utility/element/accessibilityClick';
  import ArrowDown from 'Components/Common/icons/ArrowDown.svelte';
  import CheckCircle from 'Components/Common/icons/CheckCircle.svelte';
  import ReservationAmountSection from 'Components/Ttw/Reservation/ReservationAmount/ReservationAmountSection.svelte';
  import Profile from 'Components/Ttw/Reservation/ReservationProfileStep/Profile.svelte';
  import {createEventDispatcher} from 'svelte';
  import {openedSection} from 'Store/ttwStore';

  export let id: number = 0;
  export let name: string = '';
  export let title: string = '';
  export let isCompleted: boolean = false;

  const dispatch = createEventDispatcher();

  const componentsMap = {
    'reservation-amount': ReservationAmountSection,
    'contact-information': Profile,
  };

  const handleClick = () => {
    dispatch('open', name);
  };
</script>

<div class="section-item py-2">
  <div
    class="section-title d-flex align-items-center p-0"
    use:accessibilityClick={handleClick}
    data-testid="section-{name}"
  >
    {#if isCompleted}
      <div class="mr-2 d-flex align-items-center">
        <CheckCircle />
      </div>
    {/if}
    <p class="m-0" data-testid="title-{name}">{id + 1}. {title}</p>
    <div class="last-item" class:open={$openedSection === name}>
      <ArrowDown />
    </div>
  </div>

  <div class="component-container">
    <svelte:component
      this={componentsMap[name]}
      isOpened={$openedSection === name}
    />
  </div>
</div>

<style lang="scss">
  .section-item {
    scroll-margin: 5rem;
  }

  .section-title {
    font-size: 1.125rem;
    color: #101828;
    font-weight: 400;
    cursor: pointer;

    & .last-item {
      margin-left: auto;

      & :global(svg) {
        transition-duration: 0.25s;
        transition-property: transform;
      }
    }

    .last-item.open :global(svg) {
      transform: rotate(180deg);
    }
  }
</style>
