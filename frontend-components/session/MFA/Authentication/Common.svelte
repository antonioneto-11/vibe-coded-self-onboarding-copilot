<script lang="ts">
  import DMLogoLight from 'Components/Common/icons/DMLogoLight.svelte';
  import VerificationCodeInput from 'Components/session/MFA/VerificationCodeInput.svelte';
  import Checkbox from 'Components/Common/Form/Checkbox.svelte';

  export let name: string = '';
  export let isValid: boolean = false;
  export let rememberDevice: boolean = false;
</script>

<div class="method-component" data-testId={`${name}-component`}>
  <div
    class="component-header design-system-font"
    data-testId="component-header"
  >
    <div class="logo">
      <DMLogoLight />
    </div>

    <p class="subtitle">
      To help keep your account safe. DealMaker wants to make sure it's really
      you trying to login
    </p>
  </div>

  <div class="component-body design-system-font" data-testId="component-body">
    <slot name="body-message" />

    <VerificationCodeInput bind:isValid />

    <slot class="span-button" name="resend-code" />

    <div class="remember-devise-container" data-testId="remember-device">
      <Checkbox
        name="rememberDevice"
        label="Remember this device"
        bind:isChecked={rememberDevice}
      />
    </div>
  </div>
</div>

<style lang="scss">
  .method-component {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .component-header {
    display: contents;
  }

  .logo {
    width: 12.44rem;
  }

  .subtitle {
    color: #475467;
    text-align: center;
    padding-top: 0.5rem;
    max-width: 20.625rem;
  }

  .component-body {
    color: #344054;
    padding-top: 1rem;
    & :global(.input-container) {
      margin-bottom: 0 !important;
    }
  }

  .remember-devise-container {
    padding-top: 1.5rem;
  }
</style>
