<script lang="ts">
  import {onMount} from 'svelte';

  type ResponseBody = {
    email: string;
    first_name: string;
    last_name: string;
    access_token?: {
      access_token: string;
      token_type: string;
      expires_in: number;
      created_at: number;
      refresh_token: string;
      scopes: string[];
      owner_id: number;
    };
  };

  export let responseStatus: string;
  export let responseBody: ResponseBody;
  export let omniauthOrigin: string;
  export let experimentUniqueId: string = '';

  onMount(() => {
    const broadcastChannel = new BroadcastChannel(
      'social_login_popup_response'
    );

    broadcastChannel.postMessage({
      type: 'social_login_popup_response',
      status: responseStatus,
      body: responseBody,
      omniauthOrigin: omniauthOrigin,
      experimentUniqueId: experimentUniqueId,
    });

    if (window.opener) {
      window.opener.postMessage(
        {
          type: 'social_login_popup_response',
          status: responseStatus,
          body: responseBody,
        },
        omniauthOrigin
      );
    }

    broadcastChannel.close();
    window.close();
  });
</script>
