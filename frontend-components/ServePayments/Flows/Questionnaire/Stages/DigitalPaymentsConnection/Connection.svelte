<script lang="ts">
  export let connectAccountLink: string;
</script>

<div class="mt-4" data-testid="connection">
  <p>
    <i class="fas fa-fw fa-lg fa-check-circle" data-testid="icon" /> Thank you, your
    information has been saved for your payout information.
  </p>
  <p>
    In order to continue with our digital payment solutions, please connect to
    Stripe by clicking on the button below.
  </p>
</div>
<div class="text-center mt-5 mb-4">
  <a
    role="button"
    class="btn btn-primary"
    class:disabled={!connectAccountLink}
    href={connectAccountLink}
    data-testid="connect-button"
    data-disable-with="Connecting...">Connect To Digital Payments</a
  >
</div>
