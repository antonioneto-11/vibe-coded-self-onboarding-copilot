<script lang="ts">
  import RecaptchaV3 from 'Components/Common/RecaptchaV3.svelte';
  import {fetchSiteKey, recaptcha, apiUrl} from 'Store/InvestorFlowStore';

  export let recaptchaBox: HTMLElement;
  export let recaptchaInstance: RecaptchaV3;
</script>

<div data-testId="recaptcha-wrapper" class="recaptcha-wrapper">
  {#await fetchSiteKey() then}
    {#if $recaptcha?.render}
      <RecaptchaV3
        bind:this={recaptchaInstance}
        bind:recaptchaV2Box={recaptchaBox}
        baseUrl={$apiUrl}
        recaptchaSiteKey={$recaptcha?.sitekey}
        invisibleRecaptchaSiteKey={$recaptcha?.sitekey_v3}
      />
    {/if}
  {/await}
</div>

<style lang="scss">
  .recaptcha-wrapper {
    width: fit-content;
    margin: 0 auto 0.625rem auto;
  }
</style>
