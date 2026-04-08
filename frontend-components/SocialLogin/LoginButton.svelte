<script lang="ts">
  import {getElementById} from 'Utility/document';

  export let icon: string;
  export let provider: string;
  export let classButton: string;

  const submitForm = () => {
    const socialLoginForm = getElementById(
      `${provider}_sign_in`
    ) as HTMLFormElement;
    if (!socialLoginForm) return;

    const actionForm = socialLoginForm.getAttribute('action');
    const queryUrl = new URL(window.location.href);
    const companyNameParam = queryUrl.searchParams.get('companyName');

    if (companyNameParam) {
      socialLoginForm.setAttribute(
        'action',
        `${actionForm}&companyName=${companyNameParam}`
      );
    }

    socialLoginForm.submit();
  };
</script>

<div
  class="social-login-button {classButton}"
  data-testid="social-login-button"
  on:click={() => submitForm()}
  on:keydown={event => {
    if (event.key === 'Enter') submitForm();
  }}
  role="button"
  tabindex="0"
>
  <i class={icon} data-testid="social-login-icon" />
</div>

<style lang="scss">
  .social-login-button {
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }
</style>
