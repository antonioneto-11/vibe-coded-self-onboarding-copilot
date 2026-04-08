<script lang="ts">
  import EmailIcon from 'Components/Common/icons/MailIcon.svelte';
  import {fly} from 'svelte/transition';
</script>

<div
  class="size-container box-container"
  in:fly={{x: 300, duration: 150}}
  data-testid="reservation-complete-container"
>
  <div
    class="complete-button-div box-container size-container default-font"
    data-testid="complete-button-div"
  >
    Nice! Your reservation is complete.
  </div>
  <div
    class="next-steps-container box-container size-container"
    data-testid="whats-next-box"
  >
    <EmailIcon height="40" width="40" fill="var(--key-colors-brand-color)" />
    <div class="box-container">
      <div class="next-title default-font" data-testid="whats-next-title">
        What happens next?
      </div>
      <div class="next-subtitle" data-testid="whats-next-subtitle">
        You'll be the first to know if an offering is launched. We'll keep you
        updated by email.
      </div>
    </div>
  </div>
</div>

<style lang="scss">
  .size-container {
    max-width: 30rem;
    width: 100%;
  }

  .default-font {
    font-size: 1.5rem;
    font-weight: 500;
    line-height: 1.875rem;
  }

  .box-container {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 1.5rem;
  }

  .complete-button-div {
    border-radius: 1rem;
    background: var(--dm-primary-color, var(--key-colors-brand-color));
    padding: 1.5rem;
    color: var(--dm-text-cta-color, #fff);
  }

  .next-steps-container {
    border-radius: 1rem;
    border:
      1px solid,
      #e7e5e4;
    background: #fff;
    padding: 2rem;
    width: 100%;
  }

  .next-title {
    color: #101828;
  }

  .next-subtitle {
    color: #667085;
    text-align: center;
    font-size: 1.25rem;
    font-weight: 400;
    line-height: 1.875rem;
  }
</style>
