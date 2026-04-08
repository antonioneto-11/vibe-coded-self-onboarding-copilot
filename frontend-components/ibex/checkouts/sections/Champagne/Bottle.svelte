<script lang="ts">
  import {Confetti} from 'svelte-confetti';
  import ChampagneBottleGif from '../../../../../../assets/images/champagne-bottle.gif';

  export let loop = false;
  export let render = true;
</script>

<div class="animation-container" data-testid="animationContainer">
  {#if render}
    <Confetti
      amount="75"
      cone
      delay={[500, 550]}
      duration="3000"
      fallDistance="150px"
      infinite={loop}
      x={[-1.5, 0.75]}
      y={[0, 1]}
    />
  {/if}
  <img
    src={ChampagneBottleGif}
    alt=""
    class="animation"
    data-testid="animation"
  />
</div>

<style lang="postcss">
  .animation-container {
    margin: 0 auto 3.75rem; /* 0 auto 60px */
    width: 13.5rem; /* 216px */
    height: 13.5rem; /* 216px */
  }

  .animation {
    width: 100%;
    height: 100%;
  }
</style>
