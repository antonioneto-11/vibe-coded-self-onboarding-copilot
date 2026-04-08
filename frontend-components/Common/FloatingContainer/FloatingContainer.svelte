<script lang="ts">
</script>

<div class="floating-container">
  <slot />
</div>

<style lang="scss">
  .floating-container {
    position: fixed;
    bottom: 1rem;

    display: flex;
    justify-content: center;
    width: 100%;
    z-index: 1000;
  }
</style>
