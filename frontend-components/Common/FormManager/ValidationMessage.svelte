<script lang="ts">
  import {ValidationMessage} from '@felte/reporter-svelte';

  export let name: string;
  export let computedId: string = '';
</script>

<ValidationMessage for={name} let:messages={message}>
  {#if message}
    <div class="error-message" data-testid="error-message-{computedId || name}">
      {message}
    </div>
  {/if}
</ValidationMessage>

<style lang="scss">
  .error-message {
    color: #cc5c33;
    margin-top: 0.25rem;
    font-size: 80%;
    width: 100%;
  }
</style>
