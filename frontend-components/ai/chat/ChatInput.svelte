<script lang="ts">
  import {createEventDispatcher} from 'svelte';

  export let loading = false;
  export let placeholder = 'Ask anything...';

  const dispatch = createEventDispatcher<{send: string}>();

  let input = '';

  const handleSubmit = () => {
    const trimmed = input.trim();
    if (!trimmed || loading) return;
    dispatch('send', trimmed);
    input = '';
  };

  const handleKeydown = (e: KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };
</script>

<form
  on:submit|preventDefault={handleSubmit}
  class="flex items-center gap-2 border-t border-gray-200 px-4 py-3"
>
  <input
    bind:value={input}
    on:keydown={handleKeydown}
    {placeholder}
    disabled={loading}
    class="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none
           transition-colors placeholder:text-gray-400
           focus:border-blue-500 focus:ring-1 focus:ring-blue-500
           disabled:bg-gray-50 disabled:text-gray-400"
    data-testid="chat-input"
  />
  <button
    type="submit"
    disabled={loading || !input.trim()}
    class="rounded-lg p-2 text-white transition-opacity
           hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
    style="background-color: #2AA298;"
    data-testid="chat-send-button"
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
        d="M5 12h14M12 5l7 7-7 7"
      />
    </svg>
  </button>
</form>
