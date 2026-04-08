<script lang="ts">
  import Common from 'Components/session/MFA/Authentication/Common.svelte';

  export let isValid: boolean = false;
</script>

<Common bind:isValid name="authenticator">
  <div slot="body-message">
    <p>Enter the 6-digit verification code from your authenticator app</p>
  </div>
</Common>
