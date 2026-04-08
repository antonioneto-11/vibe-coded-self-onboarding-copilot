<div class="btn-group">
  <slot name="main-button">Main Button</slot>
  <button
    type="button"
    class="btn btn-primary btn-default dropdown-secondary-area"
    data-toggle="dropdown"
    data-testid="dropdown-toggle"
  >
    <span class="caret" />
  </button>
  <ul class="dropdown-menu" role="menu">
    <slot name="secondary-buttons"><li>Secondary Buttons</li></slot>
  </ul>
</div>

<style lang="postcss">
  .dropdown-secondary-area::after {
    border-style: solid;
    border-width: 0.175em 0.175em 0 0;
    content: '';
    display: inline-block;
    height: 0.65em;
    left: em;
    position: relative;
    top: 0.25rem;
    transform: rotate(135deg);
    vertical-align: top;
    width: 0.5rem;
    left: 0.1rem;
    height: 0.5rem;
  }
  .dropdown-secondary-area {
    border-top-right-radius: 0.25rem !important;
    border-bottom-right-radius: 0.25rem !important;
  }
</style>
