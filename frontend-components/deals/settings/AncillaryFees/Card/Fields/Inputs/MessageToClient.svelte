<script lang="ts">
  import TextArea from 'Components/Common/Form/TextArea.svelte';

  export let messageToClient: string;
</script>

<TextArea
  name="message_to_client"
  label="Message to client (optional)"
  rows={5}
  bind:value={messageToClient}
  isFocused={false}
/>
