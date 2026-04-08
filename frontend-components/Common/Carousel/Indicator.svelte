<script lang="ts">
  import {type CarouselItem} from 'Types/common/carouselType';
  export let items: CarouselItem[] = [];
  export let currentIndex: number = 0;
</script>

<div class="carousel-indicator" data-testid="carousel-indicator">
  {#each items as item, index}
    <div
      class="indicator-dot {index === currentIndex ? 'active' : ''}"
      style="width: calc(88% / {items.length});"
      data-testid="carousel-indicator-{item.id}"
    />
  {/each}
</div>

<style lang="scss">
  .carousel-indicator {
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    top: 0;
    width: 100%;
    height: 0.125rem;
    margin-top: 1rem;
    overflow: hidden;
    gap: 0.25rem;
  }

  .indicator-dot {
    height: 95%;
    background-color: #d0d5dd;
    transition: background-color 0.3s ease-in-out;
  }

  .indicator-dot.active {
    background-color: #98a2b3;
  }
</style>
