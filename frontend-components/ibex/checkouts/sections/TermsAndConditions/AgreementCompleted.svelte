<script lang="ts">
  import SlideWrapper from 'Components/Common/Transitions/SlideWrapper.svelte';
</script>

<SlideWrapper>
  <div class="signed-agreement-container" data-testId="close-container">
    <span class="container-text">Agreement</span>
    <div class="complete-badge">Completed</div>
  </div>
</SlideWrapper>

<style lang="postcss">
  .signed-agreement-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 1.5rem;
    padding-bottom: 1.5rem;

    & .container-text {
      font-weight: 500;
      font-size: 0.875rem;
      line-height: 1.25rem;
      color: #667085;
    }

    & .complete-badge {
      display: flex;
      flex-direction: row;
      justify-content: center;
      align-items: center;
      padding: 0.125rem 0.5rem;
      background: #ecfdf3;
      border-radius: 0.25rem;
      font-weight: 500;
      font-size: 0.75rem;
      line-height: 1.125rem;
      text-align: center;
      color: #027a48;
    }
  }
</style>
