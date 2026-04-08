<script lang="ts">
  import {onMount} from 'svelte';
  import Indicator from 'Components/Common/Carousel/Indicator.svelte';
  import {type CarouselItem} from 'Types/common/carouselType';

  export let items: CarouselItem[] = [];
  export let itemWidth: number = 510;
  export let visibleItems: number = 1;

  let currentIndex: number = 0;
  const maxIndex: number = items.length - visibleItems;

  let leftArrowDisabled: boolean = true;
  let rightArrowDisabled: boolean = items.length <= visibleItems;
  let trackContainer: HTMLDivElement;

  const updateArrows = (): void => {
    leftArrowDisabled = currentIndex === 0;
    rightArrowDisabled = currentIndex >= maxIndex;
  };

  const moveCarousel = (direction: 'left' | 'right'): void => {
    if (direction === 'right' && currentIndex < maxIndex) {
      currentIndex++;
    } else if (direction === 'left' && currentIndex > 0) {
      currentIndex--;
    }
    updateArrows();
  };

  onMount(() => {
    updateArrows();
  });
</script>

<slot name="carousel-indicator">
  <Indicator {items} {currentIndex} />
</slot>

<div class="carousel-box" data-testid="carousel-box">
  <button
    class="carousel-arrow left-arrow"
    on:click={() => moveCarousel('left')}
    disabled={leftArrowDisabled}
    aria-label="Previous"
    data-testid="carousel-left-arrow"
  >
    &larr;
  </button>

  <div
    class="carousel-track-container"
    bind:this={trackContainer}
    data-testid="carousel-track-container"
  >
    <div
      class="carousel-track"
      style="transform: translateX(-{currentIndex *
        itemWidth}px); transition: transform 0.3s ease-in-out;"
    >
      <slot name="cards-container">
        {#each items as item}
          <div
            class="carousel-single-item"
            data-testid="carousel-single-item-{item.id}"
          >
            <img src={item.image} alt={item.title} />
            <p class="title" data-testid="carousel-single-title-{item.id}">
              {item.title}
            </p>
            <p
              class="subtitle"
              data-testid="carousel-single-subtitle-{item.id}"
            >
              {item.subtitle}
            </p>
          </div>
        {/each}
      </slot>
    </div>
  </div>

  <button
    class="carousel-arrow right-arrow"
    on:click={() => moveCarousel('right')}
    disabled={rightArrowDisabled}
    aria-label="Next"
    data-testid="carousel-right-arrow"
  >
    &rarr;
  </button>
</div>

<style lang="scss">
  .carousel-box {
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    width: 52rem;
    margin: 0 auto;
    overflow: hidden;
    padding: 1rem 2rem 2rem 2rem;
    left: -5rem;
  }

  .carousel-arrow {
    background-color: #eaf5f4;
    color: #257a73;
    border: none;
    padding: 0.625rem;
    cursor: pointer;
    border-radius: 50%;
    font-size: 18px;
    width: 2.5rem;
    height: 2.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background-color 0.3s;
  }

  .carousel-arrow:disabled {
    background-color: #fafcfc;
    color: #abd6d3;
    cursor: not-allowed;
  }

  .carousel-track-container {
    overflow: hidden;
    width: 41rem;
    margin: 0 0.5rem 0 2rem;
  }

  .carousel-track {
    display: flex;
  }

  .carousel-single-item {
    flex: 0 0 31.25rem;
    margin-right: 0.625rem;
    background-color: #f0f0f0;
    text-align: left;
    padding: 1rem;
    border: 1px solid #ccc;
    border-radius: 0.75rem;
    box-sizing: border-box;
    min-height: 29rem;
    border-radius: 0.5rem;
    border: 1px solid #f2f4f7;
    background: #fff;
    box-shadow:
      0px 4px 8px -2px rgba(16, 24, 40, 0.1),
      0px 2px 4px -2px rgba(16, 24, 40, 0.06);
    margin: 0.5rem;
  }

  .carousel-single-item img {
    width: 100%;
    height: auto;
    border-radius: 0.25rem;
  }

  .carousel-single-item .title {
    margin-top: 1rem;
    margin-bottom: 0.5rem;
    font-size: 1rem;
    color: #1d2939;
    font-size: 1.125rem;
    font-weight: 500;
    line-height: 1.75rem;
  }

  .carousel-single-item .subtitle {
    color: #344054;
    font-size: 0.875rem;
    font-weight: 400;
    line-height: 1.25rem;
  }

  @media (max-width: 800px) {
    .carousel-box {
      width: 100%;
    }

    .carousel-track-container {
      width: 100%;
    }

    .carousel-single-item {
      flex: 0 0 9.5rem;
      margin-right: 1rem;
    }

    .carousel-arrow {
      padding: 0.5rem;
      width: 2rem;
      height: 2rem;
      font-size: 1rem;
    }
  }
</style>
