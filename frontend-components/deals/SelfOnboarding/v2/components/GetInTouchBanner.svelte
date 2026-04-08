<script lang="ts">
  import InfoCircle from 'Components/Common/icons/InfoCircle.svelte';
  import RightArrow from 'Components/Common/icons/RightArrow.svelte';
  import GetInTouchModal from 'Components/Common/GetInTouchModal.svelte';

  let isModalOpen = false;
</script>

<div
  class="outer-container"
  data-testid="get-in-touch-banner"
  on:click={() => (isModalOpen = true)}
  on:keydown={() => (isModalOpen = true)}
  role="button"
  tabindex="0"
>
  <InfoCircle />
  <div class="banner-text">
    <div>Need assistance?</div>
    <div class="message">
      If you have questions about setting up your offering, feel free to reach
      out to us by clicking below
    </div>
    <div class="get-in-touch-container">
      <div class="get-in-touch-text">Get in touch</div>
      <RightArrow />
    </div>
  </div>
</div>
<GetInTouchModal isOpen={isModalOpen} on:close={() => (isModalOpen = false)} />

<style>
  .outer-container {
    padding: 1rem;
    margin: 0rem 2rem 3rem;
    display: flex;
    border-radius: 0.25rem;
    border: 1px solid #abd6d3;
    background: #fafcfc;
    color: #257a73;
    font-size: 0.875rem;
    font-weight: 500;
    cursor: pointer;
  }

  .banner-text {
    margin-left: 0.75rem;
  }

  .message {
    color: #2e9990;
    font-weight: 400;
    margin-bottom: 0.75rem;
  }

  .get-in-touch-container {
    display: flex;
    align-items: center;
  }

  .get-in-touch-text {
    margin-right: 0.5rem;
  }
</style>
