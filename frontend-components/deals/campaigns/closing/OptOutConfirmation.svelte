<script lang="ts">
  import Button from 'Components/shared/Button/Button.svelte';

  export let companyName: string = '';
  export let buttonUrl: string = '';
  export let buttonColor: string = '#29a39b';

  let disabled: boolean = false;

  const handleOptOut = async () => {
    disabled = true;
    window.location.href = buttonUrl;
  };
</script>

<h2>
  Cancelling your investment in {companyName}?
</h2>
<div class="content">
  <p>
    You have requested to cancel your investment in {companyName}. If you
    followed the link in error, you may exit this page and remain in the
    offering.
  </p>
  <p>To cancel your investment, click on the link below.</p>
  <div class="button">
    <Button
      style="background-color: {buttonColor}; border-color: {buttonColor}"
      {disabled}
      on:click={handleOptOut}>Cancel my investment</Button
    >
  </div>
</div>

<style lang="postcss">
  h2 {
    margin-top: 2.5rem;
    text-align: center;
  }

  .content {
    max-width: 500px;
    margin: 0 auto;
  }

  p {
    margin-top: 1rem;
  }

  .button {
    margin-top: 1.5rem;
    text-align: center;
  }
</style>
