<div class="outer-circle" data-testid="icon-with-circles">
  <div class="inner-circle">
    <slot />
  </div>
</div>

<style lang="scss">
  .outer-circle {
    width: 3.5rem;
    height: 3.5rem;
    border-radius: 50%;
    background-color: #ecfdf3;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-bottom: 1.25rem;
  }

  .inner-circle {
    width: 2.5rem;
    height: 2.5rem;
    border-radius: 50%;
    background-color: #d1fadf;
    display: flex;
    justify-content: center;
    align-items: center;
  }
</style>
