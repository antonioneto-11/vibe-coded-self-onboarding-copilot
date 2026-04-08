<script lang="ts">
  import {createEventDispatcher, onMount} from 'svelte';
  import {fly} from 'svelte/transition';
  import type {Conversation, Message} from 'Types/ai/chat';
  import {
    listConversations,
    createConversation,
    getConversation,
    deleteConversation,
  } from 'Utility/ai/chat';
  import ConversationList from './ConversationList.svelte';
  import ConversationView from './ConversationView.svelte';

  export let dealId: number | undefined = undefined;

  const dispatch = createEventDispatcher<{close: void}>();

  let conversations: Conversation[] = [];
  let activeConversationId: number | null = null;
  let activeMessages: Message[] = [];
  let view: 'list' | 'chat' = 'list';

  const loadConversations = async () => {
    try {
      conversations = await listConversations(dealId);
    } catch {
      conversations = [];
    }
  };

  const handleCreate = async () => {
    try {
      const conv = await createConversation(dealId);
      conversations = [conv, ...conversations];
      activeConversationId = conv.id;
      activeMessages = [];
      view = 'chat';
    } catch (e) {
      console.error('Failed to create conversation', e);
    }
  };

  const selectConversation = async (id: number) => {
    activeConversationId = id;
    view = 'chat';
    try {
      const detail = await getConversation(id);
      activeMessages = detail.messages;
    } catch {
      activeMessages = [];
    }
  };

  const handleSelect = (e: CustomEvent<number>) => selectConversation(e.detail);

  const handleDelete = async (e: CustomEvent<number>) => {
    const id = e.detail;
    try {
      await deleteConversation(id);
      conversations = conversations.filter(c => c.id !== id);
      if (activeConversationId === id) {
        activeConversationId = null;
        activeMessages = [];
      }
    } catch (err) {
      console.error('Failed to delete conversation', err);
    }
  };

  const handleBack = () => {
    view = 'list';
    loadConversations();
  };

  onMount(loadConversations);
</script>

<div
  class="fixed inset-y-0 right-0 z-[2147483647] flex w-[400px] flex-col border-l border-gray-200 bg-white shadow-2xl"
  transition:fly={{x: 400, duration: 200}}
  data-testid="chat-panel"
>
  <div
    class="flex h-11 flex-shrink-0 items-center justify-between border-b border-gray-200 px-3"
  >
    <div class="flex items-center gap-1.5">
      {#if view === 'chat'}
        <button
          on:click={handleBack}
          class="rounded-md p-1 text-gray-500 transition-colors hover:bg-gray-100"
          title="Back to conversations"
        >
          <svg
            class="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
      {/if}
      <span class="text-sm font-medium text-gray-900">
        {view === 'list' ? 'Assistant' : 'Chat'}
      </span>
    </div>

    <div class="flex items-center gap-0.5">
      <button
        on:click={handleCreate}
        class="rounded-md p-1 text-gray-500 transition-colors hover:bg-gray-100"
        title="New chat"
      >
        <svg
          class="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M12 4v16m8-8H4"
          />
        </svg>
      </button>
      <button
        on:click={() => dispatch('close')}
        class="rounded-md p-1 text-gray-500 transition-colors hover:bg-gray-100"
        data-testid="chat-close-button"
      >
        <svg
          class="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>
  </div>

  <div class="min-h-0 flex-1">
    {#if view === 'list'}
      <ConversationList
        {conversations}
        activeId={activeConversationId}
        on:select={handleSelect}
        on:create={handleCreate}
        on:delete={handleDelete}
      />
    {:else if activeConversationId}
      {#key activeConversationId}
        <ConversationView
          conversationId={activeConversationId}
          messages={activeMessages}
          dealId={dealId ?? null}
        />
      {/key}
    {/if}
  </div>
</div>
