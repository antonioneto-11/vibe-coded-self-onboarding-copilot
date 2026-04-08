<script lang="ts">
  export let instructions: string = '';
</script>

<span class="tooltip-content" data-testid="upload-tooltip">
  <span>{@html instructions}</span>
</span>

<style lang="postcss">
  .tooltip-content {
    & a:link {
      color: #fff;
      text-decoration: underline;
      font-weight: normal;
    }
    & a:visited {
      color: #fff;
    }
    & ul {
      padding: 0 1rem;
    }
  }
</style>
