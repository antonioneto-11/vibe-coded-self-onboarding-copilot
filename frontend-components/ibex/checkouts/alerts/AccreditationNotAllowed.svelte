<script lang="ts">
  import AlertContainer from 'Components/Common/AlertContainer/AlertContainer.svelte';

  export let message: string;
</script>

<div class="py-2">
  <AlertContainer>
    <div class="accreditation-not-allowed-message" slot="message">
      {message}
    </div>
  </AlertContainer>
</div>
