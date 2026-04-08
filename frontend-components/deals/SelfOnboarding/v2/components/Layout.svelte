<script lang="ts">
  import {newStyleStore} from 'Store/newStyleStore';
</script>

<main
  class="outer-container"
  style={$newStyleStore ? 'width: 100%' : 'width: 70.5rem'}
>
  <slot />
</main>

<style>
  .outer-container {
    margin: 0 auto;
  }
</style>
