<script lang="ts">
  import ShieldTick from 'Components/Common/icons/ShieldTick.svelte';
</script>

<div class="tin-text" data-testid="container-tin-text">
  <div>
    <ShieldTick />
  </div>
  <div data-testid="tin-text">
    All information is privately sent and stored using highly secure methods
    (AES-256 encryption) and will be used for documentation completion and
    identity verification.
  </div>
</div>

<style lang="postcss">
  .tin-text {
    display: flex;
    flex-direction: row;
    align-items: center;
    margin: 1rem;
    justify-content: center;
    opacity: 0.9;

    & > div:first-child {
      margin-right: 0.75rem;
    }
    & > div:last-child {
      font-size: 0.96rem;
      color: #667085;
      font-weight: 400;
    }
  }
</style>
