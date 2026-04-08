<script lang="ts">
  import Button from 'Catalyst/components/Button/Button.svelte';
  import {createEventDispatcher, onMount, tick} from 'svelte';
  import CatalystApp from 'Catalyst/components/CatalystApp/CatalystApp.svelte';
  import type {ButtonProps} from 'Catalyst/components/Button';
  import GoogleIcon from './icons/GoogleIcon.svelte';
  import authManager from 'Utility/authManager';
  import {personalInfo} from 'Store/InvestorFlowStore';

  export let hostURL: string = window.location.origin;
  export let isEmbedded: boolean = false;
  export let experimentUniqueId: string = '';
  export let buttonSize: ButtonProps['size'] = 'lg';

  const dispatch = createEventDispatcher();

  const tokenHandler = async (event: MessageEvent) => {
    if (
      event?.data?.type === 'social_login_popup_response' &&
      event?.data?.body
    ) {
      personalInfo.update(prev => ({
        ...prev,
        email: event.data.body.email || '',
        email_confirmation: event.data.body.email || '',
        name: event.data.body.first_name + ' ' + event.data.body.last_name,
        first_name: event.data.body.first_name || '',
        last_name: event.data.body.last_name || '',
      }));
      if (event.data.body.access_token) {
        authManager.bindAccessToken(event.data.body.access_token);
      }

      // Wait for store to update so that hasValidNameFields is reevaluated after store changes on PersonalInfo.svelte
      await tick();
      dispatch('submit');
    }
  };

  const authProviders = [
    {
      icon: GoogleIcon,
      provider: 'google',
      authUrl: `${hostURL}/users/auth/google_oauth2?popup=true&embedded=${isEmbedded}&experimentUniqueId=${experimentUniqueId}`,
    },
  ];

  const formRefs: Record<string, HTMLFormElement> = {};

  const onSubmit = (provider: string) => {
    window.open('about:blank', 'login', 'width=500,height=600');
    formRefs[provider].setAttribute('target', 'login');
    formRefs[provider].submit();
  };

  onMount(() => {
    window.addEventListener('message', tokenHandler, false);
    return () => {
      window.removeEventListener('message', tokenHandler, false);
    };
  });
</script>

<CatalystApp>
  <div class="flex flex-col gap-5">
    {#each authProviders as provider}
      <form
        class="w-full flex flex-col m-0"
        bind:this={formRefs[provider.provider]}
        action={provider.authUrl}
        method="post"
        on:submit|preventDefault={() => onSubmit(provider.provider)}
      >
        <Button style="tonal" type="submit" size={buttonSize} on:click>
          <span>Continue with</span>
          <svelte:component this={provider.icon} />
        </Button>
      </form>
    {/each}
  </div>
</CatalystApp>
