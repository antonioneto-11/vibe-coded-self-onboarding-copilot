<script lang="ts">
  import {onMount, onDestroy, tick} from 'svelte';
  import type {ExportDates, Message} from 'Types/ai/chat';
  import {
    sendMessage,
    startExport,
    checkExportStatus,
    rateMessage,
  } from 'Utility/ai/chat';
  import ChatMessage from './ChatMessage.svelte';
  import ChatInput from './ChatInput.svelte';

  export let conversationId: number;
  export let messages: Message[] = [];
  export let dealId: number | null = null;

  let loading = false;
  let messagesEl: HTMLDivElement;
  let exportPollTimer: ReturnType<typeof setInterval> | null = null;

  const scrollToBottom = async () => {
    await tick();
    if (messagesEl) messagesEl.scrollTop = messagesEl.scrollHeight;
  };

  const getPreviousUserMessage = (index: number): string | null => {
    for (let i = index - 1; i >= 0; i--) {
      if (messages[i].role === 'user') return messages[i].content;
    }
    return null;
  };

  const appendAssistantMessage = (
    content: string,
    metadata?: Record<string, unknown>
  ): void => {
    messages = [
      ...messages,
      {
        id: 0,
        role: 'assistant',
        content,
        metadata: metadata ?? null,
        rating: null,
        created_at: new Date().toISOString(),
      },
    ];
  };

  const handleSend = async (e: CustomEvent<string>) => {
    const content = e.detail;
    messages = [
      ...messages,
      {
        id: 0,
        role: 'user',
        content,
        metadata: null,
        rating: null,
        created_at: new Date().toISOString(),
      },
    ];
    loading = true;
    await scrollToBottom();

    try {
      const response = await sendMessage(conversationId, content);
      messages = [...messages, response];
      await scrollToBottom();

      if (response.metadata?.export) {
        await triggerExport(response.metadata.export as ExportDates);
      }
    } catch {
      appendAssistantMessage('Sorry, something went wrong. Please try again.');
    } finally {
      loading = false;
      await scrollToBottom();
    }
  };

  const stopExportPoll = () => {
    if (exportPollTimer !== null) {
      clearInterval(exportPollTimer);
      exportPollTimer = null;
    }
  };

  const triggerExport = async (dates: ExportDates) => {
    stopExportPoll();

    try {
      const result = await startExport(conversationId, dates);

      let pollCount = 0;
      const maxPolls = 60;

      exportPollTimer = setInterval(async () => {
        pollCount++;

        try {
          const status = await checkExportStatus(conversationId, result.id);

          if (status.state === 'complete' && status.download_url) {
            stopExportPoll();
            appendAssistantMessage('Your report is ready!', {
              download_url: status.download_url,
            });
            await scrollToBottom();
          } else if (status.state === 'failed') {
            stopExportPoll();
            appendAssistantMessage(
              'Sorry, the report generation failed. Please try again.'
            );
            await scrollToBottom();
          } else if (pollCount >= maxPolls) {
            stopExportPoll();
            appendAssistantMessage(
              'The report is taking longer than expected. Please try again later.'
            );
            await scrollToBottom();
          }
        } catch {
          stopExportPoll();
          appendAssistantMessage('Sorry, the export failed. Please try again.');
          await scrollToBottom();
        }
      }, 5000);
    } catch {
      appendAssistantMessage('Sorry, the export failed. Please try again.');
      messages = messages;
      await scrollToBottom();
    }
  };

  const handleRate = async (
    e: CustomEvent<{messageId: number; rating: 1 | -1}>
  ) => {
    try {
      await rateMessage(conversationId, e.detail.messageId, e.detail.rating);
    } catch {
      // silently fail - rating is non-critical
    }
  };

  onMount(scrollToBottom);
  onDestroy(stopExportPoll);
</script>

<div class="flex h-full flex-col">
  <div
    class="flex-1 overflow-y-auto p-4"
    bind:this={messagesEl}
    data-testid="chat-messages"
  >
    {#if messages.length === 0}
      <div
        class="flex h-full flex-col items-center justify-center px-8 text-center text-gray-400"
      >
        <p class="text-sm">How can I help you?</p>
        <p class="mt-1 text-xs">
          {dealId
            ? 'Ask about payouts, investments, or anything about this deal'
            : 'Ask me anything'}
        </p>
      </div>
    {:else}
      {#each messages as message, i (message.id || message.created_at)}
        <ChatMessage
          {message}
          {conversationId}
          previousUserMessage={getPreviousUserMessage(i)}
          on:rate={handleRate}
        />
      {/each}
    {/if}

    {#if loading}
      <div class="mb-3 flex justify-start">
        <div class="rounded-lg bg-gray-100 px-4 py-2.5 text-sm text-gray-500">
          <div class="flex items-center gap-1.5">
            <div class="flex gap-1">
              <span
                class="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400"
                style="animation-delay: 0ms"
              />
              <span
                class="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400"
                style="animation-delay: 150ms"
              />
              <span
                class="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400"
                style="animation-delay: 300ms"
              />
            </div>
            <span class="text-xs">Thinking...</span>
          </div>
        </div>
      </div>
    {/if}
  </div>

  <ChatInput {loading} on:send={handleSend} />
</div>
