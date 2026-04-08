<script lang="ts">
  import {slide, fade} from 'svelte/transition';
  import {sineInOut} from 'svelte/easing';
</script>

<div transition:fade={{duration: 150, easing: sineInOut}}>
  <div transition:slide={{duration: 150, easing: sineInOut}}>
    <slot />
  </div>
</div>
