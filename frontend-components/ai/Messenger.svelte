<script lang="ts">
  import type {
    MessagesResponse,
    MessengerBubble,
    MessengerElement,
    MessengerContext,
  } from 'Types/ai/messenger';
  import {MessageType} from 'Types/ai/messenger';
  import {ApiTarget} from 'Types/api';
  import api from 'Utility/api';
  import authManager from 'Utility/authManager';

  export let context: MessengerContext;
  export let agentId: string;
  export let agentLocation: string;
  export let agentProjectId: string;
  export let agentTitle: string;

  let messengerElement: MessengerElement;
  let messengerBubble: MessengerBubble;

  let hasMessage = false;
  let isOpen = false;

  const newSession = !sessionStorage.getItem('df-messenger-sessionID');

  const chatOpenChanged = (event: CustomEvent<{isOpen: boolean}>): void => {
    isOpen = event.detail.isOpen;

    if (isOpen) hasMessage = false;
  };

  const getQueryString = (context: MessengerContext): string => {
    const sessionId = sessionStorage.getItem('df-messenger-sessionID');

    const params = new URLSearchParams({
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ...(context as any),
      session_id: sessionId,
    });

    return params.toString();
  };

  const updateMessengerToken = async () => {
    if (!messengerElement) return;
    const freshToken = (await authManager.getAccessToken()).access_token;
    messengerElement.setQueryParameters({
      parameters: {
        ...context,
        access_token: freshToken,
      },
    });
  };

  const messengerLoaded = async () => {
    if (!messengerElement) return;

    // Set initial token
    await updateMessengerToken();

    // Update token before each request to ensure it's always fresh
    messengerElement.addEventListener('df-request-sent', async () => {
      await updateMessengerToken();
    });

    const queryString = getQueryString(context);

    if (newSession) await messengerElement.sendRequest('event', 'dm.welcome');

    api
      .getJson<MessagesResponse>(
        ApiTarget.Internal,
        `ai/messenger/messages?${queryString}`
      )
      .then(body => {
        body.messages.forEach(message => {
          if (message.type === MessageType.TEXT)
            messengerElement.renderCustomText(message.text, true);
          else if (message.type === MessageType.OPEN_CHAT) {
            messengerBubble.openChat();
          } else messengerElement.renderCustomCard([message]);
        });

        hasMessage = body.messages.length > 0 && !isOpen;
      })
      .catch(err => {
        console.error(err);
      });
  };
</script>

<svelte:head>
  <script
    src="https://www.gstatic.com/dialogflow-console/fast/df-messenger/prod/v1/df-messenger.js"
  >
  </script>
</svelte:head>

<df-messenger
  bind:this={messengerElement}
  on:df-messenger-loaded={messengerLoaded}
  on:df-chat-open-changed={chatOpenChanged}
  location={agentLocation}
  project-id={agentProjectId}
  agent-id={agentId}
  allow-feedback="all"
  language-code="en"
>
  <df-messenger-chat-bubble
    bind:this={messengerBubble}
    chat-title={agentTitle}
    class:notification-badge={hasMessage}
  />
</df-messenger>

<style lang="postcss">
  df-messenger {
    z-index: 999;
    position: fixed;
    bottom: 70px; /* This is a custom value to align it above userpilot FAB */
    right: 21px; /* This is a custom value to align its right edge with the userpilot FAB */
    --df-messenger-chat-bubble-size: 40px;
    --df-messenger-chat-bubble-icon-size: 24px;
    --df-messenger-chat-window-offset: 4px;
    --df-messenger-chat-border-radius: 8px;
    --df-messenger-chat-window-box-shadow:
      0px 10px 14px -3px rgba(0, 0, 0, 0.1), 0px 4px 6px -4px rgba(0, 0, 0, 0.1);
    --df-messenger-chat-bubble-border-radius: 12px;
    --df-messenger-primary-color: radial-gradient(
        circle at center,
        #279b91 75%,
        #29a197 75%
      )
      0 0 / 400% 400% no-repeat;

    & .notification-badge:after {
      content: '';
      width: 10px;
      height: 10px;
      border-radius: 50%;
      right: 0px;
      top: 0px;
      position: absolute;
      background: #ad3036;
      display: inline-block;
    }
  }
</style>
