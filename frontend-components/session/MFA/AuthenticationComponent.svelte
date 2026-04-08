<script lang="ts">
  import LocalAlert from 'Components/Common/LocalAlert.svelte';
  import Spinner from 'Components/Common/Spinner.svelte';
  import VerificationComponent from 'Components/session/MFA/Authentication/VerificationComponent.svelte';
  import {getVerificationResources} from 'Store/session/MFA/verificationStore';
</script>

<div class="wrapper" data-testid="authentication-component">
  {#await getVerificationResources()}
    <div class="loading" data-testid="iframe-loading">
      <Spinner />
    </div>
  {:then}
    <div class="component-wrapper">
      <div class="alert-container">
        <LocalAlert />
      </div>

      <VerificationComponent />
    </div>
  {/await}
</div>

<style lang="scss">
  .wrapper {
    display: flex;
    justify-content: center;
    padding-top: 2rem;
  }

  .component-wrapper {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
</style>
