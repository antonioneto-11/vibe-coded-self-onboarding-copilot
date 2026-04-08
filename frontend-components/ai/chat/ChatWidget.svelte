<script lang="ts">
  import CatalystApp from 'Catalyst/components/CatalystApp/CatalystApp.svelte';
  import ChatPanel from './ChatPanel.svelte';

  export let dealId: number | undefined = undefined;

  let showPanel = false;
</script>

<CatalystApp>
  {#if !showPanel}
    <button
      on:click={() => (showPanel = true)}
      class="fixed z-[9998] rounded-full p-3.5 text-white shadow-lg
             transition-opacity hover:opacity-90"
      style="background-color: #2AA298; bottom: 120px; right: 24px;"
      data-testid="chat-widget-button"
    >
      <svg
        class="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        stroke-width="2"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
        />
      </svg>
    </button>
  {/if}

  {#if showPanel}
    <ChatPanel {dealId} on:close={() => (showPanel = false)} />
  {/if}
</CatalystApp>
