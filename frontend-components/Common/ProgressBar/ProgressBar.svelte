<script lang="ts">
  export let progress: number = 0;
  export let maxValue: number = 100;
</script>

<progress value={progress} max={maxValue} data-testid="progress-bar" />

<style lang="postcss">
  progress {
    height: 0.5rem;
    border-radius: 0.5rem;
    bottom: 20%;
    display: block;
    width: 100%;
    margin: 0.625rem 0;

    &::-webkit-progress-value {
      background-color: #2e9990;
      border-radius: 0.5rem;
    }

    &::-webkit-progress-bar {
      background-color: #eaecf0;
      border-radius: 0.5rem;
    }
  }
</style>
