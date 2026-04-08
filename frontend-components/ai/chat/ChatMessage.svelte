<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import type {Message} from 'Types/ai/chat';
  import {downloadExportFile} from 'Utility/ai/chat';

  export let message: Message;
  export let conversationId: number;
  export let previousUserMessage: string | null = null;

  const dispatch = createEventDispatcher<{
    rate: {messageId: number; rating: 1 | -1};
  }>();

  $: isUser = message.role === 'user';
  $: downloadUrl = (message.metadata?.download_url as string) ?? null;

  let currentRating: number | null = message.rating ?? null;

  function handleRate(rating: 1 | -1) {
    if (currentRating === rating) return;
    currentRating = rating;
    dispatch('rate', {messageId: message.id, rating});
  }

  function handleDownload() {
    if (downloadUrl) {
      downloadExportFile(downloadUrl);
    }
  }

  function renderMarkdown(text: string): string {
    const escaped = text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    const lines = escaped.split('\n');
    const result: string[] = [];
    let inList = false;

    for (const line of lines) {
      const listMatch = line.match(/^\s*[*-]\s+(.+)/);
      if (listMatch) {
        if (!inList) {
          result.push('<ul class="my-1 ml-4 list-disc space-y-0.5">');
          inList = true;
        }
        result.push(`<li>${applyInline(listMatch[1])}</li>`);
      } else {
        if (inList) {
          result.push('</ul>');
          inList = false;
        }
        result.push(
          line.trim() === '' ? '<br/>' : `<p>${applyInline(line)}</p>`
        );
      }
    }
    if (inList) result.push('</ul>');

    return result.join('');
  }

  function applyInline(text: string): string {
    return text
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(
        /`(.+?)`/g,
        '<code class="rounded bg-gray-200 px-1 py-0.5 text-xs">$1</code>'
      );
  }
</script>

<div class="group mb-3 flex {isUser ? 'justify-end' : 'justify-start'}">
  <div class="max-w-[85%]">
    <div
      class="rounded-lg px-3.5 py-2.5 text-sm leading-relaxed
             {isUser ? 'text-white' : 'bg-gray-100 text-gray-900'}"
      style={isUser ? 'background-color: #2AA298;' : ''}
    >
      {#if isUser}
        <div class="whitespace-pre-wrap break-words">{message.content}</div>
      {:else}
        <div class="chat-markdown break-words">
          {@html renderMarkdown(message.content)}
        </div>
      {/if}

      {#if downloadUrl}
        <button
          on:click={handleDownload}
          class="mt-2 inline-flex items-center gap-1.5 rounded-md border border-gray-300
                 bg-white px-3 py-1.5 text-xs font-medium text-gray-700
                 transition-colors hover:bg-gray-50"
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
              d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          Download Report
        </button>
      {/if}
    </div>

    {#if !isUser && message.id > 0}
      <div
        class="mt-1 flex items-center gap-1 {currentRating !== null
          ? ''
          : 'opacity-0 group-hover:opacity-100'} transition-opacity"
      >
        <button
          on:click={() => handleRate(1)}
          class="rounded p-0.5 transition-colors
                 {currentRating === 1
            ? 'text-gray-700'
            : 'text-gray-300 hover:text-gray-500'}"
          title="Good response"
        >
          <svg
            class="h-3.5 w-3.5"
            fill={currentRating === 1 ? 'currentColor' : 'none'}
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M14 9V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3H14zM7 22H4a2 2 0 01-2-2v-7a2 2 0 012-2h3"
            />
          </svg>
        </button>
        <button
          on:click={() => handleRate(-1)}
          class="rounded p-0.5 transition-colors
                 {currentRating === -1
            ? 'text-gray-700'
            : 'text-gray-300 hover:text-gray-500'}"
          title="Bad response"
        >
          <svg
            class="h-3.5 w-3.5"
            fill={currentRating === -1 ? 'currentColor' : 'none'}
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M10 15v4a3 3 0 003 3l4-9V2H5.72a2 2 0 00-2 1.7l-1.38 9a2 2 0 002 2.3H10zM17 2h2.67A2.31 2.31 0 0122 4v7a2.31 2.31 0 01-2.33 2H17"
            />
          </svg>
        </button>
      </div>
    {/if}
  </div>
</div>

<style>
  .chat-markdown :global(p) {
    margin: 0;
  }
  .chat-markdown :global(p + p) {
    margin-top: 0.5rem;
  }
  .chat-markdown :global(strong) {
    font-weight: 600;
  }
</style>
