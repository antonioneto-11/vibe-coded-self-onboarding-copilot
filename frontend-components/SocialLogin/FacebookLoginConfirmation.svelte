<script lang="ts">
  import {onMount} from 'svelte';

  import CatalystApp from 'Catalyst/components/CatalystApp/CatalystApp.svelte';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import FacebookIcon from './icons/FacebookIcon.svelte';
  import type {CssColor} from 'Catalyst/utility/theme';

  export let hostURL: string;
  export let isEmbedded: boolean;
  export let omniauthOrigin: string;
  export let brandColor: string = null;
  export let experimentUniqueId: string = '';

  let formRef = null;

  $: brandColors = brandColor
    ? [
        {
          key: 'brand-color',
          value: brandColor as CssColor,
        },
      ]
    : [];

  const onSubmit = (event: Event) => {
    event.preventDefault();
    window.open('about:blank', 'login', 'width=500,height=600');
    formRef.setAttribute('target', 'login');
    formRef.submit();
  };

  onMount(() => {
    const broadcastChannel = new BroadcastChannel(
      'social_login_popup_response'
    );

    broadcastChannel.onmessage = event => {
      if (window.opener) {
        window.opener.postMessage(
          {
            type: event.data.type,
            status: event.data.status,
            body: event.data.body,
          },
          event.data.omniauthOrigin
        );
      }
      window.close();
    };

    return () => {
      broadcastChannel.close();
    };
  });
</script>

<CatalystApp {brandColors}>
  <form
    class="d-flex flex-column justify-content-center items-center h-[100vh] gap-4 px-4"
    bind:this={formRef}
    action={`${hostURL}/users/auth/facebook?popup=true&embedded=${isEmbedded}&omniauthOrigin=${encodeURIComponent(
      omniauthOrigin
    )}&experimentUniqueId=${experimentUniqueId}`}
    method="post"
    on:submit={event => onSubmit(event)}
  >
    <span
      class="text-[#344054] text-lg/[1.25rem] text-center"
      data-testid="welcome-message"
    >
      You will be redirected to Facebook to confirm your login.
    </span>
    <Button style="tonal" type="submit" size="lg" class="w-full">
      <span>Confirm redirect to</span>
      <svelte:component this={FacebookIcon} />
    </Button>
    <Button
      style="outlined"
      type="button"
      size="lg"
      class="w-full"
      on:click={() => window.close()}
    >
      <span>Cancel</span>
    </Button>
  </form>
</CatalystApp>
