<script lang="ts">
  import {onMount} from 'svelte';
  import {slide} from 'svelte/transition';
  import {sineInOut} from 'svelte/easing';
  import AuthenticationMethod from 'Components/session/MFA/AuthenticationMethod.svelte';
  import DisableMfaModal from 'Components/session/MFA/DisableMfaModal.svelte';
  import Button from 'Components/Common/Form/Button.svelte';
  import MethodInfo from 'Components/session/MFA/MethodInfo.svelte';
  import {currentUser} from 'Store/engage/issuer/CompanyStore';
  import {
    enabledChannel,
    getTwoFactorChannels,
    authChannelsStore,
  } from 'Store/session/MFA/authenticationStore';

  export let twoFactorEnabled: boolean = false;

  let showAuthMethods: boolean = false;
  let buttonText: string = 'Enable';

  const onHandleShowMethods = (): void => {
    showAuthMethods = !showAuthMethods;
  };

  $: isVerified = $enabledChannel.totp || $enabledChannel.sms;
  $: buttonText = showAuthMethods ? 'Disable' : 'Enable';
  $: twoFactorEnabled = showAuthMethods;

  onMount(async () => {
    await getTwoFactorChannels($currentUser.id);
  });
</script>

<div class="authentication-container" data-testid="two-factor-auth-container">
  <div class="authentication" class:auth-enabled={twoFactorEnabled}>
    <div class="continaer-info">
      <h6 class="container-title">Two factor authentication</h6>
      <p class="description">
        Double your account security: Enable two-step authentication.
      </p>
    </div>
    {#if isVerified}
      <DisableMfaModal bind:showAuthMethods />
    {:else}
      <Button
        id="two-factor-auth"
        class="two-factor-auth-button"
        roundedStyle
        on:click={() => onHandleShowMethods()}>{buttonText}</Button
      >
    {/if}
  </div>
  {#if showAuthMethods || isVerified}
    <div
      class="auth-methods"
      transition:slide={{duration: 250, easing: sineInOut}}
    >
      {#each $authChannelsStore as authChannel}
        <AuthenticationMethod
          name={authChannel.resources.disableTitle}
          isEnabled={authChannel.verified}
          isPreferred={authChannel.isPreferred}
        >
          <div slot="method-info">
            <span class="description">{authChannel.resources.enableTitle}</span>
            <MethodInfo
              title={authChannel.label}
              description={authChannel.description}
              channel={authChannel.channel}
            >
              <div slot="icon">
                <svelte:component this={authChannel.resources.icon} />
              </div>
            </MethodInfo>
          </div>
          <div slot="action-modal">
            <svelte:component this={authChannel.resources.setupAction} />
          </div>
        </AuthenticationMethod>
      {/each}
    </div>
  {/if}
</div>

<style lang="scss">
  .authentication-container {
    padding: 1.438rem;
    border: 1px solid #eaecf0;
    border-radius: 1rem;
    margin-top: 1rem;
    margin-bottom: 2.5rem;

    & :global(.subtitle) {
      color: #667085;
      font-size: 0.875rem;
      font-style: normal;
      font-weight: 400;
      line-height: 1.25rem;
      word-wrap: break-word;
      padding-bottom: 0.5rem;
      padding-top: 0.5rem;
      display: inline-block;
    }

    & :global(.form-label) {
      color: #344054;
      font-size: 14px;
      font-weight: 500;
      line-height: 20px;
      margin-bottom: 6px;
    }
  }

  .authentication {
    display: flex;
    align-items: center;
    justify-content: space-between;

    &.auth-enabled {
      & :global(.two-factor-auth-button) {
        border: 1px solid #eaf5f4;
        background-color: #eaf5f4;

        &:hover {
          background-color: #eaf5f4;
          color: #257a73;
        }
      }
    }
  }

  .container-title {
    font-family: 'Avenir Next';
    color: #101828;
    font-weight: 600;
    font-size: 18px;
    line-height: 28px;
  }

  .description {
    color: #475467;
    font-family: 'Avenir Next';
    font-size: 14px;
    line-height: 20px;
  }

  .auth-methods {
    margin-top: 24px;
  }
</style>
