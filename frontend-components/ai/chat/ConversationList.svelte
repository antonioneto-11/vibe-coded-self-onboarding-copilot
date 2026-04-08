<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import type {Conversation} from 'Types/ai/chat';

  export let conversations: Conversation[] = [];
  export let activeId: number | null = null;

  const dispatch = createEventDispatcher<{
    select: number;
    create: void;
    delete: number;
  }>();

  const formatDate = (dateStr: string): string => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / 86400000);

    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString('en-US', {month: 'short', day: 'numeric'});
  };
</script>

<div class="flex h-full flex-col">
  {#if conversations.length === 0}
    <div
      class="flex flex-1 flex-col items-center justify-center px-8 text-center"
    >
      <p class="text-sm text-gray-500">No conversations yet</p>
      <button
        on:click={() => dispatch('create')}
        class="mt-3 rounded-lg px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
        style="background-color: #2AA298;"
      >
        Start a conversation
      </button>
    </div>
  {:else}
    <div class="flex-1 overflow-y-auto">
      {#each conversations as conv (conv.id)}
        <button
          on:click={() => dispatch('select', conv.id)}
          class="group flex w-full items-center gap-3 border-b border-gray-100 px-4 py-3 text-left transition-colors
                 {conv.id === activeId ? 'bg-gray-50' : 'hover:bg-gray-50'}"
          data-testid="conversation-item-{conv.id}"
        >
          <div class="min-w-0 flex-1">
            <p class="truncate text-[13px] text-gray-800">
              {conv.title || 'New conversation'}
            </p>
            <p class="mt-0.5 text-[11px] text-gray-400">
              {formatDate(conv.updated_at)}
            </p>
          </div>
          <button
            on:click|stopPropagation={() => dispatch('delete', conv.id)}
            class="flex-shrink-0 rounded p-1 text-gray-300 opacity-0 transition-all
                   hover:bg-gray-200 hover:text-gray-500 group-hover:opacity-100"
            title="Delete"
          >
            <svg
              class="h-3.5 w-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </button>
      {/each}
    </div>
  {/if}
</div>
