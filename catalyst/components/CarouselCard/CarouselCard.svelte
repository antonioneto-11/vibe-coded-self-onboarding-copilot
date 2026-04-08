<script lang="ts">
  import {getContext, onMount, onDestroy, createEventDispatcher} from 'svelte';
  import {cn} from 'Catalyst/cn';
  import {type CarouselCardProps, carouselCardTvProps} from '.';
  import type {CarouselContext} from '../Carousel';

  const carouselContext = getContext<CarouselContext>('carouselContext');
  let cardId: number = -1;
  let selected: boolean = false;
  let cardRef: HTMLDivElement | null = null;

  export let highlightCard: CarouselCardProps['highlightCard'] = false;

  $: carouselStore = carouselContext?.store;
  $: satisfiedIndexStore = carouselContext?.satisfiedIndexStore;

  $: currentIndex =
    carouselStore && cardId >= 0
      ? ($carouselStore.cardRegistry.get(cardId) ?? -1)
      : -1;

  $: satisfiedIndex = satisfiedIndexStore ? $satisfiedIndexStore : undefined;
  $: isSatisfied =
    satisfiedIndex !== undefined && currentIndex === satisfiedIndex;

  $: cardTvSlots = carouselCardTvProps({
    selected,
    highlightCard,
    satisfiedIndex: isSatisfied,
  });

  $: if (carouselStore && currentIndex >= 0) {
    selected = $carouselStore.selectedIndex === currentIndex;
  }

  onMount(() => {
    if (carouselContext?.registerCard) {
      const registration = carouselContext.registerCard();
      cardId = registration.cardId;
    } else {
      throw new Error(
        'CarouselCard must be rendered within a Carousel component'
      );
    }
  });

  onDestroy(() => {
    if (carouselContext?.unregisterCard && cardId >= 0) {
      carouselContext.unregisterCard(cardId);
    }
  });

  $: tabIndex = selected ? 0 : -1;

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowRight') {
      carouselContext.scrollNext();
      const nextCard = cardRef?.nextElementSibling as HTMLElement;
      if (nextCard && nextCard.getAttribute('role') === 'radio') {
        nextCard.focus({preventScroll: true});
      }
    } else if (event.key === 'ArrowLeft') {
      carouselContext.scrollPrev();
      const prevCard = cardRef?.previousElementSibling as HTMLElement;
      if (prevCard && prevCard.getAttribute('role') === 'radio') {
        prevCard.focus({preventScroll: true});
      }
    }
  };
  const dispatch = createEventDispatcher<{click: number}>();

  const handleClick = () => {
    dispatch('click', currentIndex);
  };
</script>

<div
  {...$$restProps}
  class={cn(cardTvSlots.base(), $$restProps.class)}
  tabindex={tabIndex}
  role="radio"
  aria-checked={selected}
  on:keydown={handleKeyDown}
  on:click={handleClick}
  bind:this={cardRef}
>
  <slot />
</div>
